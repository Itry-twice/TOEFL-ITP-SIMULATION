// Chatbot "TOEFL Buddy" — widget flotante para resolver dudas de inglés/TOEFL.
// Habla con el backend /api/chat (la API key de Groq nunca se expone aquí).
// Si la página expone window.__chatContext(), se envía el contexto de pantalla
// (el ejercicio actual) para que el chatbot pueda dar explicaciones específicas.
(function () {
  if (document.getElementById('toefl-chat-root')) return;

  const root = document.createElement('div');
  root.id = 'toefl-chat-root';
  root.innerHTML = `
    <button class="chat-fab" id="chatFab" aria-label="Abrir chat de dudas" title="Chat de dudas (inglés/TOEFL)">💬</button>
    <div class="chat-panel hidden" id="chatPanel" role="dialog" aria-label="Chat de dudas de inglés">
      <div class="chat-head">
        <span>🤖 TOEFL Buddy</span>
        <button class="chat-close" id="chatClose" aria-label="Cerrar chat">✕</button>
      </div>
      <div class="chat-ctx hidden" id="chatCtx"></div>
      <div class="chat-body" id="chatBody">
        <div class="chat-msg bot">¡Hola! 👋 Soy TOEFL Buddy. Pregúntame cualquier duda sobre <b>inglés</b> o el <b>TOEFL ITP</b> (gramática, vocabulario, lectura, listening).</div>
      </div>
      <form class="chat-form" id="chatForm">
        <input type="text" id="chatInput" placeholder="Escribe tu duda de inglés…" autocomplete="off" maxlength="2000" />
        <button type="submit" class="btn" id="chatSend">Enviar</button>
      </form>
    </div>`;
  document.body.appendChild(root);

  const fab = document.getElementById('chatFab');
  const panel = document.getElementById('chatPanel');
  const body = document.getElementById('chatBody');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const close = document.getElementById('chatClose');
  const ctxEl = document.getElementById('chatCtx');

  function getContext() {
    if (typeof window.__chatContext === 'function') {
      try { return window.__chatContext() || ''; } catch (e) { return ''; }
    }
    return '';
  }
  function getContextLabel() {
    if (typeof window.__chatContextLabel === 'function') {
      try { return window.__chatContextLabel() || ''; } catch (e) { return ''; }
    }
    return '';
  }

  function refreshCtx() {
    const label = getContextLabel();
    if (label) {
      ctxEl.textContent = '👁️ Veo: ' + label;
      ctxEl.classList.remove('hidden');
    } else {
      ctxEl.classList.add('hidden');
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // Conversión ligera de Markdown a HTML (negrita, cursiva, listas, código, títulos).
  function mdToHtml(md) {
    let html = '';
    let list = null; // 'ul' | 'ol' | null
    let code = null;
    function closeList() { if (list) { html += '</' + list + '>'; list = null; } }
    function inline(s) {
      s = escapeHtml(s);
      s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
      s = s.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
      s = s.replace(/\*([^*]+)\*/g, '<i>$1</i>');
      return s;
    }
    const lines = String(md).split(/\r?\n/);
    for (const raw of lines) {
      const line = raw;
      if (code !== null) {
        if (line.trim().startsWith('```')) { html += escapeHtml(code.join('\n')) + '</code></pre>'; code = null; }
        else { code.push(line); }
        continue;
      }
      if (line.trim().startsWith('```')) { closeList(); code = []; html += '<pre><code>'; continue; }
      const t = line.trim();
      if (!t) { closeList(); continue; }
      let m = t.match(/^(#{1,6})\s+(.*)$/);
      if (m) {
        closeList();
        const lvl = m[1].length;
        html += `<div class="md-h md-h${lvl}">${inline(m[2])}</div>`;
        continue;
      }
      m = t.match(/^[-*+]\s+(.*)$/);
      if (m) { if (list !== 'ul') { closeList(); html += '<ul>'; list = 'ul'; } html += `<li>${inline(m[1])}</li>`; continue; }
      m = t.match(/^\d+[.)]\s+(.*)$/);
      if (m) { if (list !== 'ol') { closeList(); html += '<ol>'; list = 'ol'; } html += `<li>${inline(m[1])}</li>`; continue; }
      closeList();
      html += `<p>${inline(t)}</p>`;
    }
    closeList();
    if (code !== null) { html += escapeHtml(code.join('\n')) + '</code></pre>'; }
    return html;
  }

  function appendMsg(text, who) {
    const div = document.createElement('div');
    div.className = 'chat-msg ' + who;
    div.innerHTML = who === 'bot' ? mdToHtml(text) : escapeHtml(text).replace(/\n/g, '<br>');
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    return div;
  }

  fab.addEventListener('click', () => {
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) { refreshCtx(); input.focus(); }
  });
  close.addEventListener('click', () => panel.classList.add('hidden'));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    appendMsg(text, 'user');
    const typing = appendMsg('<em>Escribiendo…</em>', 'bot');
    const context = getContext();
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, context }),
      });
      const data = await res.json();
      typing.remove();
      if (data && data.reply) appendMsg(data.reply, 'bot');
      else appendMsg((data && data.error) || 'No se pudo obtener respuesta.', 'bot');
    } catch (err) {
      typing.remove();
      appendMsg('No se pudo conectar con el chat. ¿Está corriendo el servidor?', 'bot');
    }
  });
})();
