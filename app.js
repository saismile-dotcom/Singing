/* =====================================================================
   NADAM · app.js
   ---------------------------------------------------------------------
   Makes the page work. The music is in lessons.js, the sound in audio.js.
     1. Words in English and Telugu      8. Live graph
     2. Saved progress                   9. Tuner
     3. Small helpers                   10. Breathing
     4. Swara maths                     11. Me: progress and recordings
     5. Drawing the graphs              12. Pop-up sheets
     6. Listening loop, dial, tala      13. Moving between screens
     7. Learn screen and lessons        14. Starting up
   ===================================================================== */
'use strict';
(() => {

const VERSION = 5;                                       // shown in Settings, so you can see that an update has arrived

/* ---------- 1. WORDS ---------- [English, Telugu] */
const W = {
  skip: ['Skip to content', 'విషయానికి వెళ్లండి'], learn: ['Learn', 'నేర్చుకో'], live: ['Live', 'లైవ్'], tuner: ['Tuner', 'ట్యూనర్'], breathe: ['Breathe', 'శ్వాస'], me: ['Me', 'నేను'],
  settings: ['Settings', 'సెట్టింగ్‌లు'], back: ['Back', 'వెనుకకు'], close: ['Close', 'మూసివేయి'],
  tag: ['Carnatic vocal practice', 'కర్ణాటక గాత్ర సాధన'], lead: ['From your first long Sa to varnams and kritis. See your voice as you sing and improve a little every day.', 'మొదటి దీర్ఘ స నుంచి వర్ణాలు, కృతుల వరకు. పాడుతూ మీ గొంతును చూడండి, రోజూ కొంచెం మెరుగుపడండి.'],
  tryLive: ['Try live graph', 'లైవ్ గ్రాఫ్ చూడండి'], begin: ['Begin first lesson', 'మొదటి పాఠం మొదలు'], cont: ['Continue', 'కొనసాగించు'], levels: ['Levels', 'స్థాయిలు'],
  plan: ["Today's 10 minutes", 'నేటి 10 నిమిషాలు'], min: ['min', 'ని'], pBreath: ['Breathing warm-up', 'శ్వాస సన్నాహం'], pLong: ['Long Sa', 'దీర్ఘ స'], pLesson: ['One lesson', 'ఒక పాఠం'], pCool: ['Humming cool-down', 'హమ్మింగ్ విశ్రాంతి'],
  locked: ['Finish the lesson before this one first. You can open all lessons in Settings.', 'ముందు దీనికి ముందున్న పాఠం పూర్తి చేయండి. సెట్టింగ్‌లలో అన్నీ తెరవవచ్చు.'], lockedS: ['Locked', 'లాక్'], starsOf: ['stars of 3', '/ 3 నక్షత్రాలు'],
  inTune: ['✓ in tune', '✓ శ్రుతిలో ఉంది'], low: ['↑ a little low', '↑ కొంచెం తక్కువ'], high: ['↓ a little high', '↓ కొంచెం ఎక్కువ'], quiet: ['Sing a swara', 'ఒక స్వరం పాడండి'], off: ['Microphone is off', 'మైక్ ఆఫ్‌లో ఉంది'],
  liveH: ['Sing and see your voice', 'పాడండి, మీ గొంతును చూడండి'], liveHint: ['Tap Start and sing any swara', 'మొదలు నొక్కి ఏదైనా స్వరం పాడండి'], start: ['Start', 'మొదలు'], stop: ['Stop', 'ఆపు'], record: ['● Record', '● రికార్డు'], stopRec: ['■ Save', '■ సేవ్'],
  tanpura: ['Tanpura', 'తంబూర'], talaBeat: ['Tala beat', 'తాళం'], pause: ['Pause graph', 'గ్రాఫ్ ఆపు'], clear: ['Clear', 'తుడిచివేయి'], zoom: ['Zoom', 'జూమ్'], raga: ['Raga', 'రాగం'], tala: ['Tala', 'తాళం'], noTala: ['No tala', 'తాళం లేదు'],
  phones: ['Use headphones with the tanpura or "Sing along" on, so the microphone hears only you.', 'తంబూర లేదా "నాతో పాటు" ఉన్నప్పుడు హెడ్‌ఫోన్స్ వాడండి. అప్పుడు మైక్ మీ గొంతునే వింటుంది.'],
  loud: ['Loudness', 'ధ్వని స్థాయి'], peak: ['Peak', 'గరిష్ఠం'], avg: ['Average', 'సగటు'], graphLabel: ['Graph of your pitch over time', 'కాలంతో మీ శ్రుతి గ్రాఫ్'], laneLabel: ['Target swaras and your voice', 'లక్ష్య స్వరాలు, మీ గొంతు'],
  notation: ['Notation', 'స్వరలిపి'],
  tapSwara: ['Tap a swara to hear it', 'వినడానికి స్వరాన్ని నొక్కండి'], shruti: ['Shruti', 'శ్రుతి'],
  breathEye: ['Breath support', 'శ్వాస బలం'], bIn: ['Breathe in', 'గాలి తీసుకోండి'], bHold: ['Hold', 'ఆపండి'], bOut: ['Breathe out', 'గాలి వదలండి'], bHiss: ['Hiss "sss"', '"స్స్" అంటూ వదలండి'], bHum: ['Hum "mmm"', '"మ్మ్" అని హమ్ చేయండి'], ready: ['Ready', 'సిద్ధం'], wellDone: ['Well done', 'బాగా చేశారు'],
  posture: ['Posture check', 'కూర్చునే తీరు'], longH: ['Longest swara', 'అతి దీర్ఘ స్వరం'], longP: ['Hold one swara for as long as it stays comfortable.', 'సౌకర్యంగా ఉన్నంతసేపు ఒకే స్వరాన్ని నిలపండి.'], sec: ['s', 'సె'], best: ['Best', 'ఉత్తమం'], steady: ['steadiness', 'స్థిరత్వం'],
  singThis: ['Sing', 'పాడండి'], youSing: ['You', 'మీరు'], listen: ['Listen', 'వినండి'], sing: ['Sing', 'పాడండి'], speed: ['Kalam (speed)', 'కాలం (వేగం)'], tempo: ['Tempo', 'లయ వేగం'], guide: ['Sing along with me', 'నాతో పాటు పాడు'], turn: ['Repeat after me', 'నా తర్వాత పాడండి'], hearT: ['Listen', 'వినండి'], yourT: ['Your turn', 'మీ వంతు'], gv: ['Reference voice', 'ఆధార స్వరం'], gvA: ['Automatic (matches my Sa)', 'ఆటోమేటిక్ (నా స ప్రకారం)'], gvF: ['Female voice', 'స్త్రీ స్వరం'], gvM: ['Male voice', 'పురుష స్వరం'], gvI: ['Instrument', 'వాద్యం'], perMin: ['beats a minute', 'దెబ్బలు/నిమిషం'],
  listenNow: ['Listen first', 'ముందు వినండి'], next: ['Next lesson', 'తర్వాతి పాఠం'], again: ['Try again', 'మళ్లీ ప్రయత్నించు'], save: ['Save recording', 'రికార్డింగ్ సేవ్'], saved: ['Saved on this device', 'ఈ పరికరంలో సేవ్ అయింది'],
  r3: ['Beautiful singing', 'అద్భుతంగా పాడారు'], r2: ['Very good', 'చాలా బాగుంది'], r1: ['Good, you passed', 'బాగుంది, ఉత్తీర్ణులయ్యారు'], r0: ['Keep going', 'సాధన కొనసాగించండి'], r0p: ['60% opens the next lesson. Try a slower tempo.', '60% వస్తే తర్వాతి పాఠం తెరుచుకుంటుంది. లయ వేగం తగ్గించి చూడండి.'],
  noVoice: ['I could not hear you well. Move closer to the microphone, or check that nothing else is using it.', 'మీ గొంతు సరిగా వినిపించలేదు. మైక్‌కు దగ్గరగా రండి, లేదా వేరే యాప్ మైక్ వాడుతోందేమో చూడండి.'],
  aLow: ['was a little low. Aim slightly higher.', 'కొంచెం తక్కువగా ఉంది. కొద్దిగా పైకి పాడండి.'], aHigh: ['was a little high. Relax it down.', 'కొంచెం ఎక్కువగా ఉంది. కొద్దిగా కిందికి పాడండి.'], aGood: ['Every swara was close to its place.', 'ప్రతి స్వరం దాని స్థానానికి దగ్గరగా ఉంది.'], hear: ['Hear your singing', 'మీ పాట వినండి'],
  noMic: ['The microphone is blocked. Allow it in your browser settings for this site, then try again.', 'మైక్ నిరోధించబడింది. బ్రౌజర్ సెట్టింగ్‌లలో ఈ సైట్‌కు అనుమతించి మళ్లీ ప్రయత్నించండి.'], noMicDev: ['No microphone was found.', 'మైక్ కనిపించలేదు.'], insecure: ['The microphone needs a secure https link.', 'మైక్‌కు సురక్షితమైన https లింక్ అవసరం.'], noRec: ['This browser cannot record.', 'ఈ బ్రౌజర్ రికార్డు చేయలేదు.'],
  quiz: ['Quiz', 'క్విజ్'], check: ['Your result', 'మీ ఫలితం'], play: ['Play again', 'మళ్లీ వినిపించు'], earStart: ['Start listening', 'వినడం మొదలు'], earP: ['You will hear Sa, then one more swara. Which one is it?', 'ముందు స, తర్వాత మరో స్వరం వినిపిస్తుంది. అది ఏది?'], q: ['Question', 'ప్రశ్న'],
  practice: ['My practice', 'నా సాధన'], streak: ['days in a row', 'వరుస రోజులు'], day1: ['day in a row', 'వరుస రోజు'], accuracy: ['Pitch accuracy', 'శ్రుతి ఖచ్చితత్వం'], stars: ['Stars', 'నక్షత్రాలు'], mins: ['Minutes', 'నిమిషాలు'], week: ['This week', 'ఈ వారం'], weeks: ['Last 8 weeks', 'గత 8 వారాలు'], weeksP: ['Your average accuracy each week appears here after you sing a scored lesson.', 'స్కోరు ఉన్న పాఠం పాడాక మీ వారపు సగటు ఇక్కడ కనిపిస్తుంది.'],
  range: ['Voice range', 'గొంతు పరిధి'], rangeP: ['Find your lowest and highest comfortable notes, and the Sa that suits you.', 'మీకు సౌకర్యమైన కింది, పై స్వరాలను, మీకు సరిపోయే స ను కనుగొనండి.'], rangeGo: ['Find my range', 'నా పరిధి కనుగొను'], rLow: ['Sing "aa" and slide down to your lowest comfortable note. Hold it for a second.', '"ఆ" అంటూ సౌకర్యంగా పాడగల కింది స్వరానికి దిగి, ఒక సెకను నిలపండి.'], rHigh: ['Now slide up to your highest comfortable note and hold it for a second. Do not strain.', 'ఇప్పుడు సౌకర్యంగా పాడగల పై స్వరానికి వెళ్లి ఒక సెకను నిలపండి. బలవంతం చేయకండి.'],
  rNow: ['Now', 'ఇప్పుడు'], rBot: ['Lowest', 'కింది స్వరం'], rTop: ['Highest', 'పై స్వరం'], rNext: ['Done, next', 'అయింది, తర్వాత'], rWait: ['Starting the microphone. Tap Allow if asked.', 'మైక్ మొదలవుతోంది. అడిగితే అనుమతించండి.'], rHold: ['Hold one note steady', 'ఒక స్వరాన్ని స్థిరంగా నిలపండి'], rMore: ['Got it. Go further if it is comfortable, or tap the button.', 'వచ్చింది. సౌకర్యంగా ఉంటే ఇంకా వెళ్లండి, లేదా బటన్ నొక్కండి.'],
  rQuiet: ['I cannot hear a note. Sing a little louder and closer to the phone.', 'స్వరం వినిపించడం లేదు. కొంచెం గట్టిగా, ఫోన్‌కు దగ్గరగా పాడండి.'], rDead: ['The microphone is giving no sound at all. Close other apps that use it, then open this page again.', 'మైక్ నుంచి అసలు ధ్వని రావడం లేదు. మైక్ వాడే ఇతర యాప్‌లు మూసి, పేజీని మళ్లీ తెరవండి.'], rSmall: ['That is very close to your lowest note. Try sliding higher.', 'అది మీ కింది స్వరానికి చాలా దగ్గరగా ఉంది. ఇంకా పైకి వెళ్లి చూడండి.'], version: ['Version', 'వెర్షన్'], rDone: ['Your range is', 'మీ పరిధి'], rSa: ['A good Sa for you is', 'మీకు సరిపోయే స'], apply: ['Use this Sa', 'ఈ స వాడు'], octaves: ['octaves', 'స్థాయిలు'],
  recs: ['Recordings', 'రికార్డింగ్‌లు'], recsP: ['Nothing yet. Tap Record on the Live screen, or save a take after a lesson.', 'ఇంకా ఏమీ లేవు. లైవ్‌లో రికార్డు నొక్కండి, లేదా పాఠం తర్వాత సేవ్ చేయండి.'], del: ['Delete', 'తొలగించు'], delQ: ['Tap again to delete', 'తొలగించడానికి మళ్లీ నొక్కండి'], down: ['Download', 'డౌన్‌లోడ్'], pitchLoud: ['Top: your pitch. Bottom: loudness. Tap to jump.', 'పైన: శ్రుతి. కింద: ధ్వని స్థాయి. నొక్కి ముందుకు వెళ్లండి.'],
  lang: ['Language', 'భాష'], mySa: ['My Sa (shruti)', 'నా స (శ్రుతి)'], openAll: ['Open all lessons', 'అన్ని పాఠాలు తెరువు'], reset: ['Erase my progress', 'నా ప్రగతిని తుడిచివేయి'], resetQ: ['Tap again to erase everything except recordings', 'రికార్డింగ్‌లు తప్ప అన్నీ తుడిచివేయడానికి మళ్లీ నొక్కండి'], priv: ['Your voice, recordings and progress stay on this device. Nothing is uploaded.', 'మీ గొంతు, రికార్డింగ్‌లు, ప్రగతి ఈ పరికరంలోనే ఉంటాయి. ఏదీ అప్‌లోడ్ కాదు.'],
  steps: ['How to practise', 'ఎలా సాధన చేయాలి'], roomP: ['There is no score here. Record at least 20 seconds to complete it.', 'ఇక్కడ స్కోరు ఉండదు. పూర్తి చేయడానికి కనీసం 20 సెకన్లు రికార్డు చేయండి.'], done: ['Completed', 'పూర్తయింది'], female: ['higher voices often use 4 to 6', 'పై గొంతులకు తరచుగా 4 నుంచి 6'], sorry: ['Something went wrong with the sound. Please try again.', 'ధ్వనిలో సమస్య వచ్చింది. మళ్లీ ప్రయత్నించండి.']
};
const HANDS = { clap: ['Clap', 'దెబ్బ'], wave: ['Wave', 'విసురు'], f: [['Little finger', 'చిటికెన వేలు'], ['Ring finger', 'ఉంగరపు వేలు'], ['Middle finger', 'మధ్య వేలు'], ['Index finger', 'చూపుడు వేలు'], ['Thumb', 'బొటన వేలు']] };
const NAMES = { S: ['Sa', 'స'], R: ['Ri', 'రి'], G: ['Ga', 'గ'], M: ['Ma', 'మ'], P: ['Pa', 'ప'], D: ['Da', 'ద'], N: ['Ni', 'ని'] };

/* ---------- 2. SAVED PROGRESS ----------
   Kept in this browser. Saving waits a moment so it never slows singing. */
const KEY = 'nadam.v1';
const fresh = () => ({ lang: 'en', sa: 50, raga: 'maya', tala: 'adi', bpm: 60, level: 'beg', drone: 1, beat: 1, guide: 0, turn: 1, gv: 'a', open: 0, prog: {}, days: {}, range: null, rlog: [], long: 0 });
let S = fresh();
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') S = Object.assign(fresh(), o); } catch (e) {}
if (!RAGAS[S.raga]) S.raga = 'maya'; if (S.tala && !TALAS[S.tala]) S.tala = 'adi'; if (!(S.sa >= 40 && S.sa <= 65)) S.sa = 50; if (!LEVELS.some(l => l.id === S.level)) S.level = 'beg';
let saveT = 0;
const flush = () => { clearTimeout(saveT); saveT = 0; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = () => { if (!saveT) saveT = setTimeout(flush, 400); };
addEventListener('pagehide', flush);

/* ---------- 3. SMALL HELPERS ---------- */
const $ = id => document.getElementById(id), li = () => S.lang === 'te' ? 1 : 0;
const L = pair => pair[li()], t = k => W[k][li()];
const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const setText = (el, s) => { if (el.textContent !== s) el.textContent = s; };        // touch the page only on change
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const dkey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const daysAgo = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - n); return d; };
const today = () => { const k = dkey(); return S.days[k] || (S.days[k] = { s: 0, a: 0, n: 0, p: {} }); };
const dbTxt = v => v <= -99 ? '–' : '−' + Math.abs(v).toFixed(1) + ' dB';
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
let toastT = 0;
function toast(s) { const e = $('toast'), d = $('sheet'); (d.open ? d : document.body).appendChild(e);      // a pop-up covers the page, so show the message on top of it
  e.textContent = s; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 3600); }
function micError(e) {
  Sound.micOff();
  const k = e && e.message === 'insecure' ? 'insecure' : e && e.name === 'NotFoundError' ? 'noMicDev' : e && /NotAllowed|Security/.test(e.name) ? 'noMic' : 'sorry';
  toast(t(k) + (k === 'sorry' && e && e.name ? ` (${e.name})` : ''));            // the name in brackets helps to find the cause
}
let lock = null;                                         // keeps the screen awake, and hides the menu, while singing
const awake = async on => { document.body.classList.toggle('busy', on); try { if (on) lock = lock || await navigator.wakeLock.request('screen'); else if (lock) { lock.release(); lock = null; } } catch (e) {} };

/* ---------- 4. SWARA MATHS ---------- */
const saHz = () => Sound.midiHz(S.sa);
const NOTE = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], KATTAI = ['1', '1½', '2', '2½', '3', '4', '4½', '5', '5½', '6', '6½', '7'];
const noteName = m => NOTE[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
const saName = (m = S.sa) => `${KATTAI[m % 12]} (${noteName(m)})`;
const swHTML = (k, oct = 0) => `<i class="sw${oct > 0 ? ' up' : oct < 0 ? ' dn' : ''}">${NAMES[k][li()]}</i>`;
const token = w => ({ k: w[0], oct: w[1] === "'" ? 1 : w[1] === '.' ? -1 : 0 });
/* every swara of a raga between two heights, as {k, oct, semi, y} */
const spell = {};
function swaras(raga) {
  if (!spell[raga]) { const a = []; for (let o = -2; o <= 3; o++) for (const k in RAGAS[raga].s) { const semi = RAGAS[raga].s[k] + 12 * o; a.push({ k, oct: o, semi, y: Sound.just(semi) }); } spell[raga] = a; }
  return spell[raga];
}
/* the closest swara to a pitch, and how far away it is in cents */
const near = { sw: null, cents: 0 };
function nearest(raga, y) { let b = null, d = 99; for (const s of swaras(raga)) { const e = Math.abs(y - s.y); if (e < d) { d = e; b = s; } } near.sw = b; near.cents = (y - b.y) * 100; return near; }
const toY = hz => 12 * Math.log2(hz / saHz());
const droneFirst = raga => 'P' in RAGAS[raga].s ? 1.5 : 4 / 3;      // Pa string, or Ma when the raga has no Pa
/* which reference voice: chosen by you, or matched to your Sa */
const voiceKind = () => 'fmi'.includes(S.gv) ? S.gv : S.sa >= 55 ? 'f' : 'm';
const voiceReady = () => Promise.race([Sound.setVoice(voiceKind()), new Promise(ok => setTimeout(ok, 5000))]);
const voiceMenu = id => `<select id="${id}">${[['a', 'gvA'], ['f', 'gvF'], ['m', 'gvM'], ['i', 'gvI']].map(o => `<option value="${o[0]}"${S.gv === o[0] ? ' selected' : ''}>${t(o[1])}</option>`).join('')}</select>`;
const drone = (on, raga, soft) => Sound.tanpura(on, saHz(), droneFirst(raga), soft ? .3 : .55).catch(() => {});

/* ---------- 5. DRAWING THE GRAPHS ----------
   The graphs are drawn on <canvas>. The still parts (lines and names) are
   drawn once and kept as a picture; each frame only adds what moves.
   If a device cannot keep up, the sharpness drops a little by itself.   */
let sharp = 2;
class Stage {
  constructor(cv, onSize) { this.cv = cv; this.g = cv.getContext('2d'); this.w = this.h = 0; this.key = ''; this.back = document.createElement('canvas'); this.onSize = onSize; new ResizeObserver(() => { this.fit(); onSize && onSize(); }).observe(cv); }
  fit() { const r = Math.min(sharp, window.devicePixelRatio || 1), w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || (w === this.w && h === this.h && r === this.r)) return; this.w = w; this.h = h; this.r = r; this.cv.width = Math.round(w * r); this.cv.height = Math.round(h * r); this.key = ''; }
  range(lo, hi) { this.lo = lo; this.hi = hi; }
  y(v) { return 20 + (this.hi - v) / (this.hi - this.lo) * (this.h - 40); }
  scale(raga) {                                          // clears the canvas and draws the swara lines
    const g = this.g, key = [this.w, this.h, this.r, this.lo, this.hi, raga, S.lang].join();
    if (key !== this.key) { this.key = key; this.back.width = this.cv.width; this.back.height = this.cv.height; const b = this.back.getContext('2d'); b.setTransform(this.r, 0, 0, this.r, 0, 0); lines(b, this, raga, this.w); }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); g.drawImage(this.back, 0, 0); g.setTransform(this.r, 0, 0, this.r, 0, 0);
  }
}
const FONT = '13px system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Telugu","Nirmala UI",sans-serif';
function lines(b, st, raga, w) {
  b.font = FONT; b.textBaseline = 'middle'; let last = 1e9;
  for (const s of swaras(raga)) {
    if (s.y < st.lo - .3 || s.y > st.hi + .3) continue;
    const y = st.y(s.y), main = s.k === 'S' || s.k === 'P';
    b.fillStyle = main ? '#ffffff30' : '#ffffff14'; b.fillRect(44, Math.round(y), w - 44, 1);
    if (last - y < 13) continue; last = y;               // skip a name that would touch the one below
    const n = NAMES[s.k][li()]; b.fillStyle = main ? '#e8c478' : '#aaa3b6'; b.fillText(n, 14, y + 1);
    if (s.oct) { b.beginPath(); b.arc(14 + b.measureText(n).width / 2, y + (s.oct > 0 ? -9 : 10), 1.5, 0, 7); b.fill(); }
  }
}
/* the voice line: the last few thousand readings in a ring, so memory never grows */
class Trail {
  constructor() { this.n = 4096; this.t = new Float64Array(this.n); this.v = new Float32Array(this.n); this.i = 0; }
  add(t, v) { const k = this.i++ % this.n; this.t[k] = t; this.v[k] = v; }                 // v = NaN means silence
  clear() { this.i = 0; }
  draw(st, xOf, from, shift) {
    const g = st.g, stop = Math.max(0, this.i - this.n + 1); let pen = false, pt = 0, pv = 0, hx = -1, hy = 0;
    g.beginPath();
    for (let i = this.i - 1; i >= stop; i--) {
      const k = i % this.n, tt = this.t[k], v = this.v[k] + shift; if (tt < from) break;
      if (v !== v) { pen = false; continue; }
      const x = xOf(tt), y = clamp(st.y(v), 4, st.h - 4);
      if (pen && pt - tt < .16 && Math.abs(v - pv) < 5) g.lineTo(x, y); else g.moveTo(x, y);
      if (hx < 0 && i > this.i - 4) { hx = x; hy = y; }
      pen = true; pt = tt; pv = v;
    }
    g.lineJoin = g.lineCap = 'round';
    g.strokeStyle = '#e8c47826'; g.lineWidth = 10; g.stroke(); g.strokeStyle = '#f6dfa6'; g.lineWidth = 2.6; g.stroke();
    if (hx >= 0) { g.fillStyle = '#e8c47840'; g.beginPath(); g.arc(hx, hy, 12, 0, 7); g.fill(); g.fillStyle = '#fff3d2'; g.beginPath(); g.arc(hx, hy, 4.5, 0, 7); g.fill(); }
  }
}

/* ---------- 6. LISTENING LOOP, DIAL AND TALA ----------
   One loop for the whole app. It runs only while something is moving,
   so the battery rests when you are reading.                            */
let tick = null, raf = 0, prev = 0, slow = 0, frames = 0;
function step(ts) {
  raf = 0; if (!tick) return;
  const d = ts - prev; prev = ts;
  if (d < 200) { slow += d; if (++frames === 90) { if (slow / 90 > 24 && sharp > 1) { sharp = 1; stages.forEach(s => s.fit()); } slow = frames = 0; } }
  tick(ts); if (tick && !raf) raf = requestAnimationFrame(step);
}
function run(fn) { tick = fn; prev = performance.now(); slow = frames = 0; if (!raf) raf = requestAnimationFrame(step); }
const halt = () => { tick = null; };
let lastRead = 0, uiAt = 0;
/* read the microphone about 40 times a second, whatever the screen speed */
function poll(gate) { const n = performance.now(); if (n - lastRead < 22) return null; const dt = Math.min(.06, (n - lastRead) / 1000); lastRead = n; const r = Sound.read(gate); r.dt = dt; return r; }
const uiDue = () => { const n = performance.now(); if (n - uiAt < 80) return false; uiAt = n; return true; };

const dialHTML = () => `<div class="glow"></div><div class="top0"></div><div class="arm"></div><div><div class="d1">–</div><div class="d2"></div><div class="d3"></div></div>`;
function dial(el, y, hz, raga, idle) {
  const q = c => el.querySelector(c), d1 = q('.d1'), d2 = q('.d2');
  if (hz) {
    const n = nearest(raga, y), c = n.cents, st = Math.abs(c) <= 25 ? 'in' : c < 0 ? 'low' : 'high', id = n.sw.k + n.sw.oct + S.lang;
    if (d1.dataset.k !== id) { d1.dataset.k = id; d1.innerHTML = swHTML(n.sw.k, n.sw.oct); }
    q('.arm').style.transform = `rotate(${clamp(c * 1.1, -110, 110).toFixed(1)}deg)`;
    el.classList.add('on'); el.classList.toggle('in', st === 'in'); d2.className = 'd2 ' + st; setText(d2, t(st === 'in' ? 'inTune' : st));
    setText(q('.d3'), hz.toFixed(1) + ' Hz · ' + (c < 0 ? '−' : '+') + Math.abs(c).toFixed(0) + '¢');
  } else { el.classList.remove('on', 'in'); d2.className = 'd2'; setText(d2, t(idle ? 'off' : 'quiet')); if (idle) { d1.dataset.k = ''; setText(d1, '–'); } setText(q('.d3'), idle ? t('shruti') + ' ' + saName() : ''); }
}
/* turn a tala into its hand actions: [{k:'clap'|'f'|'wave', f, sep, kind}] */
function hands(tala) {
  const a = [];
  TALAS[tala].a.forEach((p, i) => { const sep = i > 0; if (p[0] === 'L') { const n = +p.slice(1); for (let j = 0; j < n; j++) a.push(j ? { k: 'f', f: (j - 1) % 5, kind: 0 } : { k: 'clap', kind: 1, sep }); } else { a.push({ k: 'clap', kind: 1, sep }); if (p === 'O') a.push({ k: 'wave', kind: 0 }); } });
  a[0].kind = 2; return a;
}
const beatsHTML = hs => hs.map((h, i) => `<span class="${h.sep ? 'sep ' : ''}${h.k === 'clap' ? 'c' : ''}">${i + 1}</span>`).join('');
function showBeat(box, line, hs, i) { const on = box.querySelector('.on'); if (on) on.classList.remove('on'); if (i < 0) { setText(line, ''); return; } box.children[i].classList.add('on'); const h = hs[i]; setText(line, L(h.k === 'f' ? HANDS.f[h.f] : HANDS[h.k])); }

/* ---------- 7. LEARN SCREEN AND LESSONS ---------- */
const ALL = LEVELS.flatMap(l => l.lessons.map((x, i) => Object.assign(x, { lv: l, i })));
const byId = id => ALL.find(x => x.id === id), P = id => S.prog[id] || { b: 0, st: 0 };
const isOpen = x => S.open || x.i === 0 || P(x.id).st > 0 || P(x.lv.lessons[x.i - 1].id).st > 0;
const nextUp = lv => lv.lessons.find(x => !P(x.id).st) || lv.lessons[0];
const starStr = n => '★'.repeat(n) + '☆'.repeat(3 - n);
const starsFor = p => p >= 90 ? 3 : p >= 75 ? 2 : p >= 60 ? 1 : 0;
const lessonTitle = x => L(x.n);

function drawHero() {                                    // the picture of a voice line, laptops only
  const w = 520, h = 290, y = i => 16 + i * (h - 32) / 7, col = 36, stp = (w - 80) / 5; let s = '', d = `M${col} ${y(7)}`;
  ['S', 'N', 'D', 'P', 'M', 'G', 'R', 'S'].forEach((k, i) => { s += `<path d="M${col} ${y(i)}H${w}" stroke="#ffffff${i === 3 ? '30' : '12'}"/><text x="0" y="${y(i) + 5}" font-size="13" fill="${i === 3 ? '#e8c478' : '#aaa3b6'}">${NAMES[k][li()]}</text>`; });
  for (let k = 0; k < 5; k++) { const x = col + k * stp, r = 7 - k; if (k) d += `C${x - stp * .06} ${y(r + 1)} ${x - stp * .1} ${y(r)} ${x + stp * .14} ${y(r)}`; d += `C${x + stp * .3} ${y(r) - 4} ${x + stp * .48} ${y(r) + 4} ${x + stp * .72} ${y(r)}`; }
  const ex = col + 4 * stp + stp * .72;
  $('hero-wave').innerHTML = `<svg viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round">${s}<path d="${d}" stroke="#e8c478" stroke-width="11" opacity=".14"/><path d="${d}" stroke="#f6dfa6" stroke-width="3"/><circle cx="${ex}" cy="${y(3)}" r="14" fill="#e8c478" opacity=".2"/><circle cx="${ex}" cy="${y(3)}" r="5" fill="#fff3d2"/></svg>`;
}
function renderLearn() {
  const lv = LEVELS.find(l => l.id === S.level), nx = nextUp(lv), begun = Object.keys(S.prog).length > 0;
  $('hero-h').innerHTML = li() ? 'మీ గొంతు,<br><em>ఒక్కో స్వరంగా.</em>' : 'Sing with <em>shruti, tala</em> and confidence.';
  $('hero-go').href = '#l-' + nx.id; setText($('hero-go'), begun ? t('cont') + ': ' + lessonTitle(nx) : t('begin'));
  $('hero-raga').innerHTML = L(RAGAS[S.raga].n) + '<br>' + t('shruti') + ' ' + saName(); drawHero();
  $('levels').setAttribute('aria-label', t('levels'));
  $('levels').innerHTML = LEVELS.map((l, i) => `<button type="button" data-lv="${l.id}" aria-pressed="${l.id === S.level}"><small>0${i + 1}</small><b>${L(l.n)}</b><span>${L(l.d)}</span></button>`).join('');
  $('lessons').innerHTML = lv.lessons.map((x, i) => {
    const open = isOpen(x), p = P(x.id), end = x.type === 'sing' || x.type === 'ear' ? `<span class="stars" role="img" aria-label="${p.st} ${t('starsOf')}">${open ? starStr(p.st) : ''}</span>` : p.st ? `<span class="ok">${ic('check')}</span>` : '';
    return `<li><a class="row${open ? '' : ' locked'}${x === nx && open ? ' next' : ''}" href="#l-${x.id}"${open ? '' : ' aria-disabled="true"'}><span class="n">${!open ? ic('lock') : x.type === 'theory' ? ic('book') : x.type === 'ear' ? ic('ear') : x.type === 'room' ? ic('mic') : i + 1}</span><span><b>${lessonTitle(x)}</b><small>${L(x.d)}${open ? '' : ' · ' + t('lockedS')}</small></span>${end}</a></li>`;
  }).join('');
  const p = today().p, item = (k, href, w, m) => `<a href="${href}" class="${p[k] ? 'done' : ''}"><span class="box">${ic('check')}</span>${w}<small>${m} ${t('min')}</small></a>`;
  $('plan').innerHTML = `<h2>${t('plan')}</h2><div class="plan">${item('breath', '#breathe', t('pBreath'), 2)}${item('long', '#l-longsa', t('pLong'), 1)}${item('lesson', '#l-' + (nx.id === 'longsa' ? 'sapasa' : nx.id), t('pLesson'), 5)}${item('cool', '#breathe', t('pCool'), 2)}</div>`;
}
$('levels').onclick = e => { const b = e.target.closest('[data-lv]'); if (b) { S.level = b.dataset.lv; save(); renderLearn(); } };
$('lessons').onclick = e => { const a = e.target.closest('.locked'); if (a) { e.preventDefault(); toast(t('locked')); } };

/* remember a result; returns true when the lesson is passed */
function finish(x, pct, scored) {
  const st = scored ? starsFor(pct) : 3, o = P(x.id), d = today();
  S.prog[x.id] = { b: Math.max(o.b, Math.round(pct)), st: Math.max(o.st, st) };
  if (x.type === 'sing') { d.a += pct; d.n++; }
  d.p[x.id === 'longsa' ? 'long' : 'lesson'] = 1; S.level = x.lv.id; save(); return st > 0;
}

/* --- 7a. Sung lessons --- */
let les = null, job = null; const trail = new Trail(); let kalam = 1;
const lesRaga = x => x.raga || 'maya', lesTala = x => x.tala || 'adi';
function openSing(x) {
  les = x; kalam = x.kalam || 1;
  $('les-tip').textContent = x.tip ? L(x.tip) : ''; $('les-tip').hidden = !x.tip;
  $('les-kalam').innerHTML = [1, 2, 4].map((k, i) => `<button type="button" data-k="${k}">${i + 1}</button>`).join('');
  $('les-nota').innerHTML = x.rows.map(r => { const w = r.split(' '), hs = hands(lesTala(x)); return '<p>' + w.map((c, i) => `<span class="${w.length === hs.length && hs[i].sep ? 'sep' : ''}">${c === ',' ? '–' : swHTML(token(c).k, token(c).oct)}</span>`).join('') + '</p>'; }).join('');
  $('les-beats').innerHTML = beatsHTML(hands(lesTala(x))); $('les-hand').textContent = '';
  $('les-want').textContent = $('les-got').textContent = '–'; $('les-say').textContent = ''; $('les-count').textContent = '';
  $('les-gv').innerHTML = voiceMenu('gv-sel'); $('gv-sel').onchange = e => { S.gv = e.target.value; save(); stopLesson(); };
  trail.clear(); syncSing(); stLes.fit(); idleLane();
}
function syncSing() {
  $('les-kalam').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === kalam));
  $('les-bpm').value = S.bpm; $('les-bpm-n').textContent = S.bpm + ' ' + t('perMin');
  document.querySelectorAll('[data-opt]').forEach(b => b.setAttribute('aria-pressed', !!S[b.dataset.opt]));
  const m = job && job.mode; $('les-listen').textContent = m === 'listen' ? t('stop') : t('listen'); $('les-go').innerHTML = m === 'sing' ? t('stop') : ic('mic') + t('sing'); $('les-go').classList.toggle('stop', m === 'sing');
}
/* write a lesson out as timed notes. Times are in seconds from the first beat.
   turns = every row comes twice: first the voice sings it (g: 1), then you do */
function compile(x, turns) {
  const raga = RAGAS[lesRaga(x)].s, hs = hands(lesTala(x)), cells = (turns ? x.rows.flatMap(w => [w, w]) : x.rows).join(' ').split(' '), unit = 60 / S.bpm / kalam;
  let rep = 1; while (!turns && rep < kalam && (cells.length * rep / kalam) % hs.length) rep++;       // finish on a full round of the tala
  const notes = [], cellAt = [], rowOf = []; let lo = 99, hi = -99;
  if (turns) { let base = 0; x.rows.forEach(w => { const n = w.split(' ').length; for (let g = 1; g >= 0; g--) for (let i = 0; i < n; i++) rowOf.push([g, base + i]); base += n; }); }
  for (let r = 0; r < rep; r++) cells.forEach((c, i) => {
    const at = r * cells.length + i;
    if (c === ',' && notes.length) { notes[notes.length - 1].e = (at + 1) * unit; } else { const k = token(c), semi = raga[k.k] + 12 * k.oct, y = Sound.just(semi); notes.push({ s: at * unit, e: (at + 1) * unit, k: k.k, oct: k.oct, semi, y, g: turns ? rowOf[i][0] : 0, tot: 0, hit: [0, 0, 0], sum: 0, cnt: 0 }); if (y < lo) lo = y; if (y > hi) hi = y; }
    cellAt.push(turns ? rowOf[i][1] : i);
  });
  return { notes, cellAt, turns, unit, hs, beat: 60 / S.bpm, end: cells.length * rep * unit, lo, hi };
}
const stLes = new Stage($('les-c'), () => { if (!job) idleLane(); });
function lane(c, tNow, mode) {                           // one picture of the moving lane
  const st = stLes, g = st.g; if (!st.w) return;
  st.range(c.lo - 2, c.hi + 2); st.scale(lesRaga(les));
  const cell = clamp(st.w / 9, 36, 70), pps = Math.max(cell / c.unit, 60), px = Math.round(st.w * .34), xOf = q => px + (q - tNow) * pps;
  g.save(); g.beginPath(); g.rect(44, 0, st.w - 44, st.h); g.clip();
  g.font = 'bold ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineCap = 'round'; g.lineWidth = 22;
  if (c.i0 === undefined) c.i0 = 0;
  while (c.i0 < c.notes.length - 1 && xOf(c.notes[c.i0].e) < 0) c.i0++;                   // forget notes already gone by
  for (let i = c.i0; i < c.notes.length; i++) {
    const n = c.notes[i], a = xOf(n.s) + 14, b = Math.max(a + 1, xOf(n.e) - 14), y = st.y(n.y); if (a > st.w + 20) break;
    const on = tNow >= n.s && tNow < n.e, r = n.tot ? n.hit[c.oct || 0] / n.tot : 0;
    g.strokeStyle = n.g ? (on ? '#8fb8ffb0' : '#8fb8ff38') : on ? '#e8c478aa' : n.tot && tNow > n.e ? (r > .7 ? '#7fd6a48c' : r > .35 ? '#e8c47859' : '#ff9f8f59') : '#e8c4783d';
    g.beginPath(); g.moveTo(a, y); g.lineTo(b, y); g.stroke();
    g.fillStyle = on ? '#1c1204' : '#f4efe6'; const nm = NAMES[n.k][li()]; g.fillText(nm, (a + b) / 2, y + 1);
    if (n.oct) { g.beginPath(); g.arc((a + b) / 2, y + (n.oct > 0 ? -9 : 9), 1.6, 0, 7); g.fill(); }
  }
  g.fillStyle = '#ffffff66'; g.fillRect(px, 0, 1.5, st.h);
  if (c.turns && mode === 'sing') { const n = c.notes.find(q => tNow < q.e); if (n) { g.fillStyle = n.g ? '#8fb8ff' : '#e8c478'; g.textAlign = 'right'; g.fillText(t(n.g ? 'hearT' : 'yourT'), st.w - 14, 18); } }
  if (mode === 'sing') trail.draw(st, xOf, tNow - px / pps, [0, 12, -12][c.oct || 0]);
  g.restore();
}
function idleLane() { if (les && les.type === 'sing' && !$('v-lesson').hidden) lane(compile(les, false), 0, ''); }

async function playLesson(mode) {
  const was = job && job.mode; stopLesson(); if (was === mode) return;
  const me = job = { mode }; syncSing(); $('les-say').textContent = ''; trail.clear();
  try { if (mode === 'sing') await Sound.micOn(); else { Sound.micOff(); await Sound.start(); } } catch (e) { if (job === me) { job = null; syncSing(); micError(e); } return; }
  await voiceReady();
  if (job !== me) { if (!job) Sound.micOff(); return; }
  const turns = mode === 'sing' && !!S.turn, c = me.c = compile(les, turns), COUNT = 4;
  const sings = n => mode === 'listen' || n.g || S.guide, len = n => (n.e - n.s) * .94, name = !les.vowel, vk = n => name ? n.k : 'S';
  let prep = 0;                                          // notes made ready one by one during the count
  if (S.drone) drone(true, lesRaga(les), mode === 'sing');
  me.t0 = Sound.now() + .35 + COUNT * c.beat; me.b = -COUNT; me.n = 0; me.cell = -1; me.oct = [0, 0, 0]; me.quiet = []; me.gate = .003; me.lo = 0; me.hi = -100; me.voiced = 0; me.began = Date.now(); me.p = []; me.d = [];
  if (mode === 'sing' && Sound.recStart()) me.rec = performance.now();   // not the audio clock: that can still read 0 here
  awake(true); const box0 = $('les-c').getBoundingClientRect(); if (box0.top < 70 || box0.bottom > innerHeight - 70) scrollTo(0, scrollY + $('les-beats').getBoundingClientRect().top - 84);
  /* sounds are lined up a little ahead, so a busy phone never misses a beat */
  me.timer = setInterval(() => {
    const till = Sound.now() + .45, beats = Math.round(c.end / c.beat);
    while (me.b < beats && me.t0 + me.b * c.beat < till) { const i = ((me.b % c.hs.length) + c.hs.length) % c.hs.length; if (me.b < 0 || S.beat) Sound.beat(me.t0 + me.b * c.beat, me.b < 0 ? 1 : c.hs[i].kind); me.b++; }
    if (voiceKind() !== 'i') for (let q = 0; q < 2 && prep < c.notes.length; prep++) if (sings(c.notes[prep])) { const n = c.notes[prep]; Sound.sung(vk(n), Sound.swaraHz(saHz(), n.semi), len(n), name); q++; }
    while (me.n < c.notes.length && me.t0 + c.notes[me.n].s < till) { const n = c.notes[me.n++]; if (sings(n)) Sound.sing(vk(n), Sound.swaraHz(saHz(), n.semi), me.t0 + n.s, len(n), mode === 'listen' || n.g ? .24 : .12, name); }
  }, 60);
  let row = -1; const box = $('les-nota'), spans = [...box.querySelectorAll('span')], rows = [...box.children], tol = les.lv.tol, OCT = [0, 12, -12];
  run(() => {
    const tv = Sound.now() - me.t0 - Sound.lag;          // where the music is, as you hear it
    if (mode === 'sing') {
      const r = poll(me.gate);
      if (r) {
        const at = tv - .05;                             // the microphone hears you a moment late
        if (at < -.1) { me.quiet.push(r.rms); if (me.quiet.length > 8) { const q = me.quiet.slice().sort((a, b) => a - b); me.gate = clamp(q[q.length >> 1] * 2, .0025, .05); } }  // learn the room noise during the count
        const y = r.hz ? toY(r.hz) : NaN; trail.add(at, c.cur !== undefined && c.notes[c.cur].g ? NaN : y); me.y = y;
        while (me.rec && (performance.now() - me.rec) / 50 > me.p.length) { me.p.push(y); me.d.push(r.db); }
        if (at >= 0) {
          while (c.cur === undefined || (c.cur < c.notes.length - 1 && at >= c.notes[c.cur].e)) c.cur = c.cur === undefined ? 0 : c.cur + 1;
          const n = c.notes[c.cur], len = n.e - n.s;
          if (!n.g && at >= n.s + Math.min(.22, len * .35) && at <= n.e - Math.min(.05, len * .1)) {   // ignore the glide into each swara
            n.tot += r.dt;
            if (y === y) {
              me.voiced += r.dt; if (r.db > me.hi) me.hi = r.db; if (r.db < me.lo) me.lo = r.db;
              for (let o = 0; o < 3; o++) { const e = Math.abs(y + OCT[o] - n.y) * 100, k = e <= tol ? 1 : e <= tol * 1.6 ? .5 : 0; n.hit[o] += k * r.dt; me.oct[o] += k * r.dt; }
              const best = me.oct.indexOf(Math.max(...me.oct)); c.oct = best;                  // singing a whole octave away is fine
              const off = (y + OCT[best] - n.y) * 100; if (Math.abs(off) < 260) { n.sum += off * r.dt; n.cnt += r.dt; }
            }
          }
        }
      }
    }
    lane(c, tv, mode);
    /* the page around the lane changes only when the swara changes */
    const bi = Math.floor(tv / c.beat);
    if (bi !== me.bi) { me.bi = bi; const cnt = $('les-count'); if (bi < 0) { cnt.classList.remove('go'); setText(cnt, bi >= -COUNT ? String(-bi) : ''); void cnt.offsetWidth; cnt.classList.add('go'); } else { setText(cnt, ''); showBeat($('les-beats'), $('les-hand'), c.hs, tv < c.end ? bi % c.hs.length : -1); } }
    const ci = Math.floor(tv / c.unit);
    if (ci !== me.cell && ci >= 0 && ci < c.cellAt.length) {
      me.cell = ci; const k = c.cellAt[ci]; box.querySelectorAll('.at').forEach(s => s.classList.remove('at')); spans[k].classList.add('at');
      const rw = rows.indexOf(spans[k].parentNode); if (rw !== row) { row = rw; rows.forEach((p, i) => p.classList.toggle('cur', i === rw)); box.scrollTop = rows[rw].offsetTop - 50; }
      const n = c.notes.find(q => tv < q.e); if (n) $('les-want').innerHTML = swHTML(n.k, n.oct);
    }
    if (mode === 'sing' && uiDue()) {
      const say = $('les-say'), n = tv >= 0 && c.notes[c.cur || 0];
      if (n && n.g) { me.g = ''; setText($('les-got'), '–'); say.className = 'say low'; setText(say, t('hearT')); }
      else if (me.y === me.y && me.y !== undefined) {
        const w = nearest(lesRaga(les), me.y + OCT[c.oct || 0]).sw, id = w.k + w.oct; if (me.g !== id) { me.g = id; $('les-got').innerHTML = swHTML(w.k, w.oct); }
        if (n) { const off = (me.y + OCT[c.oct || 0] - n.y) * 100, s = Math.abs(off) <= tol ? 'in' : off < 0 ? 'low' : 'high'; say.className = 'say ' + s; setText(say, t(s === 'in' ? 'inTune' : s)); }
      } else { me.g = ''; setText($('les-got'), '–'); say.className = 'say'; setText(say, ''); }
    }
    if (tv > c.end + .3) { if (mode === 'sing') results(me); else stopLesson(); }
  });
}
function stopLesson() {
  if (!job) return; const j = job; job = null; clearInterval(j.timer); halt(); Sound.hush(); Sound.tanpura(false); if (j.mode === 'sing') { Sound.recStop(); Sound.micOff(); }
  if (j.began) today().s += (Date.now() - j.began) / 1000; save(); awake(false); syncSing(); showBeat($('les-beats'), $('les-hand'), [], -1); $('les-count').textContent = '';
  $('les-nota').querySelectorAll('.at,.cur').forEach(e => e.classList.remove('at', 'cur'));
}
async function results(me) {
  const x = les, c = me.c; let hit = 0, tot = 0; const by = {};
  c.notes.forEach(n => { hit += n.hit[c.oct || 0]; tot += n.tot; const b = by[n.k] || (by[n.k] = [0, 0]); b[0] += n.sum; b[1] += n.cnt; });
  const pct = tot ? Math.round(hit / tot * 100) : 0, heard = tot && me.voiced / tot > .12;
  const dur = me.rec ? (performance.now() - me.rec) / 1000 : 0, blobP = me.rec ? Sound.recStop() : Promise.resolve(null);
  stopLesson(); const blob = await blobP, st = starsFor(pct), pass = heard ? finish(x, pct, true) : false;
  const tips = Object.keys(by).map(k => [k, by[k][1] ? by[k][0] / by[k][1] : 0]).filter(a => Math.abs(a[1]) > 22).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 3);
  const take = blob && blob.size ? makeTake(blob, dur, me.p, me.d, lesRaga(x), x.id) : null, nx = x.lv.lessons[x.i + 1];
  sheet(t('check'), `<div class="ringbox">${ring(pct)}<p class="stars" role="img" aria-label="${st} ${t('starsOf')}">${starStr(heard ? st : 0)}</p><h3>${t('r' + (heard ? st : 0))}</h3></div>
    <div class="advice">${!heard ? `<p>${t('noVoice')}</p>` : (tips.length ? tips.map(a => `<p><b class="gold">${NAMES[a[0]][li()]}</b> ${t(a[1] < 0 ? 'aLow' : 'aHigh')}</p>`).join('') : pass ? `<p>${t('aGood')}</p>` : '') + (st ? '' : `<p>${t('r0p')}</p>`) + `<p>${t('loud')}: ${dbTxt(me.lo)} … ${dbTxt(me.hi)}</p>`}</div>
    ${take ? `<div><p class="mut">${t('hear')}</p><audio controls preload="metadata" src="${keepUrl(blob)}"></audio></div>` : ''}
    <div class="acts even"><button class="btn line" type="button" data-a="again">${t('again')}</button>${pass && nx ? `<a class="btn" href="#l-${nx.id}" data-a="go">${t('next')}</a>` : ''}</div>${take ? `<button class="chip" type="button" data-a="save">${t('save')}</button>` : ''}`,
    { again: () => { closeSheet(); playLesson('sing'); }, go: () => closeSheet(), save: async b => { b.disabled = true; await Sound.store.save(take); setText(b, '✓ ' + t('saved')); } });
}
$('les-listen').onclick = () => playLesson('listen'); $('les-go').onclick = () => playLesson('sing');
$('les-kalam').onclick = e => { const b = e.target.closest('[data-k]'); if (b) { kalam = +b.dataset.k; stopLesson(); syncSing(); idleLane(); } };
$('les-bpm').oninput = e => { S.bpm = +e.target.value; $('les-bpm-n').textContent = S.bpm + ' ' + t('perMin'); save(); }; $('les-bpm').onchange = () => { stopLesson(); idleLane(); };
document.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => { const k = b.dataset.opt; S[k] = S[k] ? 0 : 1; save(); syncSing(); if (k === 'turn') stopLesson(); if (job && k === 'drone') drone(!!S.drone, lesRaga(les), job.mode === 'sing'); });

/* --- 7b. Reading and quiz --- */
function openTheory(x) {
  const page = $('les-page'), got = {};
  page.innerHTML = `<div class="glass pad">${x.read.map(p => `<p>${L(p)}</p>`).join('')}</div><h2>${t('quiz')}</h2>` + x.quiz.map((q, i) => `<div class="glass pad q"><h3>${i + 1}. ${L(q.q)}</h3><div class="ops" data-q="${i}">${q.o.map((o, j) => `<button type="button" data-o="${j}">${L(o)}</button>`).join('')}</div></div>`).join('') + '<div id="q-end"></div>';
  page.onclick = e => {
    const b = e.target.closest('[data-o]'); if (!b) return; const box = b.parentNode, qi = +box.dataset.q, q = x.quiz[qi]; if (qi in got) return;
    got[qi] = +b.dataset.o === q.a; if (!got[qi]) b.classList.add('wrong'); box.children[q.a].classList.add('right'); [...box.children].forEach(c => c.disabled = true);
    if (Object.keys(got).length === x.quiz.length) endPage(x, Math.round(Object.values(got).filter(Boolean).length / x.quiz.length * 100), $('q-end'));
  };
}
function endPage(x, pct, box) {
  const ok = finish(x, pct, true), nx = x.lv.lessons[x.i + 1];
  box.innerHTML = `<div class="glass pad ringbox">${ring(pct)}<div class="acts even" style="margin-top:14px"><button class="btn line" type="button" id="end-again">${t('again')}</button>${ok && nx ? `<a class="btn" href="#l-${nx.id}">${t('next')}</a>` : ''}</div></div>`;
  $('end-again').onclick = () => { openLesson(x); scrollTo(0, 0); }; box.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
}
/* --- 7c. Ear training game --- */
function openEar(x) {
  const page = $('les-page'), N = 8, raga = RAGAS.maya.s; let i = 0, good = 0, cur = null, wait = 0;
  page.onclick = null;
  page.innerHTML = `<div class="glass pad"><p>${t('earP')}</p></div><button class="btn" type="button" id="ear-go">${t('earStart')}</button><div id="ear-box" hidden><p class="mut mid" id="ear-n" aria-live="polite"></p><div class="ops pads" id="ear-ops"></div></div><div id="ear-end"></div>`;
  const semi = w => raga[token(w).k] + 12 * token(w).oct;
  const play = async () => { try { await Sound.start(); await voiceReady(); } catch (e) { return toast(t('sorry')); } Sound.hush(); const n = Sound.now() + .08; Sound.sing('S', saHz(), n, .9, .24, false); Sound.sing('S', Sound.swaraHz(saHz(), semi(cur)), n + 1.05, 1.3, .24, false); };   // only "aa", so the name does not give it away
  const ask = () => {
    let w; do w = x.set[Math.floor(Math.random() * x.set.length)]; while (w === cur && x.set.length > 1); cur = w; wait = 0;
    setText($('ear-n'), `${t('q')} ${i + 1} / ${N}`); $('ear-ops').innerHTML = x.set.map(s => `<button type="button" data-w="${s}">${swHTML(token(s).k, token(s).oct)}</button>`).join(''); play();
  };
  $('ear-go').onclick = () => { if ($('ear-box').hidden) { $('ear-box').hidden = false; $('ear-go').className = 'btn line'; setText($('ear-go'), t('play')); ask(); } else play(); };
  $('ear-ops').onclick = e => {
    const b = e.target.closest('[data-w]'); if (!b || wait) return; wait = 1; const ok = b.dataset.w === cur; if (ok) good++; else b.classList.add('wrong');
    [...$('ear-ops').children].find(c => c.dataset.w === cur).classList.add('right');
    setTimeout(() => { if (les !== x || $('ear-ops') === null) return; if (++i < N) ask(); else { $('ear-box').hidden = $('ear-go').hidden = true; endPage(x, Math.round(good / N * 100), $('ear-end')); } }, ok ? 800 : 1600);
  };
}
function openLesson(x) {
  les = x; const sing = x.type === 'sing'; $('les-sing').hidden = !sing; $('les-page').hidden = sing; $('les-page').innerHTML = '';
  setText($('les-eye'), L(x.lv.n) + (sing ? ' · ' + L(RAGAS[lesRaga(x)].n) + ' · ' + L(TALAS[lesTala(x)].n) : '')); setText($('les-h'), lessonTitle(x));
  if (sing) openSing(x); else if (x.type === 'theory') openTheory(x); else openEar(x);
}

/* ---------- 8. LIVE GRAPH ---------- */
const live = { trail: new Trail(), zoom: 0, raga: S.raga, tala: S.tala, room: null };
const ZOOM = [[-5.5, 14], [-1.5, 13.5], [-12.5, 24.5]];
const stLive = new Stage($('live-c'), () => { if (!live.on) drawLive(); });
const stages = [stLive, stLes];
function drawLive() { const st = stLive; if (!st.w) return; st.range(...ZOOM[live.zoom]); st.scale(live.raga); if (live.on || live.trail.i) { const w = clamp(st.w / 90, 5, 10), nw = live.at || 0, px = st.w * .84, pps = (px - 44) / w; st.g.save(); st.g.beginPath(); st.g.rect(44, 0, st.w, st.h); st.g.clip(); live.trail.draw(st, q => px + (q - nw) * pps, nw - w, 0); st.g.restore(); } }
function renderLive(room) {
  live.room = room; if (room) { live.raga = room.raga || S.raga; live.tala = room.tala === '' ? '' : S.tala || 'adi'; } else { live.raga = S.raga; live.tala = S.tala; }
  $('live-back').hidden = !room; $('room').hidden = !room; setText($('live-h'), room ? lessonTitle(room) : t('liveH'));
  if (room) $('room').innerHTML = `<h2>${t('steps')}</h2><ul class="ticks">${room.steps.map(s => `<li>${L(s)}</li>`).join('')}</ul><p class="note" style="margin-top:12px">${P(room.id).st ? '✓ ' + t('done') : t('roomP')}</p>`;
  $('live-raga').innerHTML = Object.keys(RAGAS).map(k => `<option value="${k}">${L(RAGAS[k].n)}</option>`).join('');
  $('live-tala').innerHTML = `<option value="">${t('noTala')}</option>` + Object.keys(TALAS).map(k => `<option value="${k}">${L(TALAS[k].n)}</option>`).join('');
  $('live-dial').innerHTML = dialHTML(); $('live-loud').innerHTML = `<div><span>${t('loud')}</span><b id="lv-db">–</b></div><p class="bar"><i id="lv-bar"></i></p><div><span>${t('peak')}</span><b id="lv-pk">–</b></div>`;
  syncLive(); stLive.fit(); drawLive();
}
function syncLive() {
  setText($('live-eye'), L(RAGAS[live.raga].n) + ' · ' + t('shruti') + ' ' + saName()); $('live-raga').value = live.raga; $('live-tala').value = live.tala;
  setText($('live-mic'), t(live.on ? 'stop' : 'start')); setText($('live-rec'), live.rec ? t('stopRec') + ' ' + mmss(live.p.length / 20) : t('record')); $('live-rec').classList.toggle('stop', !!live.rec);
  $('live-hint').hidden = !!live.on || live.trail.i > 0; $('live-pause').setAttribute('aria-pressed', !!live.paused); $('live-drone').setAttribute('aria-pressed', !!live.drone); $('live-beat').setAttribute('aria-pressed', !!live.beat);
  setText($('live-zoom'), t('zoom') + ': ' + ['1½', '1', '3'][live.zoom] + ' ' + t('octaves'));
  $('live-beat').disabled = !live.tala; const show = !!live.beat; $('live-beats').hidden = $('live-hand').hidden = !show;
  if (!live.on) dial($('live-dial'), 0, 0, live.raga, true);
}
async function liveOn() {
  if (live.on) return true; try { await Sound.micOn(); } catch (e) { micError(e); return false; }
  if ($('v-live').hidden) { Sound.micOff(); return false; }
  live.on = true; live.paused = false; live.pk = -100; live.began = Date.now(); live.trail.clear(); live.t0 = performance.now(); awake(true); syncLive();
  run(() => {
    const at = (performance.now() - live.t0) / 1000, r = poll(.003);
    if (r) {
      const y = r.hz ? toY(r.hz) : NaN; if (!live.paused) live.trail.add(at, y); live.y = y; if (r.peak > live.pk) live.pk = r.peak;
      if (live.rec) { while ((performance.now() - live.rec) / 50 > live.p.length) { live.p.push(y); live.d.push(r.db); } if (live.p.length > 12000) liveSave(); }
      $('lv-bar').style.transform = `scaleX(${clamp((r.db + 60) / 60, 0, 1).toFixed(3)})`;
      if (uiDue()) { dial($('live-dial'), y, r.hz, live.raga); setText($('lv-db'), dbTxt(r.db)); setText($('lv-pk'), dbTxt(live.pk)); if (live.rec) setText($('live-rec'), t('stopRec') + ' ' + mmss(live.p.length / 20)); }
    }
    if (!live.paused) { live.at = at; drawLive(); }
  });
  return true;
}
function liveOff() {
  if (live.rec) { live.rec = 0; Sound.recStop(); }
  if (live.on) { live.on = false; halt(); today().s += (Date.now() - live.began) / 1000; save(); $('lv-bar').style.transform = 'scaleX(0)'; }
  Sound.micOff(); awake(false); syncLive();
}
async function liveSave() {
  const dur = (performance.now() - live.rec) / 1000, p = live.p, d = live.d; live.rec = 0; syncLive(); const blob = await Sound.recStop(); if (!blob || !blob.size) return toast(t('noRec'));
  const r = makeTake(blob, dur, p, d, live.raga, live.room ? live.room.id : 'live'); await Sound.store.save(r); toast('✓ ' + t('saved'));
  if (live.room && dur >= 20) { finish(live.room, 100, false); renderLiveNote(); } openTake(r);
}
const renderLiveNote = () => { const n = $('room').querySelector('.note'); if (n) n.textContent = '✓ ' + t('done'); };
$('live-mic').onclick = async () => { if (live.on) { if (live.rec) await liveSave(); liveOff(); } else liveOn(); };
$('live-rec').onclick = async () => { if (live.rec) return liveSave(); if (!Sound.canRecord()) return toast(t('noRec')); if (!await liveOn()) return; if (Sound.recStart()) { live.rec = performance.now(); live.p = []; live.d = []; syncLive(); } };
$('live-drone').onclick = () => { live.drone = !live.drone; drone(live.drone, live.raga); syncLive(); };
$('live-pause').onclick = () => { live.paused = !live.paused; syncLive(); };
$('live-clear').onclick = () => { live.trail.clear(); live.pk = -100; drawLive(); syncLive(); };
$('live-zoom').onclick = () => { live.zoom = (live.zoom + 1) % 3; drawLive(); syncLive(); };
$('live-raga').onchange = e => { live.raga = e.target.value; if (!live.room) { S.raga = live.raga; save(); } if (live.drone) drone(true, live.raga); syncLive(); drawLive(); };
$('live-tala').onchange = e => { live.tala = e.target.value; if (!live.room) { S.tala = live.tala; save(); } const was = live.beat; metro(false); if (was && live.tala) metro(true); syncLive(); };
$('live-beat').onclick = () => metro(!live.beat);
/* a steady tala to sing with */
async function metro(on) {
  clearInterval(live.mt); live.beat = on; if (!on) { syncLive(); return; }
  try { await Sound.start(); } catch (e) { live.beat = false; return toast(t('sorry')); }
  if (!live.beat) return;
  const hs = hands(live.tala), gap = 60 / S.bpm; let n = 0, shown = -1; const t0 = Sound.now() + .15; $('live-beats').innerHTML = beatsHTML(hs); syncLive(); clearInterval(live.mt);
  live.mt = setInterval(() => { while (t0 + n * gap < Sound.now() + .3) { Sound.beat(t0 + n * gap, hs[n % hs.length].kind); n++; } const b = Math.floor((Sound.now() - Sound.lag - t0) / gap); if (b >= 0 && b !== shown) { shown = b; showBeat($('live-beats'), $('live-hand'), hs, b % hs.length); } }, 50);
}

/* ---------- 9. TUNER ---------- */
const tun = {};
function renderTuner() {
  setText($('tuner-eye'), t('shruti') + ' ' + saName() + ' · ' + saHz().toFixed(1) + ' Hz'); $('tuner-dial').innerHTML = dialHTML(); syncTuner();
  $('pads').innerHTML = swaras(S.raga).filter(s => s.oct === 0 || (s.oct === 1 && s.k === 'S')).map(s => `<button type="button" data-s="${s.semi}" data-k="${s.k}">${swHTML(s.k, s.oct)}</button>`).join('');
}
function syncTuner() { setText($('tuner-mic'), t(tun.on ? 'stop' : 'start')); $('tuner-mic').classList.toggle('stop', !!tun.on); $('tuner-drone').setAttribute('aria-pressed', !!tun.drone); if (!tun.on) dial($('tuner-dial'), 0, 0, S.raga, true); }
$('tuner-mic').onclick = async () => {
  if (tun.on) return tunerOff(); try { await Sound.micOn(); } catch (e) { return micError(e); }
  if ($('v-tuner').hidden) return Sound.micOff();
  tun.on = true; awake(true); syncTuner(); run(() => { const r = poll(.003); if (r && uiDue()) dial($('tuner-dial'), r.hz ? toY(r.hz) : 0, r.hz, S.raga); });
};
function tunerOff() { if (tun.on) { tun.on = false; halt(); Sound.micOff(); awake(false); syncTuner(); } }
$('tuner-drone').onclick = () => { tun.drone = !tun.drone; drone(tun.drone, S.raga); syncTuner(); };
$('pads').onclick = async e => { const b = e.target.closest('[data-s]'); if (!b) return; try { await Sound.start(); await voiceReady(); Sound.hush(); Sound.sing(b.dataset.k, Sound.swaraHz(saHz(), +b.dataset.s), Sound.now() + .15, 1.5, .24, true); } catch (x) { toast(t('sorry')); } };

/* ---------- 10. BREATHING ---------- [phase, seconds, circle size] */
const BREATHS = [
  { id: 'calm', n: ['Belly breath', 'పొట్ట శ్వాస'], d: ['In 4, out 6', 'లోపలికి 4, బయటికి 6'], p: [['bIn', 4, 1], ['bOut', 6, .45]] },
  { id: 'hiss', n: ['Steady hiss', 'స్థిరమైన "స్స్"'], d: ['In 4, hold 2, hiss 12', 'లోపలికి 4, ఆపి 2, వదిలి 12'], p: [['bIn', 4, 1], ['bHold', 2, 1], ['bHiss', 12, .45]] },
  { id: 'hum', n: ['Humming cool-down', 'హమ్మింగ్ విశ్రాంతి'], d: ['In 4, hum 8', 'లోపలికి 4, హమ్ 8'], p: [['bIn', 4, 1], ['bHum', 8, .45]] }
];
const POSTURE = [['Sit or stand upright, chest open', 'నిటారుగా కూర్చోండి లేదా నిలబడండి, ఛాతీ విచ్చుకుని'], ['Shoulders low and relaxed', 'భుజాలు వదులుగా'], ['Chin level, jaw loose', 'గడ్డం సమంగా, దవడ వదులుగా'], ['Belly moves out as you breathe in', 'గాలి తీసుకునేటప్పుడు పొట్ట బయటికి']];
const lung = { k: 0 }; const longest = {};
function renderBreathe() {
  $('breaths').innerHTML = BREATHS.map((b, i) => `<button class="row${i === lung.k ? ' next' : ''}" type="button" aria-pressed="${i === lung.k}" data-b="${i}"><span class="n">${ic('breathe')}</span><span><b>${L(b.n)}</b><small>${L(b.d)}</small></span></button>`).join('');
  $('posture').innerHTML = POSTURE.map(p => `<li>${L(p)}</li>`).join(''); setText($('lung-go'), t(lung.on ? 'stop' : 'start')); if (!lung.on) { setText($('lung-w'), t('ready')); setText($('lung-n'), ''); }
  $('longest').innerHTML = `<h2>${t('longH')}</h2><p class="mut">${t('longP')}</p><p class="big" id="long-n">${longest.on ? '0.0' : (longest.last || 0).toFixed(1)} ${t('sec')}</p><p class="mut" id="long-s">${t('best')}: ${S.long.toFixed(1)} ${t('sec')}${longest.last ? ' · ' + t('steady') + ' ' + longest.st + '%' : ''}</p><button class="btn line" type="button" id="long-go" style="margin-top:12px">${t(longest.on ? 'stop' : 'start')}</button>`;
  $('long-go').onclick = longGo;
}
function lungStop(done) {
  if (!lung.on) return; lung.on = false; clearInterval(lung.tm); const c = $('lung-c'); c.style.transition = 'transform 1s ease'; c.style.transform = 'scale(.45)'; awake(false);
  const s = (Date.now() - lung.t0) / 1000; today().s += s; if (s >= 60) today().p[BREATHS[lung.k].id === 'hum' ? 'cool' : 'breath'] = 1; save(); renderBreathe(); if (done) setText($('lung-w'), t('wellDone'));
}
$('lung-go').onclick = () => {
  if (lung.on) return lungStop(); longStop(); lung.on = true; lung.t0 = Date.now(); setText($('lung-go'), t('stop')); awake(true); const ph = BREATHS[lung.k].p, c = $('lung-c'); let i = -1, end = 0;
  const go = () => { const n = Date.now(); if (n >= end) { if (i === ph.length - 1 && n - lung.t0 >= 116000) return lungStop(true); i = (i + 1) % ph.length; end = n + ph[i][1] * 1000; setText($('lung-w'), t(ph[i][0])); c.style.transition = `transform ${ph[i][1]}s cubic-bezier(.4,0,.6,1)`; c.style.transform = `scale(${ph[i][2]})`; } setText($('lung-n'), String(Math.ceil((end - n) / 1000))); };
  go(); lung.tm = setInterval(go, 120);
};
$('breaths').onclick = e => { const b = e.target.closest('[data-b]'); if (b) { lungStop(); lung.k = +b.dataset.b; renderBreathe(); } };
/* longest swara: counts while your voice stays near one pitch */
async function longGo() {
  if (longest.on) return longStop(); lungStop(); try { await Sound.micOn(); } catch (e) { return micError(e); } if ($('v-breathe').hidden) return Sound.micOff();
  longest.on = true; longest.last = 0; renderBreathe(); let v = [], t0 = 0, gap = 0;
  run(() => { const r = poll(.004); if (!r) return; const y = r.hz ? toY(r.hz) : NaN, n = performance.now(), mean = v.length ? v.reduce((a, b) => a + b, 0) / v.length : y;
    if (y === y && Math.abs(y - mean) < 1.2) { if (!v.length) t0 = n; v.push(y); if (v.length > 2400) v.shift(); gap = n; const s = (n - t0) / 1000; if (uiDue()) setText($('long-n'), s.toFixed(1) + ' ' + t('sec')); longest.tmp = s; }
    else if (v.length && n - gap > 350) { if (longest.tmp >= 2) { const sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) * (b - mean), 0) / v.length) * 100; longest.last = longest.tmp; longest.st = Math.round(clamp(100 - sd * 1.2, 0, 100)); S.long = Math.max(S.long, longest.last); save(); longStop(); } else v = []; } });
}
function longStop() { if (longest.on) { longest.on = false; halt(); Sound.micOff(); renderBreathe(); } }

/* ---------- 11. ME: PROGRESS AND RECORDINGS ---------- */
const ring = p => `<svg width="170" height="170" viewBox="0 0 200 200" role="img" aria-label="${p}%"><circle cx="100" cy="100" r="86" fill="none" stroke="#ffffff17" stroke-width="7"/><circle cx="100" cy="100" r="86" fill="none" stroke="#e8c478" stroke-width="7" stroke-linecap="round" stroke-dasharray="${p ? 540.4 * p / 100 : 0} 600" transform="rotate(-90 100 100)"/><text x="100" y="117" text-anchor="middle" font-size="50" fill="#f4efe6" style="font-family:var(--serif)">${p}%</text></svg>`;
const active = d => d && (d.s >= 30 || d.n > 0);
function streak() { let n = 0, i = active(S.days[dkey()]) ? 0 : 1; while (active(S.days[dkey(daysAgo(i))])) { n++; i++; } return n; }
const avgOf = a => { let s = 0, n = 0; a.forEach(d => { if (d) { s += d.a; n += d.n; } }); return n ? Math.round(s / n) : null; };
async function renderMe() {
  const wd = new Date(), mon = (wd.getDay() + 6) % 7, wk = [...Array(7)].map((_, i) => i <= mon ? S.days[dkey(daysAgo(mon - i))] : null);
  const eight = [...Array(8)].map((_, w) => avgOf([...Array(7)].map((_, d) => S.days[dkey(daysAgo((7 - w) * 7 + d))]))), acc = avgOf([...Array(14)].map((_, i) => S.days[dkey(daysAgo(i))]));
  const stars = Object.keys(S.prog).reduce((a, k) => a + (byId(k) ? S.prog[k].st : 0), 0), mins = Math.round(Object.values(S.days).reduce((a, d) => a + d.s, 0) / 60), st = streak();
  const dn = [...Array(7)].map((_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(li() ? 'te' : 'en', { weekday: li() ? 'narrow' : 'short' }));
  const pts = eight.map((v, i) => v === null ? null : [30 + i * 40, 104 - v * .9, v]).filter(Boolean), rg = S.range;
  $('v-me').innerHTML = `<div class="head"><div><p class="eye">${t('practice')}</p><h1>${li() ? `${st} ${t(st === 1 ? 'day1' : 'streak')}` : `<em>${st}</em> ${t(st === 1 ? 'day1' : 'streak')}`}</h1></div></div><div class="me">
    <div class="stat3 wide"><div class="glass pad"><b>${acc === null ? '–' : acc + '%'}</b><span class="mut">${t('accuracy')}</span></div><div class="glass pad"><b>${stars}</b><span class="mut">${t('stars')}</span></div><div class="glass pad"><b>${mins}</b><span class="mut">${t('mins')}</span></div></div>
    <div class="glass pad"><h2>${t('week')}</h2><p class="mut">${t('accuracy')}</p><div class="wk">${wk.map((d, i) => { const v = avgOf([d]); return `<div><em>${v === null ? '' : v}</em><div class="col">${v === null ? '' : `<i style="height:${Math.max(6, v)}%"></i>`}</div>${dn[i]}</div>`; }).join('')}</div></div>
    <div class="glass pad"><h2>${t('weeks')}</h2>${pts.length ? `<svg class="trend" viewBox="0 0 330 124" role="img" aria-label="${pts.map(p => p[2] + '%').join(', ')}"><path d="M20 14H320M20 59H320M20 104H320" stroke="#ffffff17"/><polyline points="${pts.map(p => p[0] + ',' + p[1]).join(' ')}" fill="none" stroke="#e8c478" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#f6dfa6"/>`).join('')}<text x="${pts[pts.length - 1][0]}" y="${pts[pts.length - 1][1] - 11}" text-anchor="middle" font-size="13" fill="#f4efe6">${pts[pts.length - 1][2]}%</text></svg>` : `<p class="mut" style="margin-top:10px">${t('weeksP')}</p>`}</div>
    <div class="glass pad"><h2>${t('range')}</h2><p class="mut" style="margin:8px 0 14px">${rg ? `${noteName(rg[0])} – ${noteName(rg[1])} · ${((rg[1] - rg[0]) / 12).toFixed(1)} ${t('octaves')}${S.rlog.length > 1 ? ` (${S.rlog.slice(-4, -1).map(r => ((r[2] - r[1]) / 12).toFixed(1)).join(' → ')} → ${((rg[1] - rg[0]) / 12).toFixed(1)})` : ''}` : t('rangeP')}</p><button class="btn line" type="button" id="me-range">${t('rangeGo')}</button></div>
    <div class="glass pad"><h2>${t('recs')}</h2><div class="recs" id="recs"></div></div></div>`;
  $('me-range').onclick = rangeTest; const all = await Sound.store.all(), box = $('recs'); if (!box) return;
  box.innerHTML = all.length ? all.map(r => `<button class="row" type="button" data-r="${r.id}"><span class="n">${ic('play')}</span><span><b>${takeName(r)}</b><small>${new Date(r.id).toLocaleDateString(li() ? 'te' : 'en', { day: 'numeric', month: 'short' })} · ${mmss(r.dur)} · ${t('avg')} ${dbTxt(r.avg)}</small></span></button>`).join('') : `<p class="mut">${t('recsP')}</p>`;
  box.onclick = e => { const b = e.target.closest('[data-r]'); if (b) openTake(all.find(r => r.id === +b.dataset.r)); };
}
/* a recording with its pitch and loudness, 20 readings a second */
function makeTake(blob, dur, p, d, raga, name) {
  let s = 0, pk = -100; d.forEach(v => { s += Math.pow(10, v / 10); if (v > pk) pk = v; });
  return { id: Date.now(), dur, name, raga, sa: S.sa, avg: d.length ? 10 * Math.log10(s / d.length + 1e-10) : -100, peak: pk, p: Int16Array.from(p, v => v === v ? Math.round(v * 100) : -32768), d: Int8Array.from(d, v => Math.round(v)), blob };
}
const takeName = r => { const x = byId(r.name); return x ? lessonTitle(x) : t('live'); };
let url = ''; const keepUrl = b => { if (url) URL.revokeObjectURL(url); return url = URL.createObjectURL(b); };
function openTake(r) {
  const src = keepUrl(r.blob), ext = /mp4/.test(r.blob.type) ? 'm4a' : /ogg/.test(r.blob.type) ? 'ogg' : 'webm';
  sheet(takeName(r), `<p class="mut">${L(RAGAS[r.raga] ? RAGAS[r.raga].n : RAGAS.maya.n)} · ${t('shruti')} ${saName(r.sa)} · ${mmss(r.dur)}</p><div class="scroll" id="tk"><canvas></canvas><div class="cursor"></div></div><p class="note">${t('pitchLoud')}</p><div class="loud"><div><span>${t('avg')}</span><b>${dbTxt(r.avg)}</b></div><div><span>${t('peak')}</span><b>${dbTxt(r.peak)}</b></div></div><audio controls src="${src}"></audio><div class="acts even"><a class="btn line" href="${src}" download="nadam-${dkey(new Date(r.id))}.${ext}">${t('down')}</a><button class="btn line" type="button" data-a="del">${t('del')}</button></div>`,
    { del: async b => { if (!b.dataset.sure) { b.dataset.sure = 1; setText(b, t('delQ')); return; } await Sound.store.remove(r.id); closeSheet(); if (!$('v-me').hidden) renderMe(); } });
  const box = $('tk'), cv = box.querySelector('canvas'), cur = box.querySelector('.cursor'), au = $('sheet-in').querySelector('audio');
  const w = clamp(Math.max(box.clientWidth, r.dur * 44), 200, 3600), h = 240, dpr = Math.min(2, window.devicePixelRatio || 1), g = cv.getContext('2d'), n = r.p.length || 1, x = i => 44 + i / n * (w - 52);
  cv.style.width = w + 'px'; cv.width = w * dpr; cv.height = h * dpr; g.scale(dpr, dpr);
  let lo = 99, hi = -99; r.p.forEach(v => { if (v > -32768) { lo = Math.min(lo, v / 100); hi = Math.max(hi, v / 100); } }); if (lo > hi) { lo = 0; hi = 12; } lo = Math.max(lo, -14); hi = Math.min(hi, 26);
  const st = { lo: lo - 1, hi: Math.max(hi + 1, lo + 5), h: 176, y(v) { return 14 + (this.hi - v) / (this.hi - this.lo) * (this.h - 28); } }; lines(g, st, RAGAS[r.raga] ? r.raga : 'maya', w);
  g.beginPath(); let pen = 0; r.p.forEach((v, i) => { if (v === -32768) { pen = 0; return; } const y = clamp(st.y(v / 100), 4, 172); pen ? g.lineTo(x(i), y) : g.moveTo(x(i), y); pen = 1; }); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = '#f6dfa6'; g.lineWidth = 2.2; g.stroke();
  g.beginPath(); g.moveTo(x(0), 236); r.d.forEach((v, i) => g.lineTo(x(i), 236 - clamp((v + 60) / 60, 0, 1) * 52)); g.lineTo(x(n), 236); g.closePath(); g.fillStyle = '#7fd6a455'; g.fill(); g.fillStyle = '#aaa3b6'; g.font = FONT; g.textAlign = 'left'; g.fillText('dB', 14, 210);
  const place = () => { const px = 44 + clamp(au.currentTime / r.dur, 0, 1) * (w - 52); cur.style.transform = `translateX(${px}px)`; return px; }; place();
  const follow = () => { if (!au.isConnected || au.paused) return; const px = place(); if (px > box.scrollLeft + box.clientWidth * .8 || px < box.scrollLeft) box.scrollLeft = px - box.clientWidth * .2; requestAnimationFrame(follow); };
  au.onplay = follow; au.onseeked = place; cv.onclick = e => { au.currentTime = clamp((e.offsetX - 44) / (w - 52), 0, 1) * r.dur; place(); };
}

/* ---------- 12. POP-UP SHEETS ---------- */
const dlg = $('sheet'); let onEnd = null;
function sheet(title, html, acts, end) {
  onEnd = null; $('sheet-in').innerHTML = `<div class="sheet-h"><h2 id="sheet-h">${title}</h2><button class="round" type="button" data-a="x" aria-label="${t('close')}">${ic('x')}</button></div>${html}`;
  dlg.onclick = e => { if (e.target === dlg) return closeSheet(); const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'x') closeSheet(); else if (acts && acts[b.dataset.a]) acts[b.dataset.a](b); };
  if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; onEnd = end || null;
}
const closeSheet = () => { if (dlg.open) dlg.close(); };
dlg.addEventListener('close', () => { const f = onEnd; onEnd = null; $('sheet-in').innerHTML = ''; if (f) f(); });

function settings() {
  leave(); const sas = []; for (let m = 43; m <= 62; m++) sas.push(`<option value="${m}"${m === S.sa ? ' selected' : ''}>${saName(m)} · ${Sound.midiHz(m).toFixed(0)} Hz</option>`);
  sheet(t('settings'), `<div class="fld"><span>${t('lang')}</span><div class="seg" role="group"><button type="button" data-a="en" aria-pressed="${!li()}">English</button><button type="button" data-a="te" aria-pressed="${!!li()}" lang="te">తెలుగు</button></div></div>
    <label class="fld"><span>${t('mySa')}</span><select id="set-sa">${sas.join('')}</select></label><button class="btn line" type="button" data-a="range">${t('rangeGo')}</button><label class="fld"><span>${t('gv')}</span>${voiceMenu('set-gv')}</label>
    <div class="chips"><button class="chip" type="button" data-a="open" aria-pressed="${!!S.open}">${t('openAll')}</button><button class="chip" type="button" data-a="reset">${t('reset')}</button></div><p class="note">${t('priv')} ${t('version')} ${VERSION}</p>`,
    { en: () => setLang('en'), te: () => setLang('te'), range: rangeTest, open: b => { S.open = S.open ? 0 : 1; save(); b.setAttribute('aria-pressed', !!S.open); },
      reset: b => { if (!b.dataset.sure) { b.dataset.sure = 1; return setText(b, t('resetQ')); } const k = { lang: S.lang, sa: S.sa }; S = Object.assign(fresh(), k); flush(); closeSheet(); } }, route);
  $('set-sa').onchange = async e => { S.sa = +e.target.value; save(); try { await Sound.start(); await voiceReady(); Sound.hush(); Sound.sing('S', saHz(), Sound.now() + .15, 1.2, .24, true); } catch (x) {} };
  $('set-gv').onchange = e => { S.gv = e.target.value; save(); $('set-sa').onchange({ target: $('set-sa') }); };
}
function setLang(l) { if (S.lang === l) return; S.lang = l; save(); words(); if (dlg.open) settings(); else route(); }

/* Find the lowest and highest comfortable notes, then suggest a Sa.
   You just slide around: every note held for about half a second counts, and
   the lowest (or highest) one so far is kept. */
let ranging = false;
async function rangeTest() {
  leave();
  let step2 = false, low = null, best = null, sum = 0, got = 0, last = performance.now(), buf = [];
  const end = () => { if (ranging) { ranging = false; halt(); Sound.micOff(); awake(false); } if (!$('v-me').hidden) renderMe(); else route(); };
  const nm = m => m === null ? '–' : noteName(Math.round(m));
  const page = () => {
    best = null; buf = []; last = performance.now();
    sheet(t('range'), `<p class="eye">${step2 ? 2 : 1} / 2</p><p>${t(step2 ? 'rHigh' : 'rLow')}</p>
      <div class="two mid"><div class="glass pad"><p class="mut">${t('rNow')}</p><p class="big" id="rg">–</p></div><div class="glass pad"><p class="mut">${t(step2 ? 'rTop' : 'rBot')}</p><p class="big gold" id="rg-b">–</p></div></div>
      <p class="bar" aria-hidden="true"><i id="rg-v"></i></p><p class="note mid" id="rg-s" role="status">${t('rWait')}</p>
      <button class="btn" type="button" data-a="use" disabled>${t('rNext')}</button>`,
      { use: () => { if (best === null) return; if (!step2) { low = best; step2 = true; page(); } else if (best - low < 4) { toast(t('rSmall')); best = null; buf = []; setText($('rg-b'), '–'); $('sheet-in').querySelector('[data-a=use]').disabled = true; } else show(Math.round(low), Math.round(best)); } }, end);
  };
  const show = (a, b) => {
    ranging = false; halt(); Sound.micOff(); awake(false); S.range = [a, b]; S.rlog.push([dkey(), a, b]); S.rlog = S.rlog.slice(-20); save();
    const sa = clamp(Math.round(a + 5 + (b - a - 22) / 2), 43, 62);
    sheet(t('range'), `<p class="mut">${t('rDone')}</p><p class="big">${noteName(a)} – ${noteName(b)}</p><p class="mut">${((b - a) / 12).toFixed(1)} ${t('octaves')}</p><p class="mut">${t('rSa')}</p><p class="big gold">${saName(sa)}</p><div class="acts even"><button class="btn line" type="button" data-a="again">${t('again')}</button><button class="btn" type="button" data-a="ok">${t('apply')}</button></div>`, { again: () => { onEnd = null; rangeTest(); }, ok: () => { S.sa = sa; save(); closeSheet(); } }, end);
  };
  page();                                                // show something at once, then ask for the microphone
  try { await Sound.micOn(); } catch (e) { micError(e); setText($('rg-s') || {}, $('toast').textContent); return; }
  if (!$('rg')) { Sound.micOff(); return; }              // closed while the browser was asking
  ranging = true; awake(true); last = performance.now(); setText($('rg-s'), t('quiet'));
  run(() => {
    const q = poll(.002), n = performance.now(); if (!q || !$('rg')) return;
    if (q.hz) { last = n; buf.push([n, 69 + 12 * Math.log2(q.hz / 440)]); }
    while (buf.length && n - buf[0][0] > 600) buf.shift();
    if (buf.length > 11 && n - buf[0][0] > 420) {        // held long enough: is it one steady note?
      const v = buf.map(b => b[1]).sort((a, b) => a - b), k = v.length >> 3, mid = v[v.length >> 1];
      if (v[v.length - 1 - k] - v[k] < 1.5 && (best === null || (step2 ? mid > best : mid < best))) { best = mid; setText($('rg-b'), nm(best)); $('sheet-in').querySelector('[data-a=use]').disabled = false; }
    }
    if (uiDue()) {
      $('rg-v').style.transform = `scaleX(${clamp((q.db + 65) / 60, 0, 1).toFixed(3)})`; setText($('rg'), q.hz ? nm(buf[buf.length - 1][1]) : '–');
      setText($('rg-s'), n - last < 3500 ? t(best === null ? 'rHold' : 'rMore') : t(q.db < -90 ? 'rDead' : 'rQuiet'));
    }
  });
}

/* ---------- 13. MOVING BETWEEN SCREENS ---------- */
const TABS = ['learn', 'live', 'tuner', 'breathe', 'me'];
function words() {                                       // fill in every word in the chosen language
  document.documentElement.lang = S.lang;
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); }); document.querySelectorAll('[data-ta]').forEach(e => e.setAttribute('aria-label', t(e.dataset.ta))); document.querySelectorAll('[data-sw]').forEach(e => { e.innerHTML = swHTML(e.dataset.sw); });
  const nav = TABS.map(k => `<a href="#${k}">${ic(k)}<span>${t(k)}</span></a>`).join(''); $('links').innerHTML = $('dock').innerHTML = nav;
  $('lang').textContent = li() ? 'EN' : 'తె'; $('lang').setAttribute('aria-label', li() ? 'Switch to English' : 'తెలుగులోకి మార్చండి');
}
/* stop every sound and turn off the microphone before leaving a screen */
function leave() { stopLesson(); if (live.beat) metro(false); live.drone = tun.drone = false; if (live.on) liveOff(); tunerOff(); lungStop(); longStop(); Sound.tanpura(false); Sound.hush(); }
function route() {
  leave(); closeSheet();
  const h = location.hash.slice(1), x = h.startsWith('l-') ? byId(h.slice(2)) : null; if (x && !isOpen(x)) { location.replace('#learn'); toast(t('locked')); return; }
  const v = x ? (x.type === 'room' ? 'live' : 'lesson') : TABS.includes(h) ? h : 'learn', tab = x ? 'learn' : v;
  document.querySelectorAll('.view').forEach(e => { e.hidden = e.id !== 'v-' + v; });
  document.querySelectorAll('.links a,.dock a').forEach(a => { if (a.hash === '#' + tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (x && v === 'lesson') openLesson(x); else les = null;
  if (v === 'learn') renderLearn(); else if (v === 'live') { live.trail.clear(); renderLive(x); } else if (v === 'tuner') renderTuner(); else if (v === 'breathe') renderBreathe(); else if (v === 'me') renderMe();
}
addEventListener('hashchange', () => { route(); scrollTo(0, 0); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (ranging) closeSheet(); if (live.rec) liveSave().then(leave); else leave(); flush(); if (!$('v-live').hidden) syncLive(); if (!$('v-tuner').hidden) syncTuner(); } });
$('open-set').onclick = settings; $('lang').onclick = () => setLang(li() ? 'en' : 'te');

/* ---------- 14. STARTING UP ---------- */
words(); route();
/* keep a copy on the device so the app opens instantly, even offline */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) addEventListener('load', () => {
  /* when a new version arrives, show it straight away (unless you are singing) */
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { if (!document.body.classList.contains('busy')) location.reload(); });
  navigator.serviceWorker.register('sw.js').catch(() => {});
});
})();
