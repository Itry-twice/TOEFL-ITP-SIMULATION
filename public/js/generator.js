// Generador de ejercicios de práctica NUEVOS (no son las preguntas del examen).
// Usa plantillas + bancos de palabras para crear ejercicios aleatorios y variados.

(function () {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Textos cortos explicativos que acompañan a cada tipo de ejercicio.
  const TIPS = {
    'Concordancia sujeto-verbo': 'El verbo concuerda con el sujeto real, no con las palabras que están entre ambos.',
    'Tiempos verbales': 'Fíjate en los marcadores de tiempo (since, last, yesterday) para elegir el tiempo correcto.',
    'Comparativos': 'Para comparar dos cosas usa "-er" o "more + adjetivo".',
    'Superlativos': 'Para el grado máximo usa "the -est" o "the most + adjetivo".',
    'Preposiciones': 'Usa "in" para años/meses, "on" para días/fechas y "at" para horas y lugares específicos.',
    'Forma de la palabra': 'Identifica si la oración necesita sustantivo, adjetivo, adverbio o verbo según su función.',
    'Identificar errores': 'Busca el error de concordancia, tiempo verbal o forma de palabra entre las partes subrayadas.',
    'Vocabulario en contexto': 'Busca pistas en la oración (sinónimos, contrastes o ejemplos) para deducir el significado.',
    'Idea principal': 'La idea principal abarca todo el texto y suele estar al inicio o al final.',
    'Inferencias': 'Una inferencia es una conclusión basada en pistas del texto, no algo dicho literalmente.',
    'Detalles': 'Presta atención a números, fechas, lugares y nombres propios.',
  };

  // ==================== STRUCTURE ====================
  const AGREE_SUBJECTS = [
    { t: 'Each of the students', n: 's', note: '"Each of + plural" es singular' },
    { t: 'The number of participants', n: 's', note: '"The number of" es singular' },
    { t: 'Neither of the solutions', n: 's', note: '"Neither of" es singular' },
    { t: 'The quality of the products', n: 's', note: 'el sujeto real es "quality"' },
    { t: 'The committee', n: 's', note: '"committee" es colectivo en singular' },
    { t: 'The information in the report', n: 's', note: '"information" es incontable → singular' },
    { t: 'A number of students', n: 'p', note: '"A number of" es plural' },
    { t: 'Many of the researchers', n: 'p', note: 'sujeto plural' },
    { t: 'The results of the study', n: 'p', note: 'el sujeto es "results"' },
    { t: 'The committee members', n: 'p', note: 'sujeto plural' },
  ];
  const AGREE_PRED = ['ready for the exam', 'available online', 'responsible for the project', 'essential for success', 'important for the team', 'necessary for the task'];

  function g_agreement() {
    const s = pick(AGREE_SUBJECTS);
    const pred = pick(AGREE_PRED);
    const correct = s.n === 's' ? 'is' : 'are';
    const options = shuffle([s.n === 's' ? 'is' : 'are', s.n === 's' ? 'are' : 'is', 'was', 'were']);
    return { type: 'mc', skill: 'Concordancia sujeto-verbo', q: `${s.t} ___ ${pred}.`, options, answer: options.indexOf(correct), exp: `${s.note}. Respuesta: "${correct}".` };
  }

  const TENSE_SUBJECTS = [{ t: 'She', n: 's' }, { t: 'He', n: 's' }, { t: 'The company', n: 's' }, { t: 'The team', n: 's' }, { t: 'They', n: 'p' }, { t: 'We', n: 'p' }];
  const TENSE_VERBS = [
    { base: 'work', s3: 'works', past: 'worked', pp: 'worked', comp: 'at this company' },
    { base: 'study', s3: 'studies', past: 'studied', pp: 'studied', comp: 'English' },
    { base: 'live', s3: 'lives', past: 'lived', pp: 'lived', comp: 'in this city' },
    { base: 'travel', s3: 'travels', past: 'traveled', pp: 'traveled', comp: 'abroad' },
  ];
  const SINCE = ['since 2020', 'since January', 'since Monday', 'since last year'];
  const PAST = ['last year', 'yesterday', 'last week', 'in 2019'];

  function g_tense() {
    const subj = pick(TENSE_SUBJECTS);
    const v = pick(TENSE_VERBS);
    const isPP = Math.random() < 0.5;
    if (isPP) {
      const marker = pick(SINCE);
      const aux = subj.n === 's' ? 'has' : 'have';
      const correct = `${aux} ${v.pp}`;
      const wrongAux = subj.n === 's' ? `have ${v.pp}` : `has ${v.pp}`;
      const options = shuffle([correct, v.past, v.s3, wrongAux]);
      return { type: 'mc', skill: 'Tiempos verbales', q: `${subj.t} ___ ${v.comp} ${marker}.`, options, answer: options.indexOf(correct), exp: `Con "${marker}" se usa presente perfecto: "${correct}" (${aux} + participio).` };
    }
    const marker = pick(PAST);
    const correct = v.past;
    const aux = subj.n === 's' ? 'has' : 'have';
    const options = shuffle([correct, `${aux} ${v.pp}`, v.s3, v.base]);
    return { type: 'mc', skill: 'Tiempos verbales', q: `${subj.t} ___ ${v.comp} ${marker}.`, options, answer: options.indexOf(correct), exp: `Con "${marker}" se usa pasado simple: "${correct}".` };
  }

  const ADJ = [
    { base: 'fast', comp: 'faster', sup: 'fastest' },
    { base: 'tall', comp: 'taller', sup: 'tallest' },
    { base: 'cheap', comp: 'cheaper', sup: 'cheapest' },
    { base: 'strong', comp: 'stronger', sup: 'strongest' },
    { base: 'slow', comp: 'slower', sup: 'slowest' },
    { base: 'quick', comp: 'quicker', sup: 'quickest' },
    { base: 'long', comp: 'longer', sup: 'longest' },
    { base: 'big', comp: 'bigger', sup: 'biggest' },
    { base: 'small', comp: 'smaller', sup: 'smallest' },
    { base: 'high', comp: 'higher', sup: 'highest' },
  ];
  const THINGS = ['This car', 'A bicycle', 'This book', 'That movie', 'The old model', 'His plan', 'A laptop', 'This bridge'];

  function g_comparative() {
    const a = pick(ADJ);
    let a2 = pick(THINGS), b2 = pick(THINGS);
    if (a2 === b2) b2 = pick(THINGS.filter((x) => x !== a2));
    const correct = a.comp;
    const options = shuffle([a.comp, a.sup, a.base, `more ${a.base}`]);
    return { type: 'mc', skill: 'Comparativos', q: `${a2} is ___ than ${b2}.`, options, answer: options.indexOf(correct), exp: `Para comparar dos cosas se usa el comparativo: "${correct}".` };
  }

  function g_superlative() {
    const a = pick(ADJ);
    const thing = pick(THINGS);
    const group = pick(['of all', 'in the store', 'on the team', 'in the group', 'of the three']);
    const correct = a.sup;
    const options = shuffle([a.sup, a.comp, a.base, `more ${a.base}`]);
    return { type: 'mc', skill: 'Superlativos', q: `${thing} is the ___ ${group}.`, options, answer: options.indexOf(correct), exp: `Para el grado máximo se usa el superlativo: "${correct}".` };
  }

  const PREP = [
    { q: 'The meeting is ___ Monday.', a: 'on', opts: ['on', 'in', 'at', 'by'], exp: 'Los días de la semana usan "on".' },
    { q: 'I was born ___ 2005.', a: 'in', opts: ['in', 'on', 'at', 'by'], exp: 'Los años usan "in".' },
    { q: 'The class starts ___ 9 o\'clock.', a: 'at', opts: ['at', 'in', 'on', 'for'], exp: 'Las horas usan "at".' },
    { q: 'We usually have lunch ___ noon.', a: 'at', opts: ['at', 'in', 'on', 'by'], exp: '"At noon" es una expresión fija.' },
    { q: 'She was born ___ July 15th.', a: 'on', opts: ['on', 'in', 'at', 'for'], exp: 'Fechas completas usan "on".' },
    { q: 'The store opens ___ the morning.', a: 'in', opts: ['in', 'on', 'at', 'by'], exp: 'Partes del día usan "in".' },
    { q: 'They moved here ___ 2018.', a: 'in', opts: ['in', 'on', 'at', 'for'], exp: 'Los años usan "in".' },
    { q: 'See you ___ Friday afternoon.', a: 'on', opts: ['on', 'in', 'at', 'by'], exp: 'Con día + parte del día se usa "on".' },
    { q: 'He arrives ___ the weekend.', a: 'on', opts: ['on', 'in', 'at', 'by'], exp: '"On the weekend" (inglés americano).' },
    { q: 'The project is due ___ the end of the month.', a: 'at', opts: ['at', 'in', 'on', 'for'], exp: '"At the end of..." es una expresión fija.' },
    { q: 'We met ___ the airport.', a: 'at', opts: ['at', 'in', 'on', 'to'], exp: 'Lugares específicos como "the airport" usan "at".' },
    { q: 'The book is ___ the table.', a: 'on', opts: ['on', 'in', 'at', 'by'], exp: 'Sobre una superficie se usa "on".' },
  ];

  function g_preposition() {
    const p = pick(PREP);
    const options = shuffle(p.opts);
    return { type: 'mc', skill: 'Preposiciones', q: p.q, options, answer: options.indexOf(p.a), exp: p.exp };
  }

  const WORD_FORMS = [
    { q: 'The ___ of the plan depends on its cost.', opts: ['succeed', 'success', 'successful', 'successfully'], a: 1, exp: 'Se necesita un sustantivo: "success".' },
    { q: 'She explained the problem very ___.', opts: ['clear', 'clearly', 'clarity', 'clearest'], a: 1, exp: 'Un adverbio modifica al verbo: "clearly".' },
    { q: 'The results were quite ___.', opts: ['surprise', 'surprised', 'surprising', 'surprisingly'], a: 2, exp: 'Un adjetivo describe "results": "surprising".' },
    { q: 'He handled the situation with great ___.', opts: ['careful', 'care', 'carefully', 'caring'], a: 1, exp: 'Después de "with great" va un sustantivo: "care".' },
    { q: 'They plan to ___ a new product next year.', opts: ['creation', 'create', 'creative', 'creatively'], a: 1, exp: 'Después de "to" va el verbo en forma base: "create".' },
    { q: 'The ___ of the economy is slow.', opts: ['grow', 'growth', 'growing', 'grown'], a: 1, exp: 'Se necesita un sustantivo: "growth".' },
    { q: 'It was a very ___ decision.', opts: ['decide', 'decision', 'decisive', 'decisively'], a: 2, exp: 'Un adjetivo describe "decision": "decisive".' },
    { q: 'The team performed ___ in the final.', opts: ['impressive', 'impressively', 'impress', 'impression'], a: 1, exp: 'Un adverbio modifica "performed": "impressively".' },
    { q: 'We need more ___ about the topic.', opts: ['inform', 'information', 'informative', 'informed'], a: 1, exp: 'Se necesita un sustantivo: "information".' },
    { q: 'Her ___ to the team is valuable.', opts: ['contribute', 'contribution', 'contributing', 'contributor'], a: 1, exp: '"Her + sustantivo": "contribution".' },
    { q: 'The solution was surprisingly ___.', opts: ['simple', 'simply', 'simplify', 'simplicity'], a: 0, exp: 'Un adjetivo tras "was": "simple".' },
    { q: 'He speaks English very ___.', opts: ['fluent', 'fluently', 'fluency', 'fluenter'], a: 1, exp: 'Un adverbio modifica "speaks": "fluently".' },
  ];

  function g_wordform() {
    const w = pick(WORD_FORMS);
    const options = shuffle(w.opts);
    return { type: 'mc', skill: 'Forma de la palabra', q: w.q, options, answer: options.indexOf(w.opts[w.a]), exp: w.exp };
  }

  const ERROR_ID = [
    { text: 'The manager, ^along with^ his assistants, ^were^ responsible for ^the mistake^ in the ^report^.', a: 1, exp: 'El sujeto es "the manager" (singular); "along with" no lo cambia → "was".' },
    { text: 'She ^is one of^ the few artists who ^has^ won ^the prize^ twice in ^a row^.', a: 1, exp: 'Con "one of the + plural + who", el verbo va en plural → "have".' },
    { text: 'He ^has been working^ here ^since^ he ^has graduated^ from ^the university^.', a: 2, exp: 'Tras "since" + evento pasado, se usa pasado simple: "graduated".' },
    { text: 'The teacher asked the students ^to not^ leave ^the room^ until ^they had^ finished ^the test^.', a: 0, exp: 'La negación va antes del "to": "not to leave".' },
    { text: 'Neither of the two plans ^seem^ to ^be^ practical enough ^to solve^ the ^problem^.', a: 0, exp: '"Neither of" es singular → "seems".' },
    { text: 'There ^was^ a large number of people ^waiting^ in line ^to buy^ tickets for the ^show^.', a: 0, exp: '"A number of people" es plural → "were".' },
    { text: 'The professor suggested that the student ^revises^ his paper before ^submitting^ it ^for^ the ^final grade^.', a: 0, exp: 'Tras "suggest that", el verbo va en forma base: "revise".' },
    { text: 'I would rather ^to stay^ home this weekend ^than^ go to the crowded ^shopping^ ^center^.', a: 0, exp: '"Would rather" va sin "to": "stay".' },
    { text: 'The new software ^is^ not only ^more faster^ but also ^more reliable^ than the ^old one^.', a: 1, exp: 'Doble comparativo incorrecto; es "faster".' },
    { text: 'She enjoys ^to read^ novels ^more than^ she enjoys ^watching^ television in her ^free time^.', a: 0, exp: '"Enjoy" va seguido de gerundio: "reading".' },
  ];

  function g_errorid() {
    const e = pick(ERROR_ID);
    return { type: 'errorid', skill: 'Identificar errores', text: e.text, answer: e.a, exp: e.exp };
  }

  // ==================== READING ====================
  const VOCAB = [
    { word: 'arduous', def: 'difficult and tiring', sentence: 'The climb up the steep mountain was arduous.' },
    { word: 'postpone', def: 'to delay or put off', sentence: 'They decided to postpone the meeting until next week.' },
    { word: 'coherent', def: 'logical and well-organized', sentence: 'Her argument was coherent and easy to follow.' },
    { word: 'abundant', def: 'existing in large quantities', sentence: 'Rainfall is abundant in the tropical forest.' },
    { word: 'scarce', def: 'not enough; in short supply', sentence: 'Fresh water is scarce in the desert.' },
    { word: 'essential', def: 'extremely important; necessary', sentence: 'Sleep is essential for good health.' },
    { word: 'reluctant', def: 'unwilling or hesitant', sentence: 'He was reluctant to speak in public.' },
    { word: 'sufficient', def: 'enough for a purpose', sentence: 'We have sufficient food for the trip.' },
    { word: 'prominent', def: 'important or well-known', sentence: 'She is a prominent scientist in her field.' },
    { word: 'decline', def: 'to become smaller or weaker', sentence: 'Sales began to decline after the winter.' },
    { word: 'expand', def: 'to become larger or more extensive', sentence: 'The company plans to expand into new markets.' },
    { word: 'adapt', def: 'to change to fit new conditions', sentence: 'Animals adapt to their environment over time.' },
    { word: 'significant', def: 'important or noticeable', sentence: 'There was a significant change in the results.' },
    { word: 'temporary', def: 'lasting for only a short time', sentence: 'The job was only temporary.' },
    { word: 'permanent', def: 'lasting for a long time; not temporary', sentence: 'The damage was permanent.' },
    { word: 'emerge', def: 'to come out or become visible', sentence: 'The sun began to emerge from behind the clouds.' },
  ];

  function g_vocab() {
    const v = pick(VOCAB);
    const others = shuffle(VOCAB.filter((x) => x.word !== v.word)).slice(0, 3).map((x) => x.def);
    const correct = v.def;
    const options = shuffle([correct, ...others]);
    return { type: 'mc', skill: 'Vocabulario en contexto', q: `The word "${v.word}" in the sentence "${v.sentence}" is closest in meaning to:`, options, answer: options.indexOf(correct), exp: `"${v.word}" significa "${correct}".` };
  }

  const PASSAGES = [
    {
      text: 'Honeybees communicate the location of flowers by performing a special dance. The angle and speed of the dance tell other bees exactly where to find food.',
      mainIdea: { opts: ['How honeybees communicate the location of food', 'Why bees live in large groups', 'The types of flowers bees prefer', 'How to keep bees in a garden'], a: 0 },
      inference: { opts: ['Bees share information in a sophisticated way', 'Bees cannot find food alone', 'Bees only eat flowers', 'Bees do not need to eat'], a: 0 },
    },
    {
      text: 'Unlike most animals, seahorses are one of the few species in which the male gives birth. The female deposits her eggs into a pouch on the male\'s body, where they develop until they hatch.',
      mainIdea: { opts: ['In seahorses, the male carries and gives birth to the young', 'Seahorses live only in warm water', 'Female seahorses are larger than males', 'Seahorses are a type of fish'], a: 0 },
      inference: { opts: ['Seahorse reproduction is unusual among animals', 'All animals reproduce the same way', 'Seahorses do not lay eggs', 'Male seahorses are rare'], a: 0 },
    },
    {
      text: 'Before the invention of the printing press, books were copied by hand. This made them extremely expensive, and only the wealthy could afford them. The printing press allowed books to be produced quickly and cheaply.',
      mainIdea: { opts: ['The printing press made books affordable and widely available', 'Books were always cheap to produce', 'Only the wealthy read books today', 'Handwriting was faster than printing'], a: 0 },
      inference: { opts: ['Before printing, most people had little access to books', 'The printing press was invented recently', 'Books are no longer produced', 'Wealthy people could not read'], a: 0 },
    },
    {
      text: 'Cacti survive in deserts because they store water in their thick stems. Their sharp spines also protect them from animals that might try to eat them.',
      mainIdea: { opts: ['How cacti survive in dry environments', 'Why cacti grow so slowly', 'The animals that live in deserts', 'How to grow cacti at home'], a: 0 },
      inference: { opts: ['Cacti have special adaptations for the desert', 'Cacti need a lot of water daily', 'Cacti have no way to store water', 'Deserts have no plants'], a: 0 },
    },
    {
      text: 'Bamboo is one of the fastest-growing plants in the world. Some species can grow almost a meter in a single day under the right conditions.',
      mainIdea: { opts: ['Bamboo grows extremely fast', 'Bamboo is a type of tree', 'Bamboo only grows in Asia', 'Bamboo grows very slowly'], a: 0 },
      inference: { opts: ['Bamboo can reach its full height quickly', 'Bamboo never stops growing', 'Bamboo grows only at night', 'Bamboo is the oldest plant'], a: 0 },
    },
    {
      text: 'A lighthouse warns ships of dangerous rocks and coastlines by shining a bright light. In the past, keepers lived in the lighthouse to make sure the light never went out.',
      mainIdea: { opts: ['The purpose of lighthouses', 'How to build a lighthouse', 'The history of sailing', 'Why ships travel at night'], a: 0 },
      inference: { opts: ['Lighthouses required constant care in the past', 'Lighthouses are no longer used', 'Lighthouses run by themselves today', 'Ships never needed lighthouses'], a: 0 },
    },
  ];

  function g_passage() {
    const p = pick(PASSAGES);
    const isMain = Math.random() < 0.5;
    const q = isMain ? p.mainIdea : p.inference;
    const options = shuffle(q.opts);
    return {
      type: 'mc', skill: isMain ? 'Idea principal' : 'Inferencias',
      q: isMain ? 'What is the main idea of the passage?' : 'What can be inferred from the passage?',
      passage: { title: 'Reading', text: p.text }, options, answer: options.indexOf(q.opts[q.a]),
      exp: `La respuesta correcta resume/implica lo que dice el texto: "${q.opts[q.a]}".`,
    };
  }

  // ==================== LISTENING ====================
  const DIALOGUES = [
    { script: 'Man: Do you want to go to the movies tonight?\nWoman: I\'d love to, but I have to study for tomorrow\'s exam.', q: 'What does the woman mean?', opts: ['She will not go to the movies', 'She loves exams', 'She already saw the movie', 'She will buy the tickets'], a: 0, skill: 'Inferencias' },
    { script: 'Woman: How was the restaurant?\nMan: The food was great, but the service was really slow.', q: 'What did the man like about the restaurant?', opts: ['The food', 'The service', 'The prices', 'The location'], a: 0, skill: 'Detalles' },
    { script: 'Woman: I can\'t find my phone anywhere.\nMan: Did you check under the couch cushions?', q: 'What does the man suggest?', opts: ['Check under the cushions', 'Buy a new phone', 'Call the phone company', 'Look in the car'], a: 0, skill: 'Detalles' },
    { script: 'Man: The bus is running late again.\nWoman: It always does during rush hour.', q: 'What does the woman imply?', opts: ['She is not surprised', 'The bus is early', 'She missed the bus', 'The bus broke down'], a: 0, skill: 'Inferencias' },
    { script: 'Woman: I\'m thinking of dropping my art class.\nMan: But you\'re so good at it! Maybe talk to the professor first.', q: 'What does the man suggest the woman do?', opts: ['Talk to the professor', 'Drop the class', 'Take another class', 'Stop painting'], a: 0, skill: 'Detalles' },
    { script: 'Man: This suitcase is too heavy to carry.\nWoman: I\'ll help you lift it into the car.', q: 'What will the woman probably do?', opts: ['Help lift the suitcase', 'Drive the car away', 'Buy a new suitcase', 'Leave the suitcase'], a: 0, skill: 'Inferencias' },
    { script: 'Woman: Have you finished the report?\nMan: Almost. I just need to add the conclusion.', q: 'What does the man mean?', opts: ['He is almost finished', 'He has not started', 'He lost the report', 'He needs help'], a: 0, skill: 'Inferencias' },
    { script: 'Man: It looks like rain.\nWoman: Let\'s take an umbrella just in case.', q: 'What will they probably do?', opts: ['Take an umbrella', 'Stay inside all day', 'Wear sunglasses', 'Drive instead of walk'], a: 0, skill: 'Inferencias' },
    { script: 'Woman: The library closes at five today.\nMan: Then I\'d better return these books now.', q: 'What will the man probably do?', opts: ['Return the books now', 'Keep the books', 'Wait until tomorrow', 'Borrow more books'], a: 0, skill: 'Inferencias' },
    { script: 'Man: Did you register for the workshop?\nWoman: I tried, but it was already full.', q: 'What does the woman mean?', opts: ['She could not register', 'She registered successfully', 'She does not want to go', 'The workshop was canceled'], a: 0, skill: 'Inferencias' },
  ];

  function g_dialogue() {
    const d = pick(DIALOGUES);
    const options = shuffle(d.opts);
    return { type: 'mc', skill: d.skill, q: d.q, script: d.script, options, answer: options.indexOf(d.opts[d.a]), exp: `Respuesta correcta: "${d.opts[d.a]}".` };
  }

  // ==================== Selector de generador ====================
  const GENERATORS = {
    structure: [g_agreement, g_tense, g_comparative, g_superlative, g_preposition, g_wordform, g_errorid],
    reading: [g_vocab, g_passage],
    listening: [g_dialogue],
  };

  window.generateExercises = function (sectionId, count) {
    const gens = GENERATORS[sectionId] || GENERATORS.structure;
    const out = [];
    for (let i = 0; i < count; i++) {
      const ex = pick(gens)();
      ex.tip = TIPS[ex.skill] || '';
      out.push(ex);
    }
    return out;
  };
})();
