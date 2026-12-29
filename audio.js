/* =====================================================================
   NADAM · audio.js
   ---------------------------------------------------------------------
   Everything about SOUND. Nothing here touches the page.
     1. Starting the audio system
     2. Pitch detection  (which note is being sung)
     3. Microphone       (pitch + loudness in decibels)
     4. Tanpura          (the drone, built from scratch, no sound files)
     5. Guide voice and tala beats
     6. Recording, and saving recordings on this device
   The rest of the app uses it through the one object: Sound
   ===================================================================== */
'use strict';

const Sound = (() => {
  let ctx = null, out = null;

  /* ---------- 1. STARTING THE AUDIO SYSTEM ----------
     Browsers only allow sound after a tap, so this is called from buttons. */
  async function start() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) throw new Error('noaudio');
      ctx = new AC({ latencyHint: 'interactive' });
      const comp = ctx.createDynamicsCompressor();      // stops loud peaks from crackling
      out = ctx.createGain(); out.gain.value = .9;
      out.connect(comp); comp.connect(ctx.destination);
    }
    session();
    await wake();
    return ctx;
  }
  /* Ask the sound to run, but never wait for ever: Safari sometimes does not
     answer after a phone call or when another app was playing. */
  const wake = () => ctx.state === 'running' ? null : Promise.race([ctx.resume().catch(() => {}), new Promise(ok => setTimeout(ok, 700))]);
  /* Safari has a sound mode. 'playback' lets the guide notes play even in
     silent mode, but Safari REFUSES the microphone while it is set, so the mode
     must be 'play-and-record' BEFORE we ask for the microphone. */
  let wantMic = false;
  function session() {
    try { if (navigator.audioSession) navigator.audioSession.type = mic || wantMic ? 'play-and-record' : 'playback'; } catch (e) {}
  }
  const now = () => ctx ? ctx.currentTime : 0;

  /* Natural (just) tuning, as heard against a tanpura: each half step as a
     ratio of Sa. Pa is exactly 3/2, Ga3 is 5/4, and so on. */
  const RATIO = [1, 16/15, 9/8, 6/5, 5/4, 4/3, 45/32, 3/2, 8/5, 5/3, 16/9, 15/8];
  const midiHz = m => 440 * Math.pow(2, (m - 69) / 12);
  const swaraHz = (saHz, semi) => { const o = Math.floor(semi / 12); return saHz * RATIO[semi - 12 * o] * Math.pow(2, o); };
  /* The same tuning written in half steps, used to draw and score */
  const just = semi => { const o = Math.floor(semi / 12); return 12 * o + 12 * Math.log2(RATIO[semi - 12 * o]); };

  /* ---------- 2. PITCH DETECTION (the YIN method) ----------
     A sung note is a wave that repeats. We slide the wave over itself and
     find the shift where it matches best; that shift is one cycle long.
     For speed we first search a half-detail copy, then refine the answer
     on the full-detail sound. It takes about one millisecond.          */
  const LOW = 62, HIGH = 1150, MAXH = 2048;
  const small = new Float32Array(MAXH), diff = new Float32Array(MAXH);
  function detect(buf, rate) {
    const D = Math.max(1, Math.round(rate / 22050)), n = Math.floor(buf.length / D), sr = rate / D;
    for (let i = 0, k = 0; i < n; i++) { let s = 0; for (let j = 0; j < D; j++) s += buf[k++]; small[i] = s / D; }
    const tMin = Math.max(2, Math.floor(sr / HIGH)), tMax = Math.min(Math.floor(sr / LOW), Math.floor(n * .6)), W = n - tMax - 1;
    let sum = 0, best = -1, bestV = 1;
    diff[0] = 1;
    for (let t = 1; t <= tMax; t++) {
      let d = 0;
      for (let i = 0; i < W; i++) { const x = small[i] - small[i + t]; d += x * x; }
      sum += d; diff[t] = sum ? d * t / sum : 1;
    }
    for (let t = tMin; t < tMax; t++) {
      if (diff[t] < .14) { while (t + 1 < tMax && diff[t + 1] < diff[t]) t++; best = t; bestV = diff[t]; break; }
      if (diff[t] < bestV) { bestV = diff[t]; best = t; }
    }
    if (best < 0 || bestV > .3) return 0;                // no clear note (breath, noise, silence)
    /* refine on the full-detail sound */
    const from = Math.max(2, best * D - D - 1), to = best * D + D + 1, L = buf.length - to - 2;
    let bt = from, bv = Infinity;
    const at = t => { let d = 0; for (let i = 0; i < L; i++) { const x = buf[i] - buf[i + t]; d += x * x; } return d; };
    const vals = [];
    for (let t = from; t <= to; t++) { const v = at(t); vals.push(v); if (v < bv) { bv = v; bt = t; } }
    const k = bt - from, a = vals[k - 1], b = vals[k], c = vals[k + 1];
    const shift = a !== undefined && c !== undefined && a + c - 2 * b > 0 ? .5 * (a - c) / (a + c - 2 * b) : 0;
    return rate / (bt + shift);
  }

  /* ---------- 3. MICROPHONE ----------
     The phone's "voice call" clean-up is switched off because it bends
     and cuts sung notes. Sound is never sent anywhere.                  */
  let mic = null, an = null, src = null, data = null, h1 = 0, h2 = 0, zeros = 0;
  async function micOn() {
    wantMic = true;
    try { await openMic(); } finally { wantMic = false; if (!mic) session(); }
  }
  async function openMic() {
    await start();
    if (mic && mic.getAudioTracks()[0].readyState === 'live') return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('insecure');
    mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    await wake();
    src = ctx.createMediaStreamSource(mic);
    an = ctx.createAnalyser();
    an.fftSize = Math.pow(2, Math.round(Math.log2(ctx.sampleRate * .043)));   // about 43 ms of sound
    an.smoothingTimeConstant = 0;
    /* Safari only runs sound parts that lead to the speaker, so the microphone
       is joined to it at zero volume: it runs, but you never hear yourself. */
    const mute = ctx.createGain(); mute.gain.value = 0;
    src.connect(an); an.connect(mute); mute.connect(ctx.destination);
    data = new Float32Array(an.fftSize); h1 = h2 = 0; zeros = 0;
  }
  function micOff() {
    if (!mic) return;
    mic.getTracks().forEach(t => t.stop());              // also turns off the phone's mic light
    try { src.disconnect(); an.disconnect(); } catch (e) {}
    mic = an = src = null; session();
  }
  /* One reading: hz (0 = no note), rms (loudness), db and peak in decibels.
     0 dB is the loudest the microphone can record, so values are negative. */
  const toDb = v => v > 1e-5 ? 20 * Math.log10(v) : -100;
  const result = { hz: 0, rms: 0, db: -100, peak: -100 };
  function read(gate) {
    if (!an) return result;
    an.getFloatTimeDomainData(data);
    let s = 0, p = 0;
    for (let i = 0; i < data.length; i++) { const v = data[i]; s += v * v; const a = v < 0 ? -v : v; if (a > p) p = a; }
    /* complete silence (not even room noise) means Safari paused the sound: wake it */
    if (p > 0) zeros = 0; else if (++zeros % 40 === 0) wake();
    const rms = Math.sqrt(s / data.length);
    let hz = rms > gate ? detect(data, ctx.sampleRate) : 0;
    /* middle value of the last three readings removes single wrong jumps */
    const raw = hz;
    if (hz && h1 && h2) hz = Math.max(Math.min(hz, h1), Math.min(Math.max(hz, h1), h2));
    h2 = h1; h1 = raw;
    result.hz = hz; result.rms = rms; result.db = toDb(rms); result.peak = toDb(p);
    return result;
  }

  /* ---------- 4. TANPURA ----------
     Four plucked strings: Pa (or Ma), Sa, Sa, low Sa. One round is mixed in
     the background once, then looped, so it costs almost nothing to play. */
  let drone = null, droneKey = '', droneJob = 0, droneVol = null;
  async function renderTanpura(saHz, first) {
    const rate = ctx.sampleRate, step = .98, round = step * 4, N = 40;
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const oc = new OC(1, Math.ceil(rate * round * 3), rate);
    const im = new Float32Array(N), re = new Float32Array(N);
    for (let h = 1; h < N; h++) im[h] = Math.pow(h, -.75) * (h % 7 ? 1 : .4);
    const wave = oc.createPeriodicWave(re, im);
    const freqs = [saHz * first / 2, saHz, saHz, saHz / 2];
    for (let r = 0; r < 3; r++) freqs.forEach((f, i) => {
      const t = (r * 4 + i) * step, end = Math.min(round * 3, t + round * 1.6), g = oc.createGain(), lp = oc.createBiquadFilter(), bp = oc.createBiquadFilter();
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .03); g.gain.setTargetAtTime(0, t + .05, 1.35);
      lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 26, t); lp.frequency.exponentialRampToValueAtTime(f * 7, end);
      /* a slowly sliding bright band gives the buzzing "jivari" shimmer */
      bp.type = 'peaking'; bp.Q.value = 3; bp.gain.value = 11; bp.frequency.setValueAtTime(f * 17, t); bp.frequency.exponentialRampToValueAtTime(f * 5, end);
      [-1.2, 1.2].forEach(c => { const o = oc.createOscillator(); o.setPeriodicWave(wave); o.frequency.value = f; o.detune.value = c; o.connect(lp); o.start(t); o.stop(end); });
      lp.connect(bp); bp.connect(g); g.connect(oc.destination);
    });
    const full = await new Promise((ok, no) => { oc.oncomplete = e => ok(e.renderedBuffer); const p = oc.startRendering(); if (p && p.catch) p.catch(no); });
    /* keep only the third round: by then the strings overlap naturally */
    const len = Math.floor(rate * round), loop = ctx.createBuffer(1, len, rate), a = full.getChannelData(0), b = loop.getChannelData(0), off = len * 2;
    let pk = .001;
    for (let i = 0; i < len; i++) { const v = a[i + off] || 0; b[i] = v; if (Math.abs(v) > pk) pk = Math.abs(v); }
    const m = Math.min(400, len);                        // tiny blend so the loop has no click
    for (let i = 0; i < m; i++) { const w = i / m; b[len - m + i] = b[len - m + i] * (1 - w) + (a[off - m + i] || 0) * w; }
    for (let i = 0; i < len; i++) b[i] *= .5 / pk;
    return loop;
  }
  async function tanpura(on, saHz, first, vol) {
    const job = ++droneJob;
    if (!on) { fade(); return; }
    await start();
    const key = saHz.toFixed(2) + '/' + first;
    if (drone && droneKey === key) { droneVol.gain.setTargetAtTime(vol, now(), .1); return; }
    const buf = await renderTanpura(saHz, first);
    if (job !== droneJob) return;                        // changed again while we were mixing
    fade();
    drone = ctx.createBufferSource(); drone.buffer = buf; drone.loop = true;
    droneVol = ctx.createGain(); droneVol.gain.value = 0; droneVol.gain.setTargetAtTime(vol, now(), .25);
    drone.connect(droneVol); droneVol.connect(out); drone.start(); droneKey = key;
  }
  function fade() {
    if (!drone) return;
    const d = drone, g = droneVol; drone = null; droneKey = '';
    g.gain.cancelScheduledValues(now()); g.gain.setTargetAtTime(0, now(), .12); d.stop(now() + .8);
  }

  /* ---------- 5. GUIDE VOICE AND TALA BEATS ---------- */
  let tone = null; const live = new Set();
  function track(node, end) { live.add(node); node.onended = () => live.delete(node); node.stop(end); }
  /* a soft harmonium-like note */
  function note(hz, t, dur, vol) {
    if (!tone) tone = ctx.createPeriodicWave(new Float32Array(9), new Float32Array([0, 1, .55, .38, .2, .13, .09, .05, .03]));
    const g = ctx.createGain(), v = vol === undefined ? .22 : vol; t = Math.max(t, now());
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.04, dur * .2));
    g.gain.setValueAtTime(v, t + dur * .82); g.gain.linearRampToValueAtTime(0, t + dur);
    g.connect(out);
    const o = ctx.createOscillator(); o.setPeriodicWave(tone); o.frequency.value = hz; o.connect(g); o.start(t); track(o, t + dur + .02);
  }
  /* kind 2 = samam (first beat), 1 = a clap, 0 = finger count or wave */
  function beat(t, kind) {
    const o = ctx.createOscillator(), g = ctx.createGain(); t = Math.max(t, now());
    o.type = 'sine'; o.frequency.setValueAtTime([700, 950, 1300][kind], t); o.frequency.exponentialRampToValueAtTime([420, 520, 640][kind], t + .05);
    g.gain.setValueAtTime([.12, .24, .38][kind], t); g.gain.exponentialRampToValueAtTime(.001, t + .09);
    o.connect(g); g.connect(out); o.start(t); track(o, t + .1);
  }
  function hush() { live.forEach(o => { try { o.stop(); } catch (e) {} }); live.clear(); }

  /* ---------- 6. RECORDING ---------- */
  let rec = null, parts = [];
  const canRecord = () => typeof MediaRecorder !== 'undefined';
  function recStart() {
    if (!mic || !canRecord()) return false;
    const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
    parts = [];
    rec = new MediaRecorder(mic, type ? { mimeType: type, audioBitsPerSecond: 96000 } : undefined);
    rec.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
    rec.start(1000);
    return true;
  }
  const recStop = () => new Promise(ok => {
    if (!rec || rec.state === 'inactive') { rec = null; return ok(null); }
    const r = rec; rec = null;
    r.onstop = () => ok(new Blob(parts, { type: r.mimeType || 'audio/webm' }));
    r.stop();
  });

  /* Recordings are kept in IndexedDB, the browser's own storage on this
     device. If that is blocked (private mode) they last until you close. */
  let dbp = null; const memory = new Map();
  const db = () => dbp || (dbp = new Promise((ok, no) => {
    const q = indexedDB.open('nadam', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('rec', { keyPath: 'id' });
    q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error);
  }));
  const ask = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const tx = d.transaction('rec', mode), q = fn(tx.objectStore('rec')); tx.oncomplete = () => ok(q.result); tx.onerror = tx.onabort = () => no(tx.error); }); };
  const store = {
    async save(r) { try { await ask('readwrite', s => s.put(r)); } catch (e) { memory.set(r.id, r); } },
    async all() { let a = []; try { a = await ask('readonly', s => s.getAll()); } catch (e) {} return a.concat([...memory.values()]).sort((x, y) => y.id - x.id); },
    async remove(id) { memory.delete(id); try { await ask('readwrite', s => s.delete(id)); } catch (e) {} }
  };

  return { start, now, detect, midiHz, swaraHz, just, micOn, micOff, read, toDb, tanpura, note, beat, hush, canRecord, recStart, recStop, store,
    get micLive() { return !!mic; }, get droneOn() { return !!drone; }, get lag() { return ctx ? (ctx.outputLatency || ctx.baseLatency || 0) : 0; } };
})();
