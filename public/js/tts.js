// Sintetizador de voz (text-to-speech) para la seccion de Listening.
// No requiere archivos de audio: lee los guiones con voces en ingles.
(function () {
  const TTS = {
    supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
    voices: [],
    currentVoice: null,
    speaking: false,
  };

  function loadVoices() {
    if (!TTS.supported) return;
    const list = window.speechSynthesis.getVoices();
    TTS.voices = list;
    // Preferir una voz de ingles (US o UK)
    TTS.currentVoice =
      list.find((v) => /en[-_]US/i.test(v.lang)) ||
      list.find((v) => /en[-_]GB/i.test(v.lang)) ||
      list.find((v) => /^en/i.test(v.lang)) ||
      null;
  }

  if (TTS.supported) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  // Convierte un guion en lineas habladas con pausas.
  function parseScript(text) {
    const parts = [];
    text.split('\n').forEach((line) => {
      const t = line.trim();
      if (!t) return;
      // Si la linea lleva etiqueta de hablante (ej: "Man: ..."), la separamos.
      const m = t.match(/^([A-Z][A-Za-z .-]*):\s*(.*)$/);
      if (m) {
        parts.push({ speaker: m[1], text: m[2] });
      } else {
        parts.push({ speaker: null, text: t });
      }
    });
    return parts;
  }

  function speakChunk(text, opts) {
    return new Promise((resolve) => {
      if (!TTS.supported || !text) return resolve();
      const u = new SpeechSynthesisUtterance(text);
      if (TTS.currentVoice) u.voice = TTS.currentVoice;
      u.lang = (TTS.currentVoice && TTS.currentVoice.lang) || 'en-US';
      u.rate = opts.rate || 0.92;
      u.pitch = opts.pitch || 1;
      u.onend = resolve;
      u.onerror = resolve;
      window.speechSynthesis.speak(u);
    });
  }

  function pause(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // Reproduce un bloque de audio una sola vez (como en el examen real).
  // onLine(lineIndex): callback para resaltar la linea actual.
  async function play(scriptText, opts) {
    opts = opts || {};
    if (!TTS.supported) {
      if (opts.onDone) opts.onDone(false);
      return;
    }
    window.speechSynthesis.cancel();
    TTS.speaking = true;
    if (opts.onStart) opts.onStart();
    const parts = parseScript(scriptText);
    const lines = parts.map((p) => `${p.speaker ? p.speaker + ': ' : ''}${p.text}`);
    for (let i = 0; i < lines.length; i++) {
      if (opts.onLine) opts.onLine(i);
      await speakChunk(lines[i], opts);
      await pause(opts.pauseMs != null ? opts.pauseMs : 400);
    }
    TTS.speaking = false;
    if (opts.onDone) opts.onDone(true);
  }

  function cancel() {
    if (TTS.supported) window.speechSynthesis.cancel();
    TTS.speaking = false;
  }

  window.TTS = {
    supported: TTS.supported,
    play,
    cancel,
    isSpeaking: () => TTS.speaking,
    voiceName: () => (TTS.currentVoice ? TTS.currentVoice.name : null),
  };
})();
