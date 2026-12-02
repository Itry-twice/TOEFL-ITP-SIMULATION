// Construcción de listas planas de preguntas (compartido entre examen y revisión).
(function () {
  function listening() {
    const flat = [];
    LISTENING.partA.forEach((item, i) => {
      flat.push({ kind: 'mc', label: 'Part A', partLabel: 'Conversaciones cortas', block: i, blockStart: true, blockSize: 1, audio: item.audio, q: item.q, options: item.options, answer: item.answer });
    });
    LISTENING.partB.forEach((conv, ci) => {
      conv.questions.forEach((q, qi) => {
        flat.push({ kind: 'mc', label: 'Part B', partLabel: 'Conversaciones largas', block: 100 + ci, blockStart: qi === 0, blockSize: conv.questions.length, audio: conv.audio, q: q.q, options: q.options, answer: q.answer });
      });
    });
    LISTENING.partC.forEach((talk, ti) => {
      talk.questions.forEach((q, qi) => {
        flat.push({ kind: 'mc', label: 'Part C', partLabel: 'Charlas breves', block: 200 + ti, blockStart: qi === 0, blockSize: talk.questions.length, audio: talk.audio, q: q.q, options: q.options, answer: q.answer });
      });
    });
    return flat;
  }

  function structure() {
    const flat = [];
    STRUCTURE.partA.forEach((q) => flat.push({ kind: 'mc', label: 'Part A', partLabel: 'Completar oraciones', q: q.stem, options: q.options, answer: q.answer }));
    STRUCTURE.partB.forEach((q) => flat.push({ kind: 'errorid', label: 'Part B', partLabel: 'Identificar errores', text: q.text, answer: q.answer }));
    return flat;
  }

  function reading() {
    const flat = [];
    READING.forEach((p, pi) => {
      p.questions.forEach((q) => flat.push({ kind: 'mc', label: 'Passage ' + (pi + 1), partLabel: 'Lectura ' + (pi + 1), passage: { title: p.title, text: p.passage }, q: q.q, options: q.options, answer: q.answer }));
    });
    return flat;
  }

  window.buildQuestions = function () {
    return { listening: listening(), structure: structure(), reading: reading() };
  };
})();
