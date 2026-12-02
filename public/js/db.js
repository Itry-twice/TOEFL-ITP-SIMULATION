// Capa de datos: guarda y lista intentos.
// Prioridad: 1) Supabase (nube) -> 2) servidor local (LAN) -> 3) localStorage.
(function () {
  const cfg = window.APP_CONFIG || {};
  const supabaseUrl = (cfg.supabaseUrl || '').trim();
  const supabaseKey = (cfg.supabaseKey || '').trim();
  const configured = !!(supabaseUrl && supabaseKey);

  const LOCAL_KEY = 'toefl_attempts';

  // ---- Supabase (REST / PostgREST) ----
  async function supabaseInsert(attempt) {
    const res = await fetch(`${supabaseUrl}/rest/v1/attempts`, {
      method: 'POST',
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(attempt),
    });
    if (!res.ok) throw new Error('supabase insert ' + res.status);
  }

  async function supabaseList() {
    const res = await fetch(`${supabaseUrl}/rest/v1/attempts?select=*&order=total.desc`, {
      headers: { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` },
    });
    if (!res.ok) throw new Error('supabase list ' + res.status);
    return res.json();
  }

  // ---- Servidor local (server.js) ----
  async function serverSave(attempt) {
    const res = await fetch('/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(attempt),
    });
    if (!res.ok) throw new Error('server save ' + res.status);
  }

  async function serverList() {
    const res = await fetch('/api/results');
    if (!res.ok) throw new Error('server list ' + res.status);
    const d = await res.json();
    return (d.results || []).sort((a, b) => (b.total || 0) - (a.total || 0));
  }

  // ---- localStorage ----
  function localSave(attempt) {
    let arr = [];
    try { arr = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]'); } catch (e) { arr = []; }
    arr.unshift(Object.assign({ id: Date.now().toString(36), date: new Date().toISOString() }, attempt));
    localStorage.setItem(LOCAL_KEY, JSON.stringify(arr));
  }

  function localList() {
    let arr = [];
    try { arr = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]'); } catch (e) { arr = []; }
    return arr.sort((a, b) => (b.total || 0) - (a.total || 0));
  }

  window.DB = {
    configured,
    // Guarda localmente SIEMPRE (para historial inmediato) y en la nube si está configurada.
    async saveAttempt(attempt) {
      localSave(attempt);
      if (configured) {
        try { await supabaseInsert(attempt); } catch (e) { /* silencioso */ }
      } else {
        try { await serverSave(attempt); } catch (e) { /* silencioso */ }
      }
    },
    async listAttempts() {
      if (configured) {
        try { return await supabaseList(); } catch (e) { return localList(); }
      }
      try {
        const s = await serverList();
        if (s.length) return s;
      } catch (e) { /* seguir al local */ }
      return localList();
    },
  };
})();
