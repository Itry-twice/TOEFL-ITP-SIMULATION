// Generador de ejercicios de práctica NUEVOS (no son las preguntas del examen).
// Cada ejercicio incluye explicaciones extensas: por qué la correcta es correcta
// y por qué cada opción incorrecta está mal.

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

  // Construye un ejercicio a partir de una lista de opciones {text, correct, why}.
  function makeExercise(choices, extra) {
    const shuffled = shuffle(choices);
    const options = shuffled.map((c) => c.text);
    const answer = shuffled.findIndex((c) => c.correct);
    return {
      type: 'mc',
      skill: extra.skill,
      q: extra.q,
      options,
      answer,
      exp: shuffled[answer] ? shuffled[answer].why : '',
      wrongWhy: (idx) => (shuffled[idx] && !shuffled[idx].correct ? shuffled[idx].why : ''),
      passage: extra.passage || null,
      script: extra.script || null,
    };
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
    { t: 'Each of the students', n: 's', note: '"Each of + plural" se trata como singular' },
    { t: 'The number of participants', n: 's', note: '"The number of" se trata como singular' },
    { t: 'Neither of the solutions', n: 's', note: '"Neither of" se trata como singular' },
    { t: 'The quality of the products', n: 's', note: 'el sujeto real es "quality" (singular)' },
    { t: 'The committee', n: 's', note: '"committee" es un sustantivo colectivo singular' },
    { t: 'The information in the report', n: 's', note: '"information" es incontable y singular' },
    { t: 'A number of students', n: 'p', note: '"A number of" se trata como plural' },
    { t: 'Many of the researchers', n: 'p', note: 'el sujeto es plural' },
    { t: 'The results of the study', n: 'p', note: 'el sujeto real es "results" (plural)' },
    { t: 'The committee members', n: 'p', note: '"members" es plural' },
  ];
  const AGREE_PRED = ['ready for the exam', 'available online', 'responsible for the project', 'essential for success', 'important for the team', 'necessary for the task'];

  function g_agreement() {
    const s = pick(AGREE_SUBJECTS);
    const pred = pick(AGREE_PRED);
    const correct = s.n === 's' ? 'is' : 'are';
    const num = s.n === 's' ? 'singular' : 'plural';
    const choices = [
      { text: correct, correct: true, why: `El sujeto es "${s.t}" (${num}). ${s.note}. Por lo tanto, el verbo correcto es "${correct}".` },
      { text: s.n === 's' ? 'are' : 'is', correct: false, why: `"${s.n === 's' ? 'are' : 'is'}" no concuerda en número con el sujeto "${s.t}", que es ${num}.` },
      { text: 'was', correct: false, why: '"was" está en pasado simple, pero la oración se refiere a una situación presente (sin marcador de pasado).' },
      { text: 'were', correct: false, why: '"were" está en pasado y además es plural; aquí se necesita presente ${num}.' },
    ];
    return makeExercise(choices, { skill: 'Concordancia sujeto-verbo', q: `${s.t} ___ ${pred}.` });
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
    const aux = subj.n === 's' ? 'has' : 'have';
    const wrongAux = subj.n === 's' ? `have ${v.pp}` : `has ${v.pp}`;
    if (Math.random() < 0.5) {
      const marker = pick(SINCE);
      const correct = `${aux} ${v.pp}`;
      const choices = [
        { text: correct, correct: true, why: `El marcador "${marker}" indica una acción que empezó en el pasado y continúa, así que se usa presente perfecto: "${aux} + participio" = "${correct}".` },
        { text: v.past, correct: false, why: `"${v.past}" es pasado simple, pero con "${marker}" no se usa pasado simple; se usa presente perfecto.` },
        { text: v.s3, correct: false, why: `"${v.s3}" es presente simple (rutina), que no encaja con "${marker}".` },
        { text: wrongAux, correct: false, why: `"${wrongAux}" usa el auxiliar equivocado (${subj.n === 's' ? 'have' : 'has'}); el sujeto "${subj.t}" pide "${aux}".` },
      ];
      return makeExercise(choices, { skill: 'Tiempos verbales', q: `${subj.t} ___ ${v.comp} ${marker}.` });
    }
    const marker = pick(PAST);
    const correct = v.past;
    const choices = [
      { text: correct, correct: true, why: `El marcador "${marker}" indica un momento terminado en el pasado, así que se usa pasado simple: "${correct}".` },
      { text: `${aux} ${v.pp}`, correct: false, why: `"${aux} ${v.pp}" es presente perfecto, que no se usa con un tiempo terminado como "${marker}".` },
      { text: v.s3, correct: false, why: `"${v.s3}" es presente simple, pero "${marker}" está en el pasado.` },
      { text: v.base, correct: false, why: `"${v.base}" es la forma base sin conjugar; el verbo necesita tiempo pasado aquí.` },
    ];
    return makeExercise(choices, { skill: 'Tiempos verbales', q: `${subj.t} ___ ${v.comp} ${marker}.` });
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
    const choices = [
      { text: a.comp, correct: true, why: `Para comparar DOS cosas se usa el comparativo. El adjetivo "${a.base}" es corto, así que forma el comparativo con "-er": "${a.comp}".` },
      { text: a.sup, correct: false, why: `"${a.sup}" es el superlativo (el grado máximo), pero aquí solo se comparan dos cosas.` },
      { text: a.base, correct: false, why: `"${a.base}" es la forma base; para comparar se necesita el comparativo "${a.comp}".` },
      { text: `more ${a.base}`, correct: false, why: `Los adjetivos cortos como "${a.base}" no usan "more"; forman el comparativo con "-er".` },
    ];
    return makeExercise(choices, { skill: 'Comparativos', q: `${a2} is ___ than ${b2}.` });
  }

  function g_superlative() {
    const a = pick(ADJ);
    const thing = pick(THINGS);
    const group = pick(['of all', 'in the store', 'on the team', 'in the group', 'of the three']);
    const choices = [
      { text: a.sup, correct: true, why: `Para expresar el grado máximo entre varios se usa el superlativo: "the + ${a.sup}".` },
      { text: a.comp, correct: false, why: `"${a.comp}" es comparativo (entre dos), no el grado máximo que pide la oración.` },
      { text: a.base, correct: false, why: `"${a.base}" es la forma base; falta el superlativo "${a.sup}".` },
      { text: `more ${a.base}`, correct: false, why: `Los adjetivos cortos como "${a.base}" forman el superlativo con "-est", no con "most".` },
    ];
    return makeExercise(choices, { skill: 'Superlativos', q: `${thing} is the ___ ${group}.` });
  }

  const PREP = [
    { q: 'The meeting is ___ Monday.', a: 'on', others: ['in', 'at', 'by'], exp: 'Los días de la semana llevan "on".', wrong: { in: '"in" se usa con meses y años, no con días.', at: '"at" se usa con horas y lugares, no con días.', by: '"by" indica límite o "para", no sirve aquí.' } },
    { q: 'I was born ___ 2005.', a: 'in', others: ['on', 'at', 'by'], exp: 'Los años llevan "in".', wrong: { on: '"on" se usa con días y fechas, no con años.', at: '"at" se usa con horas, no con años.', by: '"by" no indica el tiempo en que ocurrió el nacimiento.' } },
    { q: 'The class starts ___ 9 o\'clock.', a: 'at', others: ['in', 'on', 'for'], exp: 'Las horas exactas llevan "at".', wrong: { in: '"in" se usa con meses/años/partes del día, no con horas exactas.', on: '"on" se usa con días, no con horas.', for: '"for" indica duración, no un punto en el tiempo.' } },
    { q: 'She was born ___ July 15th.', a: 'on', others: ['in', 'at', 'for'], exp: 'Las fechas completas (día + mes) llevan "on".', wrong: { in: '"in" se usa con meses sueltos, no con fechas completas.', at: '"at" no se usa con fechas.', for: '"for" indica duración, no fecha.' } },
    { q: 'The store opens ___ the morning.', a: 'in', others: ['on', 'at', 'by'], exp: 'Las partes del día ("the morning/afternoon/evening") llevan "in".', wrong: { on: '"on" se usa con días, no con partes del día.', at: '"at" se usa con horas y "at night" (excepción), no con "the morning".', by: '"by" indica límite, no una parte del día.' } },
    { q: 'The project is due ___ the end of the month.', a: 'at', others: ['in', 'on', 'for'], exp: '"At the end of..." es una expresión fija.', wrong: { in: '"in the end" significa "finalmente", no "al final de algo".', on: '"on" no se usa en esta expresión.', for: '"for" indica duración, no un punto final.' } },
    { q: 'We met ___ the airport.', a: 'at', others: ['in', 'on', 'to'], exp: 'Lugares específicos como "the airport" llevan "at".', wrong: { in: '"in" se usa con espacios cerrados o ciudades/países.', on: '"on" se usa con superficies, no con este lugar.', to: '"to" indica dirección/movimiento, no ubicación.' } },
    { q: 'The book is ___ the table.', a: 'on', others: ['in', 'at', 'by'], exp: 'Sobre una superficie se usa "on".', wrong: { in: '"in" se usa con espacios con volumen/interior.', at: '"at" se usa con puntos/lugares, no con superficies.', by: '"by" significa "junto a", no "sobre".' } },
  ];

  function g_preposition() {
    const p = pick(PREP);
    const choices = [{ text: p.a, correct: true, why: p.exp }];
    p.others.forEach((o) => choices.push({ text: o, correct: false, why: p.wrong[o] || `"${o}" no es la preposición correcta en esta expresión.` }));
    return makeExercise(choices, { skill: 'Preposiciones', q: p.q });
  }

  const WORD_FORMS = [
    { q: 'The ___ of the plan depends on its cost.', opts: ['succeed', 'success', 'successful', 'successfully'], a: 1, exp: 'Aquí se necesita un SUSTANTIVO como sujeto de la oración: "success".', wrong: { succeed: 'es un verbo, no puede ser sujeto.', successful: 'es un adjetivo, no encaja como sujeto.', successfully: 'es un adverbio, no puede ser sujeto.' } },
    { q: 'She explained the problem very ___.', opts: ['clear', 'clearly', 'clarity', 'clearest'], a: 1, exp: 'Se necesita un ADVERBIO para modificar el verbo "explained": "clearly".', wrong: { clear: 'es un adjetivo; no modifica verbos.', clarity: 'es un sustantivo; no modifica verbos.', clearest: 'es un adjetivo superlativo; no modifica verbos.' } },
    { q: 'The results were quite ___.', opts: ['surprise', 'surprised', 'surprising', 'surprisingly'], a: 2, exp: 'Se necesita un ADJETIVO que describa "results": "surprising" (sorprendente).', wrong: { surprise: 'es un sustantivo/verbo; no describe "results".', surprised: 'describe a personas que sienten sorpresa, no a "results".', surprisingly: 'es un adverbio, no un adjetivo.' } },
    { q: 'He handled the situation with great ___.', opts: ['careful', 'care', 'carefully', 'caring'], a: 1, exp: 'Después de "with great" va un SUSTANTIVO: "care".', wrong: { careful: 'es un adjetivo; "with great careful" es incorrecto.', carefully: 'es un adverbio; no va con "great".', caring: 'es un adjetivo/gerundio; no encaja con "great".' } },
    { q: 'They plan to ___ a new product next year.', opts: ['creation', 'create', 'creative', 'creatively'], a: 1, exp: 'Después de "to" va el VERBO en forma base: "create".', wrong: { creation: 'es un sustantivo, no un verbo.', creative: 'es un adjetivo.', creatively: 'es un adverbio.' } },
    { q: 'The ___ of the economy is slow.', opts: ['grow', 'growth', 'growing', 'grown'], a: 1, exp: 'Se necesita un SUSTANTIVO: "growth".', wrong: { grow: 'es un verbo, no puede ser sujeto.', growing: 'es un gerundio/adjetivo.', grown: 'es participio/adjetivo.' } },
    { q: 'It was a very ___ decision.', opts: ['decide', 'decision', 'decisive', 'decisively'], a: 2, exp: 'Se necesita un ADJETIVO que describa "decision": "decisive".', wrong: { decide: 'es un verbo.', decision: 'es un sustantivo; "a decision decision" no tiene sentido.', decisively: 'es un adverbio.' } },
    { q: 'The team performed ___ in the final.', opts: ['impressive', 'impressively', 'impress', 'impression'], a: 1, exp: 'Se necesita un ADVERBIO para modificar "performed": "impressively".', wrong: { impressive: 'es un adjetivo; no modifica verbos.', impress: 'es un verbo.', impression: 'es un sustantivo.' } },
    { q: 'We need more ___ about the topic.', opts: ['inform', 'information', 'informative', 'informed'], a: 1, exp: 'Se necesita un SUSTANTIVO (incontable): "information".', wrong: { inform: 'es un verbo.', informative: 'es un adjetivo.', informed: 'es un adjetivo/participio.' } },
    { q: 'Her ___ to the team is valuable.', opts: ['contribute', 'contribution', 'contributing', 'contributor'], a: 1, exp: '"Her + sustantivo": se necesita "contribution".', wrong: { contribute: 'es un verbo.', contributing: 'es un gerundio.', contributor: 'es una persona, no encaja con "is valuable" aquí.' } },
    { q: 'The solution was surprisingly ___.', opts: ['simple', 'simply', 'simplify', 'simplicity'], a: 0, exp: 'Después de "was" va un ADJETIVO: "simple".', wrong: { simply: 'es un adverbio; "was simply" no cierra la oración igual.', simplify: 'es un verbo.', simplicity: 'es un sustantivo; "was simplicity" no concuerda con "surprisingly".' } },
    { q: 'He speaks English very ___.', opts: ['fluent', 'fluently', 'fluency', 'fluenter'], a: 1, exp: 'Se necesita un ADVERBIO para modificar "speaks": "fluently".', wrong: { fluent: 'es un adjetivo; no modifica verbos.', fluency: 'es un sustantivo.', fluenter: 'no es una palabra correcta en inglés.' } },
  ];

  function g_wordform() {
    const w = pick(WORD_FORMS);
    const choices = w.opts.map((o, i) => ({ text: o, correct: i === w.a, why: i === w.a ? w.exp : w.wrong[o] || 'Esta forma de la palabra no cumple la función gramatical requerida.' }));
    return makeExercise(choices, { skill: 'Forma de la palabra', q: w.q });
  }

  const ERROR_ID = [
    { text: 'The manager, ^along with^ his assistants, ^were^ responsible for ^the mistake^ in the ^report^.', a: 1, exp: 'El sujeto es "the manager" (singular); "along with his assistants" es una frase adicional que NO cambia el sujeto. El verbo debe ser "was".', wrong: ['La frase "along with" es correcta aquí (no cambia el sujeto).', null, 'La expresión "the mistake" es correcta.', 'La preposición "in" es correcta.'] },
    { text: 'She ^is one of^ the few artists who ^has^ won ^the prize^ twice in ^a row^.', a: 1, exp: 'Con "one of the + plural + who", el verbo de la cláusula relativa va en PLURAL porque "who" se refiere a "artists": debe ser "have".', wrong: ['La estructura "is one of" es correcta.', null, '"the prize" es correcto.', '"in a row" es una expresión correcta.'] },
    { text: 'He ^has been working^ here ^since^ he ^has graduated^ from ^the university^.', a: 2, exp: 'Tras "since" + un evento del pasado, se usa PASADO SIMPLE, no presente perfecto: "since he graduated".', wrong: ['"has been working" es correcto (presente perfecto continuo con since).', 'La conjunción "since" es correcta.', null, '"from the university" es correcto.'] },
    { text: 'The teacher asked the students ^to not^ leave ^the room^ until ^they had^ finished ^the test^.', a: 0, exp: 'La negación del infinitivo va ANTES del "to": "not to leave".', wrong: [null, '"the room" es correcto.', '"they had" es correcto (pasado perfecto).', '"the test" es correcto.'] },
    { text: 'Neither of the two plans ^seem^ to ^be^ practical enough ^to solve^ the ^problem^.', a: 0, exp: '"Neither of" es singular, por lo que el verbo debe ser "seems".', wrong: [null, '"be" es correcto tras "to".', '"to solve" es correcto.', '"the problem" es correcto.'] },
    { text: 'There ^was^ a large number of people ^waiting^ in line ^to buy^ tickets for the ^show^.', a: 0, exp: '"A number of people" es PLURAL, así que el verbo debe ser "were".', wrong: [null, '"waiting" es correcto (participio presente).', '"to buy" es correcto.', '"the show" es correcto.'] },
    { text: 'The professor suggested that the student ^revises^ his paper before ^submitting^ it ^for^ the ^final grade^.', a: 0, exp: 'Después de "suggest that", el verbo va en FORMA BASE (subjuntivo): "revise".', wrong: [null, '"submitting" es correcto tras "before".', '"for" es correcto.', '"the final grade" es correcto.'] },
    { text: 'I would rather ^to stay^ home this weekend ^than^ go to the crowded ^shopping^ ^center^.', a: 0, exp: '"Would rather" va seguido de la forma base sin "to": "stay".', wrong: [null, '"than" es correcto tras "would rather".', '"shopping" es correcto como modificador.', '"center" es correcto.'] },
    { text: 'The new software ^is^ not only ^more faster^ but also ^more reliable^ than the ^old one^.', a: 1, exp: '"faster" ya es comparativo; decir "more faster" es un doble comparativo incorrecto.', wrong: ['"is" es correcto.', null, '"more reliable" es correcto (adjetivo largo).', '"the old one" es correcto.'] },
    { text: 'She enjoys ^to read^ novels ^more than^ she enjoys ^watching^ television in her ^free time^.', a: 0, exp: 'Después de "enjoy" se usa GERUNDIO: "reading".', wrong: [null, '"more than" es correcto en la comparación.', '"watching" es correcto (tras "enjoys").', '"free time" es correcto.'] },
  ];

  function g_errorid() {
    const e = pick(ERROR_ID);
    return {
      type: 'errorid', skill: 'Identificar errores', text: e.text, answer: e.a,
      exp: e.exp,
      wrongWhy: (idx) => (idx === e.a ? '' : (e.wrong[idx] || 'La parte subrayada que elegiste está correctamente escrita.')),
    };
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
    const others = shuffle(VOCAB.filter((x) => x.word !== v.word)).slice(0, 3);
    const choices = [
      { text: v.def, correct: true, why: `"${v.word}" significa "${v.def}". En la oración, el contexto lo confirma: "${v.sentence}"` },
    ];
    others.forEach((o) => {
      choices.push({ text: o.def, correct: false, why: `Esta definición ("${o.def}") corresponde a otra palabra, no a "${v.word}".` });
    });
    return makeExercise(choices, { skill: 'Vocabulario en contexto', q: `The word "${v.word}" in the sentence "${v.sentence}" is closest in meaning to:` });
  }

  const PASSAGES = [
    {
      text: 'Honeybees communicate the location of flowers by performing a special dance. The angle and speed of the dance tell other bees exactly where to find food.',
      mainIdea: { correct: 'How honeybees communicate the location of food', wrong: ['Why bees live in large groups', 'The types of flowers bees prefer', 'How to keep bees in a garden'] },
      inference: { correct: 'Bees share information in a sophisticated way', wrong: ['Bees cannot find food alone', 'Bees only eat flowers', 'Bees do not need to eat'] },
    },
    {
      text: 'Unlike most animals, seahorses are one of the few species in which the male gives birth. The female deposits her eggs into a pouch on the male\'s body, where they develop until they hatch.',
      mainIdea: { correct: 'In seahorses, the male carries and gives birth to the young', wrong: ['Seahorses live only in warm water', 'Female seahorses are larger than males', 'Seahorses are a type of fish'] },
      inference: { correct: 'Seahorse reproduction is unusual among animals', wrong: ['All animals reproduce the same way', 'Seahorses do not lay eggs', 'Male seahorses are rare'] },
    },
    {
      text: 'Before the invention of the printing press, books were copied by hand. This made them extremely expensive, and only the wealthy could afford them. The printing press allowed books to be produced quickly and cheaply.',
      mainIdea: { correct: 'The printing press made books affordable and widely available', wrong: ['Books were always cheap to produce', 'Only the wealthy read books today', 'Handwriting was faster than printing'] },
      inference: { correct: 'Before printing, most people had little access to books', wrong: ['The printing press was invented recently', 'Books are no longer produced', 'Wealthy people could not read'] },
    },
    {
      text: 'Cacti survive in deserts because they store water in their thick stems. Their sharp spines also protect them from animals that might try to eat them.',
      mainIdea: { correct: 'How cacti survive in dry environments', wrong: ['Why cacti grow so slowly', 'The animals that live in deserts', 'How to grow cacti at home'] },
      inference: { correct: 'Cacti have special adaptations for the desert', wrong: ['Cacti need a lot of water daily', 'Cacti have no way to store water', 'Deserts have no plants'] },
    },
    {
      text: 'Bamboo is one of the fastest-growing plants in the world. Some species can grow almost a meter in a single day under the right conditions.',
      mainIdea: { correct: 'Bamboo grows extremely fast', wrong: ['Bamboo is a type of tree', 'Bamboo only grows in Asia', 'Bamboo grows very slowly'] },
      inference: { correct: 'Bamboo can reach its full height quickly', wrong: ['Bamboo never stops growing', 'Bamboo grows only at night', 'Bamboo is the oldest plant'] },
    },
    {
      text: 'A lighthouse warns ships of dangerous rocks and coastlines by shining a bright light. In the past, keepers lived in the lighthouse to make sure the light never went out.',
      mainIdea: { correct: 'The purpose of lighthouses', wrong: ['How to build a lighthouse', 'The history of sailing', 'Why ships travel at night'] },
      inference: { correct: 'Lighthouses required constant care in the past', wrong: ['Lighthouses are no longer used', 'Lighthouses run by themselves today', 'Ships never needed lighthouses'] },
    },
  ];

  function g_passage() {
    const p = pick(PASSAGES);
    const isMain = Math.random() < 0.5;
    const q = isMain ? p.mainIdea : p.inference;
    const skill = isMain ? 'Idea principal' : 'Inferencias';
    const question = isMain ? 'What is the main idea of the passage?' : 'What can be inferred from the passage?';
    const correctWhy = isMain
      ? `La idea principal es "${q.correct}" porque todo el pasaje gira en torno a esa idea: "${p.text}"`
      : `Se puede inferir "${q.correct}" porque el texto lo sugiere sin decirlo literalmente: "${p.text}"`;
    const choices = [
      { text: q.correct, correct: true, why: correctWhy },
    ];
    q.wrong.forEach((w) => choices.push({ text: w, correct: false, why: `Esta opción no está respaldada por el texto (el pasaje no afirma "${w}").` }));
    return makeExercise(choices, { skill, q: question, passage: { title: 'Reading', text: p.text } });
  }

  // ==================== LISTENING ====================
  const DIALOGUES = [
    { script: 'Man: Do you want to go to the movies tonight?\nWoman: I\'d love to, but I have to study for tomorrow\'s exam.', q: 'What does the woman mean?', correct: 'She will not go to the movies', wrong: ['She loves exams', 'She already saw the movie', 'She will buy the tickets'], correctWhy: 'La mujer dice "I\'d love to, but I have to study", lo que implica que NO irá al cine.', skill: 'Inferencias' },
    { script: 'Woman: How was the restaurant?\nMan: The food was great, but the service was really slow.', q: 'What did the man like about the restaurant?', correct: 'The food', wrong: ['The service', 'The prices', 'The location'], correctWhy: 'El hombre elogia la comida ("the food was great") y critica el servicio.', skill: 'Detalles' },
    { script: 'Woman: I can\'t find my phone anywhere.\nMan: Did you check under the couch cushions?', q: 'What does the man suggest?', correct: 'Check under the cushions', wrong: ['Buy a new phone', 'Call the phone company', 'Look in the car'], correctWhy: 'El hombre sugiere revisar "under the couch cushions".', skill: 'Detalles' },
    { script: 'Man: The bus is running late again.\nWoman: It always does during rush hour.', q: 'What does the woman imply?', correct: 'She is not surprised', wrong: ['The bus is early', 'She missed the bus', 'The bus broke down'], correctWhy: '"It always does" implica que es algo habitual, así que no le sorprende.', skill: 'Inferencias' },
    { script: 'Woman: I\'m thinking of dropping my art class.\nMan: But you\'re so good at it! Maybe talk to the professor first.', q: 'What does the man suggest the woman do?', correct: 'Talk to the professor', wrong: ['Drop the class', 'Take another class', 'Stop painting'], correctWhy: 'El hombre sugiere "talk to the professor first" antes de tomar una decisión.', skill: 'Detalles' },
    { script: 'Man: This suitcase is too heavy to carry.\nWoman: I\'ll help you lift it into the car.', q: 'What will the woman probably do?', correct: 'Help lift the suitcase', wrong: ['Drive the car away', 'Buy a new suitcase', 'Leave the suitcase'], correctWhy: 'La mujer ofrece "I\'ll help you lift it", así que ayudará a cargar la maleta.', skill: 'Inferencias' },
    { script: 'Woman: Have you finished the report?\nMan: Almost. I just need to add the conclusion.', q: 'What does the man mean?', correct: 'He is almost finished', wrong: ['He has not started', 'He lost the report', 'He needs help'], correctWhy: '"Almost. I just need to add the conclusion" indica que está casi terminado.', skill: 'Inferencias' },
    { script: 'Man: It looks like rain.\nWoman: Let\'s take an umbrella just in case.', q: 'What will they probably do?', correct: 'Take an umbrella', wrong: ['Stay inside all day', 'Wear sunglasses', 'Drive instead of walk'], correctWhy: 'La mujer propone "take an umbrella", y el hombre probablemente acepta.', skill: 'Inferencias' },
    { script: 'Woman: The library closes at five today.\nMan: Then I\'d better return these books now.', q: 'What will the man probably do?', correct: 'Return the books now', wrong: ['Keep the books', 'Wait until tomorrow', 'Borrow more books'], correctWhy: '"I\'d better return these books now" indica que irá a devolverlos ahora.', skill: 'Inferencias' },
    { script: 'Man: Did you register for the workshop?\nWoman: I tried, but it was already full.', q: 'What does the woman mean?', correct: 'She could not register', wrong: ['She registered successfully', 'She does not want to go', 'The workshop was canceled'], correctWhy: '"It was already full" significa que no pudo registrarse.', skill: 'Inferencias' },
  ];

  function g_dialogue() {
    const d = pick(DIALOGUES);
    const choices = [
      { text: d.correct, correct: true, why: d.correctWhy },
    ];
    d.wrong.forEach((w) => choices.push({ text: w, correct: false, why: `Esta opción no corresponde a lo que se dice o se deduce del diálogo (no se menciona "${w}").` }));
    return makeExercise(choices, { skill: d.skill, q: d.q, script: d.script });
  }

  // ==================== Selector ====================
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
