/* =====================================================================
   NADAM · lessons.js
   ---------------------------------------------------------------------
   All the MUSIC lives in this file: ragas, talas, lessons and theory.
   There is no program logic here, so a Carnatic teacher can read it and
   correct it without touching the rest of the app.

   HOW TO READ THE NOTATION
     S R G M P D N   the seven swaras in the middle octave (madhya sthayi)
     S'  R'  G'      a mark after the letter = upper octave (tara sthayi)
     N.  D.  P.      a dot after the letter  = lower octave (mandra sthayi)
     ,               hold the swara before it for one more count
     Each line of text is one row on the screen (one round of the tala).

   Text is written in pairs: ['English', 'Telugu'].
   ===================================================================== */
'use strict';

/* ---------- 1. RAGAS ----------
   Each swara is given as its distance from Sa in half steps:
   Ri1=1 Ri2=2 · Ga2=3 Ga3=4 · Ma1=5 Ma2=6 · Pa=7 · Da1=8 Da2=9 · Ni2=10 Ni3=11 */
const RAGAS = {
  maya:    { n: ['Mayamalavagowla', 'మాయామాళవగౌళ'], s: { S: 0, R: 1, G: 4, M: 5, P: 7, D: 8, N: 11 } },
  shankara:{ n: ['Sankarabharanam', 'శంకరాభరణం'],   s: { S: 0, R: 2, G: 4, M: 5, P: 7, D: 9, N: 11 } },
  kalyani: { n: ['Kalyani', 'కళ్యాణి'],              s: { S: 0, R: 2, G: 4, M: 6, P: 7, D: 9, N: 11 } },
  khara:   { n: ['Kharaharapriya', 'ఖరహరప్రియ'],    s: { S: 0, R: 2, G: 3, M: 5, P: 7, D: 9, N: 10 } },
  hari:    { n: ['Harikambhoji', 'హరికాంభోజి'],     s: { S: 0, R: 2, G: 4, M: 5, P: 7, D: 9, N: 10 } },
  thodi:   { n: ['Thodi', 'తోడి'],                    s: { S: 0, R: 1, G: 3, M: 5, P: 7, D: 8, N: 10 } },
  mohanam: { n: ['Mohanam', 'మోహనం'],               s: { S: 0, R: 2, G: 4, P: 7, D: 9 } },
  hamsa:   { n: ['Hamsadhwani', 'హంసధ్వని'],         s: { S: 0, R: 2, G: 4, P: 7, N: 11 } },
  hindolam:{ n: ['Hindolam', 'హిందోళం'],             s: { S: 0, G: 3, M: 5, D: 8, N: 10 } },
  malahari:{ n: ['Malahari', 'మలహరి'],               s: { S: 0, R: 1, G: 4, M: 5, P: 7, D: 8 } }
};

/* ---------- 2. TALAS ----------
   A tala is a row of parts (angas):
   L4 = laghu of 4 counts (a clap, then finger counts)
   O  = drutam (a clap, then a wave)     U = anudrutam (one clap) */
const TALAS = {
  adi:     { n: ['Adi tala', 'ఆది తాళం'],           a: ['L4', 'O', 'O'] },
  dhruva:  { n: ['Dhruva tala', 'ధ్రువ తాళం'],      a: ['L4', 'O', 'L4', 'L4'] },
  matya:   { n: ['Matya tala', 'మఠ్య తాళం'],        a: ['L4', 'O', 'L4'] },
  rupaka:  { n: ['Rupaka tala', 'రూపక తాళం'],       a: ['O', 'L4'] },
  jhampa:  { n: ['Jhampa tala', 'ఝంపె తాళం'],       a: ['L7', 'U', 'O'] },
  triputa: { n: ['Triputa tala', 'త్రిపుట తాళం'],   a: ['L3', 'O', 'O'] },
  ata:     { n: ['Ata tala', 'అట తాళం'],             a: ['L5', 'L5', 'O', 'O'] },
  eka:     { n: ['Eka tala', 'ఏక తాళం'],             a: ['L4'] }
};

/* ---------- 3. PATTERN HELPER ----------
   Alankarams and dhattu varisai repeat one shape, starting one swara
   higher each time, then come down as a mirror image. We write the shape
   once as steps (0 = first swara, 1 = the next one up; null = hold) and
   this helper writes out every row.
   dir: 'up', 'down' or 'both'. top = how many times the shape climbs.  */
function pattern(steps, dir, top) {
  const L = 'SRGMPDN', rows = [];
  const name = i => L[i % 7] + (i > 6 ? "'" : '');
  const row = (start, sign) => steps.map(k => k === null ? ',' : name(start + sign * k)).join(' ');
  if (dir !== 'down') for (let i = 0; i <= top; i++) rows.push(row(i, 1));
  if (dir !== 'up') for (let i = 7; i >= 7 - top; i--) rows.push(row(i, -1));
  return rows;
}

const UP = "S R G M P D N S'", DN = "S' N D P M G R S";
const DHATTU = [0, 3, 2, 3, 1, 2, 0, 1, 0, 3, 2, 1, 0, 1, 2, 3];
/* Dhattu rows have 16 swaras; cut each into two rows of 8 for Adi tala */
const halves = rows => rows.flatMap(r => { const w = r.split(' '); return [w.slice(0, 8).join(' '), w.slice(8).join(' ')]; });

/* ---------- 4. LESSONS ----------
   type: sing   = sung with a score          ear  = listening game
         theory = short reading and a quiz    room = free practice, recorded, no score
   tol  = how close to the swara counts as in tune, in cents
          (100 cents = one half step), so later levels are stricter.    */
const LEVELS = [
{ id: 'beg', n: ['Beginner', 'ప్రారంభ'], d: ['Sarali, janta, melsthayi', 'సరళి, జంట, మేల్‌స్థాయి'], tol: 60, lessons: [
  { id: 'longsa', type: 'sing', n: ['Long Sa', 'దీర్ఘ స'], d: ['Hold your shruti', 'శ్రుతిని నిలపండి'],
    tip: ['Sit upright with relaxed shoulders. Breathe low into your belly, then hold one steady Sa.', 'భుజాలు వదులుగా ఉంచి నిటారుగా కూర్చోండి. పొట్ట నిండా గాలి తీసుకుని, ఒకే స్థిరమైన స పాడండి.'],
    rows: ['S , , , , , , ,', 'S , , , , , , ,'] },
  { id: 'sapasa', type: 'sing', n: ['Sa Pa Sa', 'స ప స'], d: ['The pillars of shruti', 'శ్రుతికి మూలస్తంభాలు'],
    tip: ['Listen for Sa and Pa inside the tanpura sound, and let your voice melt into them.', 'తంబూర నాదంలో స, ప వినండి. మీ గొంతును వాటిలో కలపండి.'],
    rows: ['S , , , P , , ,', "S' , , , P , , ,", 'S , , , , , , ,'] },
  { id: 'th-swara', type: 'theory', n: ['The seven swaras', 'సప్త స్వరాలు'], d: ['Theory and quiz', 'సిద్ధాంతం, క్విజ్'],
    read: [
      ['Carnatic music has seven swaras: Sa, Ri, Ga, Ma, Pa, Da and Ni. Going up is called arohana. Coming down is called avarohana.', 'కర్ణాటక సంగీతంలో ఏడు స్వరాలు: స, రి, గ, మ, ప, ద, ని. పైకి వెళ్లడం ఆరోహణ. కిందికి రావడం అవరోహణ.'],
      ['Sa is not a fixed pitch. You choose a Sa that suits your voice, and that is your shruti. Sa and Pa never change their place, so they are called achala (unmoving) swaras.', 'స ఒకే స్థిరమైన ధ్వని కాదు. మీ గొంతుకు సరిపోయే స ను ఎంచుకుంటారు, అదే మీ శ్రుతి. స, ప స్థానం మారదు, కాబట్టి వాటిని అచల స్వరాలు అంటారు.'],
      ['There are three main octaves, or sthayis: mandra (low), madhya (middle) and tara (high).', 'ముఖ్యమైన స్థాయిలు మూడు: మంద్ర (కింది), మధ్య, తార (పై).']],
    quiz: [
      { q: ['What is going up the scale called?', 'స్వరాలలో పైకి వెళ్లడాన్ని ఏమంటారు?'], o: [['Arohana', 'ఆరోహణ'], ['Avarohana', 'అవరోహణ'], ['Tala', 'తాళం']], a: 0 },
      { q: ['Which swaras never change their place?', 'స్థానం మారని స్వరాలు ఏవి?'], o: [['Ri and Da', 'రి, ద'], ['Ga and Ni', 'గ, ని'], ['Sa and Pa', 'స, ప']], a: 2 },
      { q: ['Which sthayi is the lowest?', 'అన్నింటికంటే కింది స్థాయి ఏది?'], o: [['Tara', 'తార'], ['Mandra', 'మంద్ర'], ['Madhya', 'మధ్య']], a: 1 }] },
  { id: 'sarali1', type: 'sing', n: ['Sarali varisai 1', 'సరళి వరిస 1'], d: ['Up and down', 'ఆరోహణ, అవరోహణ'], rows: [UP, DN],
    tip: ['One swara on each beat. Move cleanly from one to the next.', 'ఒక్కో దెబ్బకు ఒక్కో స్వరం. ఒక స్వరం నుంచి మరోదానికి స్పష్టంగా వెళ్లండి.'] },
  { id: 'sarali2', type: 'sing', n: ['Sarali varisai 2', 'సరళి వరిస 2'], d: ['S R S R', 'స రి స రి'], rows: ['S R S R S R G M', UP, "S' N S' N S' N D P", DN] },
  { id: 'sarali3', type: 'sing', n: ['Sarali varisai 3', 'సరళి వరిస 3'], d: ['S R G S', 'స రి గ స'], rows: ['S R G S R G S R', UP, "S' N D S' N D S' N", DN] },
  { id: 'ear1', type: 'ear', n: ['Ear training 1', 'వినికిడి సాధన 1'], d: ['Sa, Ga, Pa or upper Sa?', 'స, గ, ప లేదా పై స?'], set: ['S', 'G', 'P', "S'"] },
  { id: 'sarali4', type: 'sing', n: ['Sarali varisai 4', 'సరళి వరిస 4'], d: ['S R G M', 'స రి గ మ'], rows: ['S R G M S R G M', UP, "S' N D P S' N D P", DN] },
  { id: 'sarali5', type: 'sing', n: ['Sarali varisai 5', 'సరళి వరిస 5'], d: ['With a held Pa', 'ప పై నిలుపుతూ'], rows: ['S R G M P , S R', UP, "S' N D P M , S' N", DN] },
  { id: 'sarali6', type: 'sing', n: ['Sarali varisai 6', 'సరళి వరిస 6'], d: ['Up to Da', 'ద వరకు'], rows: ['S R G M P D S R', UP, "S' N D P M G S' N", DN] },
  { id: 'th-adi', type: 'theory', n: ['Tala and your hand', 'తాళం, చేతి క్రియలు'], d: ['Theory and quiz', 'సిద్ధాంతం, క్విజ్'],
    read: [
      ['Tala is the cycle of beats that holds a song together. One full round is called an avartanam, and its first beat is samam.', 'పాటను పట్టి ఉంచే కాల చక్రమే తాళం. ఒక పూర్తి చుట్టును ఆవర్తనం అంటారు. దాని మొదటి దెబ్బ సమం.'],
      ['Adi tala has 8 beats: a laghu of 4 (one clap, then count little, ring and middle fingers) and two drutams (a clap and a wave each).', 'ఆది తాళంలో 8 అక్షరాలు: 4 అక్షరాల లఘువు (ఒక దెబ్బ, తర్వాత చిటికెన, ఉంగరపు, మధ్య వేళ్లు), రెండు ద్రుతాలు (ఒక్కోదానికి దెబ్బ, విసురు).'],
      ['Speed is called kalam. In the first kalam you sing one swara per beat, in the second two, and in the third four. The hand keeps the same pace.', 'వేగాన్ని కాలం అంటారు. మొదటి కాలంలో దెబ్బకు ఒక స్వరం, రెండవ కాలంలో రెండు, మూడవ కాలంలో నాలుగు. చేతి వేగం మారదు.']],
    quiz: [
      { q: ['How many beats are in Adi tala?', 'ఆది తాళంలో ఎన్ని అక్షరాలు?'], o: [['6', '6'], ['8', '8'], ['10', '10']], a: 1 },
      { q: ['What is the first beat of a tala called?', 'తాళం మొదటి దెబ్బను ఏమంటారు?'], o: [['Samam', 'సమం'], ['Kalam', 'కాలం'], ['Laghu', 'లఘువు']], a: 0 },
      { q: ['How many swaras per beat in the second kalam?', 'రెండవ కాలంలో దెబ్బకు ఎన్ని స్వరాలు?'], o: [['One', 'ఒకటి'], ['Two', 'రెండు'], ['Four', 'నాలుగు']], a: 1 }] },
  { id: 'sarali7', type: 'sing', n: ['Sarali varisai 7', 'సరళి వరిస 7'], d: ['Up to a held Ni', 'ని పై నిలుపుతూ'], rows: ['S R G M P D N ,', UP, "S' N D P M G R ,", DN] },
  { id: 'sarali8', type: 'sing', n: ['Sarali varisai 8', 'సరళి వరిస 8'], d: ['Turn at Pa', 'ప వద్ద మలుపు'], rows: ['S R G M P M G R', UP, "S' N D P M P D N", DN] },
  { id: 'sarali9', type: 'sing', n: ['Sarali varisai 9', 'సరళి వరిస 9'], d: ['Turn at Pa and Da', 'ప, ద వద్ద మలుపు'], rows: ['S R G M P M D P', UP, "S' N D P M P G M", DN] },
  { id: 'aakaram', type: 'sing', n: ['Aakaram', 'అకారం'], d: ['Sarali 1 on an open "Aa"', 'సరళి 1 "ఆ" తో'], rows: [UP, DN], vowel: 1,
    tip: ['Sing only "Aa". Drop your jaw, keep your tongue flat and your throat open.', '"ఆ" తో మాత్రమే పాడండి. దవడ వదులుగా, నాలుక చదునుగా, గొంతు తెరిచి ఉంచండి.'] },
  { id: 'janta1', type: 'sing', n: ['Janta varisai 1', 'జంట వరిస 1'], d: ['Double swaras', 'జంట స్వరాలు'], rows: ['S S R R G G M M', "P P D D N N S' S'", "S' S' N N D D P P", 'M M G G R R S S'],
    tip: ['Give the second swara of each pair a gentle push from the belly.', 'ప్రతి జంటలో రెండో స్వరాన్ని పొట్ట నుంచి కొద్దిగా నొక్కి పాడండి.'] },
  { id: 'janta2', type: 'sing', n: ['Janta varisai 2', 'జంట వరిస 2'], d: ['Climbing in pairs', 'జంటలుగా ఆరోహణ'], rows: ['S S R R G G M M', 'R R G G M M P P', 'G G M M P P D D', 'M M P P D D N N', "P P D D N N S' S'", "S' S' N N D D P P", 'N N D D P P M M', 'D D P P M M G G', 'P P M M G G R R', 'M M G G R R S S'] },
  { id: 'soft', type: 'sing', n: ['Soft to loud', 'మెల్లగా నుంచి గట్టిగా'], d: ['Control your volume', 'ధ్వని నియంత్రణ'], rows: ['S , , , , , , ,', 'P , , , , , , ,', 'S , , , , , , ,'],
    tip: ['Start each swara softly, grow louder to the middle, then fade. The pitch must not move.', 'ప్రతి స్వరాన్ని మెల్లగా మొదలుపెట్టి, మధ్యలో పెంచి, మళ్లీ తగ్గించండి. శ్రుతి మాత్రం మారకూడదు.'] },
  { id: 'mel1', type: 'sing', n: ['Melsthayi varisai 1', 'మేల్‌స్థాయి వరిస 1'], d: ['Into the upper octave', 'తార స్థాయిలోకి'], rows: [UP, "S' , , , S' , , ,", "D N S' R' S' N D P", DN],
    tip: ['Do not push the high swaras. Keep them light, and stop if your throat feels tight.', 'పై స్వరాలను బలవంతంగా పాడకండి. తేలికగా ఉంచండి. గొంతు బిగుసుకుంటే ఆపేయండి.'] },
  { id: 'mel2', type: 'sing', n: ['Melsthayi varisai 2', 'మేల్‌స్థాయి వరిస 2'], d: ['Up to upper Ga', 'పై గ వరకు'], rows: [UP, "S' , , , S' , , ,", "D N S' R' G' R' S' R'", "S' R' S' N D P M P", "D N S' R' S' N D P", DN] },
  { id: 'mandra1', type: 'sing', n: ['Mandra sthayi varisai', 'మంద్ర స్థాయి వరిస'], d: ['Into the lower octave', 'కింది స్థాయిలోకి'], rows: [DN, 'S , , , S , , ,', 'G R S N. S R G M', UP] },
  { id: 'th-voice', type: 'theory', n: ['Breath, vowels and care', 'శ్వాస, అచ్చులు, సంరక్షణ'], d: ['Theory and quiz', 'సిద్ధాంతం, క్విజ్'],
    read: [
      ['Breathe low: your belly and lower ribs should widen while your shoulders stay still. Let the air out slowly and evenly while you sing.', 'లోతుగా శ్వాస తీసుకోండి: పొట్ట, కింది పక్కటెముకలు విచ్చుకోవాలి, భుజాలు కదలకూడదు. పాడేటప్పుడు గాలిని నెమ్మదిగా, సమానంగా వదలండి.'],
      ['Chest voice is your rich speaking range. Head voice is lighter and higher. The aim is to join them so the change cannot be heard. Practise Aa, Ee and Oo with a loose jaw.', 'ఛాతీ స్వరం మీరు మాట్లాడే గంభీరమైన స్థాయి. శిరో స్వరం తేలికగా, పైన ఉంటుంది. మార్పు వినిపించకుండా రెండింటినీ కలపడమే లక్ష్యం. దవడ వదులుగా ఉంచి ఆ, ఈ, ఊ సాధన చేయండి.'],
      ['Drink water, warm up first and rest often. Singing should never hurt. If your voice stays hoarse for more than two weeks, see a doctor.', 'నీళ్లు తాగండి, ముందు గొంతు సిద్ధం చేసుకోండి, తరచుగా విశ్రాంతి ఇవ్వండి. పాడితే నొప్పి రాకూడదు. రెండు వారాలకు మించి గొంతు బొంగురుగా ఉంటే వైద్యుడిని కలవండి.']],
    quiz: [
      { q: ['What should stay still when you breathe in?', 'గాలి తీసుకునేటప్పుడు ఏది కదలకూడదు?'], o: [['Belly', 'పొట్ట'], ['Lower ribs', 'కింది పక్కటెముకలు'], ['Shoulders', 'భుజాలు']], a: 2 },
      { q: ['What should you do if singing hurts?', 'పాడితే నొప్పి వస్తే ఏం చేయాలి?'], o: [['Sing louder', 'గట్టిగా పాడాలి'], ['Stop and rest', 'ఆపి విశ్రాంతి తీసుకోవాలి'], ['Sing higher', 'పై స్థాయిలో పాడాలి']], a: 1 },
      { q: ['Which voice is lighter and higher?', 'తేలికగా, పైన ఉండే స్వరం ఏది?'], o: [['Head voice', 'శిరో స్వరం'], ['Chest voice', 'ఛాతీ స్వరం']], a: 0 }] }
]},

{ id: 'int', n: ['Intermediate', 'మధ్యమ'], d: ['Dhattu, seven alankarams', 'దాటు, సప్త అలంకారాలు'], tol: 50, lessons: [
  { id: 'dhattu1', type: 'sing', n: ['Dhattu varisai, rising', 'దాటు వరిస, ఆరోహణ'], d: ['Jumping between swaras', 'స్వరాల మధ్య దాట్లు'], rows: halves(pattern(DHATTU, 'up', 4)),
    tip: ['Hear the next swara in your mind before you jump. Do not slide into it.', 'దాటే ముందు తర్వాతి స్వరాన్ని మనసులో వినండి. జారుతూ వెళ్లకండి.'] },
  { id: 'dhattu2', type: 'sing', n: ['Dhattu varisai, falling', 'దాటు వరిస, అవరోహణ'], d: ['Jumping on the way down', 'కిందికి దాట్లు'], rows: halves(pattern(DHATTU, 'down', 4)) },
  { id: 'th-tala', type: 'theory', n: ['The seven talas', 'సప్త తాళాలు'], d: ['Theory and quiz', 'సిద్ధాంతం, క్విజ్'],
    read: [
      ['Talas are built from three parts. Laghu is a clap with finger counts, drutam is a clap and a wave (2 beats), and anudrutam is a single clap (1 beat).', 'తాళాలు మూడు అంగాలతో ఏర్పడతాయి. లఘువు: దెబ్బ, వేళ్ల లెక్క. ద్రుతం: దెబ్బ, విసురు (2 అక్షరాలు). అనుద్రుతం: ఒక దెబ్బ (1 అక్షరం).'],
      ['The seven basic talas are Dhruva, Matya, Rupaka, Jhampa, Triputa, Ata and Eka.', 'ఏడు మూల తాళాలు: ధ్రువ, మఠ్య, రూపక, ఝంపె, త్రిపుట, అట, ఏక.'],
      ['Only the laghu changes its length. Its five kinds (jatis) are tisra 3, chaturasra 4, khanda 5, misra 7 and sankeerna 9. Seven talas with five jatis give 35 talas.', 'లఘువు పొడవు మాత్రమే మారుతుంది. ఐదు జాతులు: తిస్ర 3, చతురస్ర 4, ఖండ 5, మిశ్ర 7, సంకీర్ణ 9. ఏడు తాళాలు, ఐదు జాతులతో 35 తాళాలు వస్తాయి.']],
    quiz: [
      { q: ['How many beats does a drutam have?', 'ద్రుతంలో ఎన్ని అక్షరాలు?'], o: [['1', '1'], ['2', '2'], ['4', '4']], a: 1 },
      { q: ['Which part changes length with the jati?', 'జాతిని బట్టి ఏ అంగం పొడవు మారుతుంది?'], o: [['Laghu', 'లఘువు'], ['Drutam', 'ద్రుతం'], ['Anudrutam', 'అనుద్రుతం']], a: 0 },
      { q: ['How many counts are in a misra laghu?', 'మిశ్ర జాతి లఘువులో ఎన్ని అక్షరాలు?'], o: [['5', '5'], ['7', '7'], ['9', '9']], a: 1 }] },
  { id: 'al1', type: 'sing', tala: 'dhruva', n: ['Alankaram 1', 'అలంకారం 1'], d: ['Dhruva tala, 14 beats', 'ధ్రువ తాళం, 14 అక్షరాలు'], rows: pattern([0, 1, 2, 3, 2, 1, 0, 1, 2, 1, 0, 1, 2, 3], 'both', 4) },
  { id: 'al2', type: 'sing', tala: 'matya', n: ['Alankaram 2', 'అలంకారం 2'], d: ['Matya tala, 10 beats', 'మఠ్య తాళం, 10 అక్షరాలు'], rows: pattern([0, 1, 2, 1, 0, 1, 0, 1, 2, 3], 'both', 4) },
  { id: 'al3', type: 'sing', tala: 'rupaka', n: ['Alankaram 3', 'అలంకారం 3'], d: ['Rupaka tala, 6 beats', 'రూపక తాళం, 6 అక్షరాలు'], rows: pattern([0, 1, 0, 1, 2, 3], 'both', 4) },
  { id: 'ear2', type: 'ear', n: ['Ear training 2', 'వినికిడి సాధన 2'], d: ['All seven swaras', 'ఏడు స్వరాలు'], set: ['S', 'R', 'G', 'M', 'P', 'D', 'N', "S'"] },
  { id: 'al4', type: 'sing', tala: 'jhampa', n: ['Alankaram 4', 'అలంకారం 4'], d: ['Jhampa tala, 10 beats', 'ఝంపె తాళం, 10 అక్షరాలు'], rows: pattern([0, 1, 2, 0, 1, 0, 1, 2, 3, null], 'both', 4) },
  { id: 'al5', type: 'sing', tala: 'triputa', n: ['Alankaram 5', 'అలంకారం 5'], d: ['Triputa tala, 7 beats', 'త్రిపుట తాళం, 7 అక్షరాలు'], rows: pattern([0, 1, 2, 0, 1, 2, 3], 'both', 4) },
  { id: 'al6', type: 'sing', tala: 'ata', n: ['Alankaram 6', 'అలంకారం 6'], d: ['Ata tala, 14 beats', 'అట తాళం, 14 అక్షరాలు'], rows: pattern([0, 1, null, 2, null, 0, null, 1, 2, null, 3, null, 3, null], 'both', 4) },
  { id: 'al7', type: 'sing', tala: 'eka', n: ['Alankaram 7', 'అలంకారం 7'], d: ['Eka tala, 4 beats', 'ఏక తాళం, 4 అక్షరాలు'], rows: pattern([0, 1, 2, 3], 'both', 4) },
  { id: 'th-raga', type: 'theory', n: ['The sixteen swara names', 'షోడశ స్వర స్థానాలు'], d: ['Theory and quiz', 'సిద్ధాంతం, క్విజ్'],
    read: [
      ['An octave has 12 swara positions but 16 swara names, because some positions share two names. For example, Ri2 and Ga1 are the same pitch.', 'ఒక స్థాయిలో 12 స్వర స్థానాలు, 16 స్వర నామాలు ఉన్నాయి. కొన్ని స్థానాలకు రెండు పేర్లు ఉంటాయి. ఉదాహరణకు రి2, గ1 ఒకే ధ్వని.'],
      ['Ri, Ga, Da and Ni have three forms each. Ma has two: shuddha Ma1 and prati Ma2. Sa and Pa have one each.', 'రి, గ, ద, ని లకు మూడేసి రూపాలు. మ కు రెండు: శుద్ధ మ1, ప్రతి మ2. స, ప లకు ఒక్కొక్కటే.'],
      ['Mayamalavagowla uses Ri1, Ga3, Ma1, Da1 and Ni3. Its even shape is why beginners start with it.', 'మాయామాళవగౌళలో రి1, గ3, మ1, ద1, ని3 వస్తాయి. దాని సమానమైన నిర్మాణం వల్లే ప్రారంభకులు దీనితో మొదలుపెడతారు.']],
    quiz: [
      { q: ['How many swara names are there?', 'స్వర నామాలు ఎన్ని?'], o: [['7', '7'], ['12', '12'], ['16', '16']], a: 2 },
      { q: ['Which Ri is in Mayamalavagowla?', 'మాయామాళవగౌళలో ఏ రి వస్తుంది?'], o: [['Ri1', 'రి1'], ['Ri2', 'రి2'], ['Ri3', 'రి3']], a: 0 },
      { q: ['How many forms does Ma have?', 'మ కు ఎన్ని రూపాలు?'], o: [['One', 'ఒకటి'], ['Two', 'రెండు'], ['Three', 'మూడు']], a: 1 }] }
]},

{ id: 'adv', n: ['Advanced', 'ఉన్నత'], d: ['Ragas, geethams, varnams, kritis', 'రాగాలు, గీతాలు, వర్ణాలు, కృతులు'], tol: 42, lessons: [
  { id: 'th-mela', type: 'theory', n: ['Ragas and melakartas', 'రాగాలు, మేళకర్తలు'], d: ['Theory and quiz', 'సిద్ధాంతం, క్విజ్'],
    read: [
      ['A raga is more than a scale. It has its own swaras, its own phrases and its own way of moving between them.', 'రాగం అంటే స్వరాల వరుస మాత్రమే కాదు. దానికి సొంత స్వరాలు, సొంత పదబంధాలు, స్వరాల మధ్య నడిచే సొంత తీరు ఉంటాయి.'],
      ['There are 72 melakarta (parent) ragas, each with all seven swaras. The first 36 use Ma1 and the other 36 use Ma2.', '72 మేళకర్త (జనక) రాగాలు ఉన్నాయి. ప్రతిదానిలో ఏడు స్వరాలు ఉంటాయి. మొదటి 36 లో మ1, మిగతా 36 లో మ2.'],
      ['Ragas born from them are called janya ragas. Mohanam has only five swaras, so it is an audava raga.', 'వాటి నుంచి పుట్టినవి జన్య రాగాలు. మోహనంలో ఐదు స్వరాలే ఉంటాయి, కాబట్టి అది ఔడవ రాగం.']],
    quiz: [
      { q: ['How many melakarta ragas are there?', 'మేళకర్త రాగాలు ఎన్ని?'], o: [['35', '35'], ['72', '72'], ['108', '108']], a: 1 },
      { q: ['Which Ma do the first 36 use?', 'మొదటి 36 లో ఏ మ వస్తుంది?'], o: [['Ma1', 'మ1'], ['Ma2', 'మ2']], a: 0 },
      { q: ['How many swaras does Mohanam have?', 'మోహనంలో ఎన్ని స్వరాలు?'], o: [['Five', 'ఐదు'], ['Six', 'ఆరు'], ['Seven', 'ఏడు']], a: 0 }] },
  { id: 'ra-shankara', type: 'sing', raga: 'shankara', n: ['Sankarabharanam', 'శంకరాభరణం'], d: ['Arohana and avarohana', 'ఆరోహణ, అవరోహణ'], rows: [UP, DN] },
  { id: 'ra-kalyani', type: 'sing', raga: 'kalyani', n: ['Kalyani', 'కళ్యాణి'], d: ['With prati Ma', 'ప్రతి మధ్యమంతో'], rows: [UP, DN] },
  { id: 'ra-mohanam', type: 'sing', raga: 'mohanam', n: ['Mohanam', 'మోహనం'], d: ['Five swaras', 'ఐదు స్వరాలు'], rows: ["S R G P D S' , ,", "S' D P G R S , ,"] },
  { id: 'geetham1', type: 'sing', raga: 'malahari', tala: 'rupaka', n: ['Geetham: Sri Gananatha', 'గీతం: శ్రీ గణనాథ'], d: ['Purandara Dasa, opening swaras', 'పురందర దాస, ప్రారంభ స్వరాలు'],
    rows: ["M P D S' S' R'", "R' S' D P M P", 'R M P D M P', 'D P M G R S'],
    tip: ['These are the swaras of the opening lines. Learn the words and gamakas from your teacher.', 'ఇవి ప్రారంభ పంక్తుల స్వరాలు. సాహిత్యం, గమకాలు మీ గురువు వద్ద నేర్చుకోండి.'] },
  { id: 'ra-hamsa', type: 'sing', raga: 'hamsa', n: ['Hamsadhwani', 'హంసధ్వని'], d: ['No Ma or Da', 'మ, ద లేవు'], rows: ["S R G P N S' , ,", "S' N P G R S , ,"] },
  { id: 'ra-khara', type: 'sing', raga: 'khara', n: ['Kharaharapriya', 'ఖరహరప్రియ'], d: ['Softer Ga and Ni', 'మృదువైన గ, ని'], rows: [UP, DN] },
  { id: 'ra-hindolam', type: 'sing', raga: 'hindolam', n: ['Hindolam', 'హిందోళం'], d: ['No Ri or Pa', 'రి, ప లేవు'], rows: ["S G M D N S' , ,", "S' N D M G S , ,"] },
  { id: 'rm-swarajathi', type: 'room', n: ['Swarajathi practice', 'స్వరజతి సాధన'], d: ['Record with tanpura and tala', 'తంబూర, తాళంతో రికార్డు'],
    steps: [['Choose the raga and tala of the swarajathi your teacher gave you.', 'మీ గురువు నేర్పిన స్వరజతి రాగం, తాళం ఎంచుకోండి.'], ['Sing the swaras of one line until they are steady, then sing its words.', 'ఒక పంక్తి స్వరాలు స్థిరపడేవరకు పాడి, తర్వాత సాహిత్యం పాడండి.'], ['Record it, listen back and note one thing to improve.', 'రికార్డు చేసి, విని, మెరుగుపరచాల్సిన ఒక అంశాన్ని గుర్తించండి.']] },
  { id: 'rm-varnam', type: 'room', n: ['Varnam practice', 'వర్ణం సాధన'], d: ['Two speeds, one breath plan', 'రెండు కాలాలు'],
    steps: [['Sing the pallavi in the first kalam with the tala.', 'పల్లవిని మొదటి కాలంలో తాళంతో పాడండి.'], ['Repeat it in the second kalam. Your hand must keep the same pace.', 'రెండవ కాలంలో మళ్లీ పాడండి. చేతి వేగం మారకూడదు.'], ['Add the muktayi swaras, then the charanam, one line at a time.', 'ముక్తాయి స్వరాలు, తర్వాత చరణం, ఒక్కో పంక్తిగా కలపండి.']] },
  { id: 'rm-kriti', type: 'room', n: ['Kriti and keertana practice', 'కృతి, కీర్తన సాధన'], d: ['Line by line', 'ఒక్కో పంక్తిగా'],
    steps: [['Read the words aloud first and learn what they mean.', 'ముందు సాహిత్యాన్ని బిగ్గరగా చదివి అర్థం తెలుసుకోండి.'], ['Sing the pallavi, then the anupallavi and charanam, one line at a time.', 'పల్లవి, తర్వాత అనుపల్లవి, చరణం, ఒక్కో పంక్తిగా పాడండి.'], ['Record the whole kriti and check that you return to samam every time.', 'మొత్తం కృతిని రికార్డు చేసి, ప్రతిసారీ సమానికి చేరుతున్నారో చూడండి.']] }
]},

{ id: 'pro', n: ['Pro', 'ప్రావీణ్య'], d: ['Alapana, neraval, tanam', 'ఆలాపన, నెరవల్, తానం'], tol: 36, lessons: [
  { id: 'speed3', type: 'sing', kalam: 4, n: ['Third kalam challenge', 'మూడవ కాలం సవాలు'], d: ['Four swaras per beat', 'దెబ్బకు నాలుగు స్వరాలు'], rows: [UP, DN, UP, DN],
    tip: ['Every swara must be clear at speed. Lower the tempo until it is clean.', 'వేగంలోనూ ప్రతి స్వరం స్పష్టంగా ఉండాలి. శుభ్రంగా వచ్చేవరకు వేగం తగ్గించండి.'] },
  { id: 'th-mano', type: 'theory', n: ['Manodharma sangeetham', 'మనోధర్మ సంగీతం'], d: ['Theory and quiz', 'సిద్ధాంతం, క్విజ్'],
    read: [
      ['Manodharma is music you create in the moment, inside the rules of the raga and tala.', 'రాగ, తాళ నియమాలకు లోబడి అప్పటికప్పుడు సృష్టించే సంగీతమే మనోధర్మం.'],
      ['Alapana explores a raga without words or tala. Tanam does so with a pulse, using sounds such as "anantam".', 'ఆలాపన సాహిత్యం, తాళం లేకుండా రాగాన్ని ఆవిష్కరిస్తుంది. తానం "అనంతం" వంటి ధ్వనులతో లయబద్ధంగా సాగుతుంది.'],
      ['Neraval repeats one line of a song with new melody each time. Kalpana swaram improvises with swara names and returns to the song at a chosen point (eduppu).', 'నెరవల్‌లో పాటలోని ఒక పంక్తిని ప్రతిసారీ కొత్త సంగతితో పాడతారు. కల్పన స్వరంలో స్వరాలతో అప్పటికప్పుడు పాడి, ఎత్తుగడ వద్ద పాటలోకి తిరిగి వస్తారు.']],
    quiz: [
      { q: ['Which form has no tala?', 'తాళం లేనిది ఏది?'], o: [['Alapana', 'ఆలాపన'], ['Neraval', 'నెరవల్'], ['Kalpana swaram', 'కల్పన స్వరం']], a: 0 },
      { q: ['In neraval, what stays the same?', 'నెరవల్‌లో ఏది మారదు?'], o: [['The melody', 'సంగతి'], ['The line of words', 'సాహిత్య పంక్తి'], ['Nothing', 'ఏదీ కాదు']], a: 1 },
      { q: ['What is the starting point of the song line called?', 'పాట పంక్తి మొదలయ్యే చోటును ఏమంటారు?'], o: [['Eduppu', 'ఎత్తుగడ'], ['Jati', 'జాతి'], ['Sthayi', 'స్థాయి']], a: 0 }] },
  { id: 'rm-gamaka', type: 'room', raga: 'thodi', n: ['Gamaka practice', 'గమక సాధన'], d: ['See the shape of each oscillation', 'ప్రతి గమకం ఆకారం చూడండి'],
    steps: [['Sing a plain swara first and watch the flat line.', 'ముందు స్వరాన్ని గమకం లేకుండా పాడి, సరళ రేఖను చూడండి.'], ['Now add a slow, even kampita. The waves on the graph should be the same size.', 'ఇప్పుడు నెమ్మదిగా, సమానంగా కంపితం కలపండి. గ్రాఫ్‌లో అలలు ఒకే పరిమాణంలో ఉండాలి.'], ['Compare your recording with your teacher\'s voice. Gamakas are not scored.', 'మీ రికార్డింగ్‌ను గురువు గాత్రంతో పోల్చండి. గమకాలకు స్కోరు ఉండదు.']] },
  { id: 'rm-alapana', type: 'room', raga: 'kalyani', tala: '', n: ['Alapana', 'ఆలాపన'], d: ['Unfold a raga', 'రాగాన్ని ఆవిష్కరించండి'],
    steps: [['Begin near Sa with short phrases that show the raga at once.', 'స దగ్గర చిన్న పదబంధాలతో మొదలుపెట్టి, రాగం వెంటనే తెలిసేలా పాడండి.'], ['Climb slowly. Rest on one swara and build phrases around it.', 'నెమ్మదిగా పైకి వెళ్లండి. ఒక స్వరంపై నిలిచి దాని చుట్టూ పదబంధాలు అల్లండి.'], ['Reach the upper Sa, explore above it, then come home to Sa.', 'పై స చేరి, ఆపై అన్వేషించి, తిరిగి స కు రండి.']] },
  { id: 'rm-tanam', type: 'room', raga: 'kalyani', tala: '', n: ['Tanam', 'తానం'], d: ['Alapana with a pulse', 'లయతో ఆలాపన'],
    steps: [['Keep a steady inner pulse and sing "aa-nan-tam", "nam-ta".', 'లోపల స్థిరమైన లయ ఉంచుకుని "ఆ-నం-తం", "నం-త" పాడండి.'], ['Group the pulse in twos, threes and fours.', 'లయను రెండు, మూడు, నాలుగు లెక్కన విభజించండి.'], ['Move through the three octaves, as in alapana.', 'ఆలాపనలో లాగే మూడు స్థాయిలలో సంచరించండి.']] },
  { id: 'rm-neraval', type: 'room', raga: 'shankara', n: ['Neraval', 'నెరవల్'], d: ['One line, many melodies', 'ఒకే పంక్తి, అనేక సంగతులు'],
    steps: [['Choose one line from a kriti you know well.', 'మీకు బాగా తెలిసిన కృతి నుంచి ఒక పంక్తి ఎంచుకోండి.'], ['Keep each word on its own beat and change only the melody.', 'ప్రతి పదాన్ని దాని దెబ్బపైనే ఉంచి, సంగతిని మాత్రమే మార్చండి.'], ['Double the speed near the end.', 'చివరలో వేగాన్ని రెట్టింపు చేయండి.']] },
  { id: 'rm-kalpana', type: 'room', raga: 'mohanam', n: ['Kalpana swaram', 'కల్పన స్వరం'], d: ['Improvise with swaras', 'స్వరాలతో కల్పన'],
    steps: [['Start with half a round of swaras, then return to the song line.', 'అర ఆవర్తనం స్వరాలతో మొదలుపెట్టి, పాట పంక్తికి తిరిగి రండి.'], ['Grow to one round, then two and four.', 'ఒక ఆవర్తనం, తర్వాత రెండు, నాలుగు వరకు పెంచండి.'], ['Land exactly on the eduppu every time.', 'ప్రతిసారీ సరిగ్గా ఎత్తుగడ వద్దకు చేరండి.']] }
]}
];
