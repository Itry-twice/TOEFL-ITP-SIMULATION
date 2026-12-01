/* Lógica del examen: cronómetro, audio, hoja de respuestas, navegación y calificación. */

(function () {
  // ===== Construcción de listas planas de preguntas por sección =====
  function buildListening() {
    const flat = [];
    LISTENING.partA.forEach((item, i) => {
      flat.push({
        kind: 'mc', label: 'Part A', partLabel: 'Conversaciones cortas',
        block: i, blockStart: true, blockSize: 1,
        audio: item.audio, q: item.q, options: item.options, answer: item.answer,
      });
    });
    LISTENING.partB.forEach((conv, ci) => {
      conv.questions.forEach((q, qi) => {
        flat.push({
          kind: 'mc', label: 'Part B', partLabel: 'Conversaciones largas',
          block: 100 + ci, blockStart: qi === 0, blockSize: conv.questions.length,
          audio: conv.audio, q: q.q, options: q.options, answer: q.answer,
        });
      });
    });
    LISTENING.partC.forEach((talk, ti) => {
      talk.questions.forEach((q, qi) => {
        flat.push({
          kind: 'mc', label: 'Part C', partLabel: 'Charlas breves',
          block: 200 + ti, blockStart: qi === 0, blockSize: talk.questions.length,
          audio: talk.audio, q: q.q, options: q.options, answer: q.answer,
        });
      });
    });
    return flat;
  }

  function buildStructure() {
    const flat = [];
    STRUCTURE.partA.forEach((q) => {
      flat.push({ kind: 'mc', label: 'Part A', partLabel: 'Completar oraciones', q: q.stem, options: q.options, answer: q.answer });
    });
    STRUCTURE.partB.forEach((q) => {
      flat.push({ kind: 'errorid', label: 'Part B', partLabel: 'Identificar errores', text: q.text, answer: q.answer });
    });
    return flat;
  }

  function buildReading() {
    const flat = [];
    READING.forEach((p, pi) => {
      p.questions.forEach((q) => {
        flat.push({
          kind: 'mc', label: 'Passage ' + (pi + 1), partLabel: 'Lectura ' + (pi + 1),
          passage: { title: p.title, text: p.passage },
          q: q.q, options: q.options, answer: q.answer,
        });
      });
    });
    return flat;
  }

  const SECTION_BUILDERS = { listening: buildListening, structure: buildStructure, reading: buildReading };

  // ===== Conversión raw → escala 31-68 (aproximación oficial) =====
  function rawToScaled(raw, max) {
    if (raw <= 0) return 31;
    const scaled = 31 + (raw / max) * 37;
    return Math.max(31, Math.min(68, Math.round(scaled)));
  }

  // ===== Estado global =====
  const state = {
    name: localStorage.getItem('toefl_name') || 'Anónimo',
    mode: localStorage.getItem('toefl_mode') || 'full',
    sectionsToTake: [],
    currentSection: 0,
    questions: [],
    answers: {},
    audioPlayed: {},
    timerInterval: null,
    timeLeft: 0,
    sectionScores: {},
  };

  const sections = EXAM_DATA.sections;
  const sectionOrder = ['listening', 'structure', 'reading'];

  if (state.mode === 'full') {
    state.sectionsToTake = [0, 1, 2];
  } else {
    const idx = sectionOrder.indexOf(state.mode);
    state.sectionsToTake = idx >= 0 ? [idx] : [0, 1, 2];
  }

  // ===== Utilidades DOM =====
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  // ===== Hoja de respuestas =====
  function renderSheet() {
    const grid = $('#sheetGrid');
    const total = state.questions.length;
    grid.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const cell = document.createElement('div');
      cell.className = 'sheet-cell';
      const num = document.createElement('div');
      num.className = 'sheet-num';
      num.textContent = i + 1;
      const bubble = document.createElement('div');
      bubble.className = 'bubble' + (state.answers[i] != null ? ' filled' : '') + (i === state.qIndex ? ' active' : '');
      bubble.dataset.index = i;
      bubble.addEventListener('click', () => goTo(i));
      cell.appendChild(num);
      cell.appendChild(bubble);
      grid.appendChild(cell);
    }
    $('#sheetProgress').textContent = `${Object.keys(state.answers).length} / ${total} respondidas`;
    $('#sectionNum').textContent = state.currentSection + 1;
    $('#sectionTotal').textContent = total;
  }

  // ===== Render de la pregunta actual =====
  function renderQuestion() {
    const q = state.questions[state.qIndex];
    const panel = $('#questionPanel');
    const idx = state.qIndex;
    const isListening = sections[state.sectionsToTake[state.currentSection]].id === 'listening';

    let html = '';
    html += `<div class="q-head">`;
    html += `<span class="q-num">Pregunta ${idx + 1} de ${state.questions.length}</span>`;
    html += `<span class="q-tag">${q.label} — ${q.partLabel}</span>`;
    html += `</div>`;

    if (isListening && q.blockStart) {
      const played = state.audioPlayed[q.block];
      html += `<div class="audio-box">`;
      html += `<div class="speaker-line">🎧 <b>Audio de la sección de Listening</b></div>`;
      html += `<button class="btn" id="playAudioBtn" ${played ? 'disabled' : ''}>${played ? '✔ Audio reproducido' : '▶ Reproducir audio (solo 1 vez)'}</button>`;
      html += `<div class="audio-status" id="audioStatus"></div>`;
      html += `</div>`;
    }

    if (q.passage) {
      html += `<div class="passage"><h4>${escapeHtml(q.passage.title)}</h4>`;
      html += q.passage.text.split('\n\n').map((p) => `<p>${escapeHtml(p)}</p>`).join('');
      html += `</div>`;
    }

    if (q.kind === 'errorid') {
      html += `<div class="prompt">Selecciona la parte subrayada (A, B, C o D) que contiene el error.</div>`;
      html += renderErrorSentence(q.text);
    } else {
      html += `<div class="prompt">${escapeHtml(q.q)}</div>`;
      if (q.options) {
        html += `<div class="options">`;
        const letters = ['A', 'B', 'C', 'D'];
        q.options.forEach((opt, oi) => {
          const sel = state.answers[idx] === oi ? ' selected' : '';
          html += `<div class="option${sel}" data-opt="${oi}"><span class="letter">${letters[oi]}.</span><span>${escapeHtml(opt)}</span></div>`;
        });
        html += `</div>`;
      }
    }

    if (isListening) {
      html += `<div class="mt"><button class="btn outline" id="hearQuestionBtn">🔊 Escuchar la pregunta</button></div>`;
    }

    panel.innerHTML = html;

    if (q.options) {
      $$('#questionPanel .option').forEach((el) => {
        el.addEventListener('click', () => selectAnswer(idx, parseInt(el.dataset.opt, 10)));
      });
    }
    if (isListening && q.blockStart) {
      const btn = $('#playAudioBtn');
      if (btn && !btn.disabled) btn.addEventListener('click', () => playBlockAudio(q));
    }
    if (isListening) {
      const hbtn = $('#hearQuestionBtn');
      if (hbtn) hbtn.addEventListener('click', () => speakQuestion(q));
    }

    updateNav();
    renderSheet();
  }

  function renderErrorSentence(text) {
    const letters = ['A', 'B', 'C', 'D'];
    const parts = text.split('^');
    let html = '<div class="sentence-box" style="line-height:2;font-size:1.05rem;">';
    let letterIdx = 0;
    parts.forEach((part, i) => {
      if (part === '') return;
      if (i % 2 === 1) {
        html += `<span class="underlined" data-opt="${letterIdx}" style="text-decoration:underline;cursor:pointer;font-weight:600;">${escapeHtml(part)}</span>`;
        letterIdx++;
      } else {
        html += escapeHtml(part);
      }
    });
    html += '</div>';
    html += '<div class="options mt">';
    for (let i = 0; i < 4; i++) {
      const sel = state.answers[state.qIndex] === i ? ' selected' : '';
      html += `<div class="option${sel}" data-opt="${i}"><span class="letter">${letters[i]}.</span><span>Opción ${letters[i]}</span></div>`;
    }
    html += '</div>';
    setTimeout(() => {
      $$('#questionPanel .underlined').forEach((el) => {
        el.addEventListener('click', () => selectAnswer(state.qIndex, parseInt(el.dataset.opt, 10)));
      });
      $$('#questionPanel .option').forEach((el) => {
        el.addEventListener('click', () => selectAnswer(state.qIndex, parseInt(el.dataset.opt, 10)));
      });
    }, 0);
    return html;
  }

  function selectAnswer(qIndex, optIndex) {
    state.answers[qIndex] = optIndex;
    renderQuestion();
  }

  function goTo(i) {
    if (i < 0 || i >= state.questions.length) return;
    state.qIndex = i;
    renderQuestion();
    $('#questionPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ===== Audio =====
  function playBlockAudio(q) {
    state.audioPlayed[q.block] = true;
    renderQuestion();
    const status = $('#audioStatus');
    if (!TTS.supported) {
      if (status) status.textContent = 'Navegador sin síntesis de voz. Responde usando el contexto (el guion se oculta para mantener el realismo).';
      return;
    }
    if (status) status.textContent = 'Reproduciendo audio…';
    TTS.play(q.audio, {
      rate: 0.92,
      pauseMs: 450,
      onDone: () => {
        if (status) status.textContent = 'Audio reproducido (una sola vez).';
        speakQuestion(q);
      },
    });
  }

  function speakQuestion(q) {
    if (!TTS.supported) return;
    const text = (q.kind === 'errorid') ? 'Choose the underlined part that contains the error.' : q.q;
    TTS.play(text, { rate: 0.95, pauseMs: 250, onDone: () => {} });
  }

  // ===== Navegación =====
  function updateNav() {
    const prevBtn = $('#prevBtn');
    const nextBtn = $('#nextBtn');
    if (prevBtn) prevBtn.disabled = state.qIndex === 0;
    if (nextBtn) {
      if (state.qIndex === state.questions.length - 1) {
        nextBtn.textContent = 'Terminar sección';
        nextBtn.className = 'btn green';
      } else {
        nextBtn.textContent = 'Siguiente →';
        nextBtn.className = 'btn';
      }
    }
  }

  function next() {
    if (state.qIndex < state.questions.length - 1) goTo(state.qIndex + 1);
    else finishSection();
  }

  function prev() {
    if (state.qIndex > 0) goTo(state.qIndex - 1);
  }

  // ===== Temporizador =====
  function startTimer() {
    const sec = sections[state.sectionsToTake[state.currentSection]];
    state.timeLeft = sec.time;
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
      state.timeLeft--;
      updateTimerDisplay();
      if (state.timeLeft <= 0) {
        clearInterval(state.timerInterval);
        autoSubmitSection();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const el = $('#timer');
    if (!el) return;
    el.textContent = fmtTime(Math.max(0, state.timeLeft));
    el.className = 'timer' + (state.timeLeft <= 60 ? ' danger' : state.timeLeft <= 300 ? ' warn' : '');
  }

  // ===== Flujo de secciones =====
  function loadSection() {
    const sec = sections[state.sectionsToTake[state.currentSection]];
    state.questions = SECTION_BUILDERS[sec.id]();
    state.answers = {};
    state.audioPlayed = {};
    state.qIndex = 0;

    $('#sectionName').textContent = `${state.currentSection + 1}/${state.sectionsToTake.length} · ${sec.name}`;
    $('#sectionEs').textContent = sec.es;
    $('#sectionInfo').textContent = `${sec.totalQuestions} preguntas · ${Math.round(sec.time / 60)} minutos`;

    $('#sectionIntro').classList.remove('hidden');
    $('#examArea').classList.add('hidden');
    $('#sectionIntroText').innerHTML = buildSectionIntro(sec);

    updateTimerDisplay();
    renderSheet();
  }

  function buildSectionIntro(sec) {
    if (sec.id === 'listening') {
      return `<p>En esta sección escucharás conversaciones y charlas <b>una sola vez</b>. Después de cada audio, responde la pregunta correspondiente.</p>
      <p><b>Parte A:</b> 30 conversaciones cortas (1 pregunta cada una).</p>
      <p><b>Parte B:</b> 2 conversaciones largas (4 preguntas cada una).</p>
      <p><b>Parte C:</b> 3 charlas breves (4 preguntas cada una).</p>
      <p class="muted">Consejo: usa audífonos y no pauses el audio para simular el examen real.</p>`;
    } else if (sec.id === 'structure') {
      return `<p>Evalúa tu conocimiento de la gramática inglesa.</p>
      <p><b>Parte A:</b> 15 oraciones para completar con la opción correcta.</p>
      <p><b>Parte B:</b> 25 oraciones con 4 partes subrayadas; elige la parte con error.</p>`;
    }
    return `<p>Lee 5 textos académicos y responde 10 preguntas por texto.</p>
      <p>Las preguntas evalúan idea principal, detalles, inferencias y vocabulario en contexto.</p>`;
  }

  function beginSection() {
    $('#sectionIntro').classList.add('hidden');
    $('#examArea').classList.remove('hidden');
    renderQuestion();
    startTimer();
  }

  function autoSubmitSection() {
    alert('¡Se acabó el tiempo de esta sección!');
    advanceSection();
  }

  function finishSection() {
    clearInterval(state.timerInterval);
    const unanswered = state.questions.length - Object.keys(state.answers).length;
    const msg = unanswered > 0
      ? `Aún tienes ${unanswered} pregunta(s) sin responder. ¿Terminar esta sección?`
      : '¿Terminar esta sección?';
    if (!confirm(msg)) return;
    advanceSection();
  }

  function computeRaw(questions, answers) {
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] != null && answers[i] === q.answer) correct++;
    });
    return correct;
  }

  function advanceSection() {
    clearInterval(state.timerInterval);
    const sec = sections[state.sectionsToTake[state.currentSection]];
    state.sectionScores[sec.id] = {
      raw: computeRaw(state.questions, state.answers),
      total: state.questions.length,
    };

    if (state.currentSection < state.sectionsToTake.length - 1) {
      state.currentSection++;
      loadSection();
    } else {
      finishExam();
    }
  }

  function finishExam() {
    clearInterval(state.timerInterval);

    const result = {
      name: state.name,
      mode: state.mode,
      listening: null, structure: null, reading: null, total: 0,
      raw: {}, totals: {}, correct: 0, totalQuestions: 0,
    };

    ['listening', 'structure', 'reading'].forEach((id) => {
      if (state.sectionScores[id]) {
        const raw = state.sectionScores[id].raw;
        const total = state.sectionScores[id].total;
        result[id] = rawToScaled(raw, total);
        result.raw[id] = raw;
        result.totals[id] = total;
        result.correct += raw;
        result.totalQuestions += total;
      }
    });

    const takenIds = ['listening', 'structure', 'reading'].filter((id) => result[id] != null);
    result.total = takenIds.reduce((sum, id) => sum + result[id], 0);

    localStorage.setItem('toefl_result', JSON.stringify(result));

    fetch('/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: result.name,
        mode: result.mode,
        total: result.total,
        listening: result.listening || 0,
        structure: result.structure || 0,
        reading: result.reading || 0,
        correct: result.correct,
        totalQuestions: result.totalQuestions,
      }),
    })
      .catch(() => {})
      .finally(() => { window.location.href = '/results.html'; });
  }

  // ===== Inicialización =====
  window.addEventListener('DOMContentLoaded', () => {
    $('#userName').textContent = state.name;
    $('#beginSectionBtn').addEventListener('click', beginSection);
    $('#nextBtn').addEventListener('click', next);
    $('#prevBtn').addEventListener('click', prev);
    $('#quitBtn').addEventListener('click', () => {
      if (confirm('¿Abandonar el examen? Perderás tu progreso.')) window.location.href = '/';
    });
    loadSection();
  });
})();
