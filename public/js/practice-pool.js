// Genera el banco de ejercicios de práctica por sección.
// Combina las preguntas del examen (variedad) con los ejercicios de practice.js (con explicación).

(function () {
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  window.buildPracticePool = function (sectionId) {
    const pool = [];

    // 1) Preguntas del examen (siempre disponibles, gran variedad)
    const flat = window.buildQuestions()[sectionId];
    if (flat) {
      flat.forEach((q) => {
        if (q.kind === 'errorid') {
          pool.push({ type: 'errorid', text: q.text, answer: q.answer, exp: null, source: 'examen' });
        } else {
          pool.push({
            type: 'mc', q: q.q, options: q.options, answer: q.answer, exp: null,
            passage: q.passage || null, script: q.audio || null, source: 'examen',
          });
        }
      });
    }

    // 2) Ejercicios de práctica con explicación
    const bank = window.PRACTICE && window.PRACTICE[sectionId];
    if (bank) {
      bank.skills.forEach((skill) => {
        skill.items.forEach((item) => {
          if (item.options && typeof item.answer === 'number') {
            pool.push({
              type: 'mc', q: item.q, options: item.options, answer: item.answer,
              exp: item.exp, skill: skill.name, source: 'practica',
            });
          }
        });
      });
    }

    return shuffle(pool);
  };
})();
