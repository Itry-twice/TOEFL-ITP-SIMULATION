const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { chatReply } = require('./shared/chat');

// Cargar variables de entorno desde .env (solo para uso local)
try {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    fs.readFileSync(envPath, 'utf-8').split(/\r?\n/).forEach((line) => {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    });
  }
} catch (e) { /* ignorar */ }

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const RESULTS_FILE = path.join(DATA_DIR, 'results.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
};

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(RESULTS_FILE)) {
    fs.writeFileSync(RESULTS_FILE, JSON.stringify({ results: [] }, null, 2));
  }
}

function readResults() {
  ensureDataDir();
  try {
    const raw = fs.readFileSync(RESULTS_FILE, 'utf-8');
    const data = JSON.parse(raw);
    if (!Array.isArray(data.results)) data.results = [];
    return data.results;
  } catch (e) {
    return [];
  }
}

function writeResults(results) {
  ensureDataDir();
  fs.writeFileSync(RESULTS_FILE, JSON.stringify({ results }, null, 2));
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > 1e6) req.destroy();
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

function getLanIP() {
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const iface of ifaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) return iface.address;
    }
  }
  return 'localhost';
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = decodeURIComponent(url.pathname);

  // API
  if (pathname === '/api/results' && req.method === 'GET') {
    const results = readResults();
    results.sort((a, b) => (b.total || 0) - (a.total || 0));
    return sendJson(res, 200, { results });
  }

  if (pathname === '/api/results' && req.method === 'POST') {
    try {
      const body = JSON.parse(await readBody(req));
      if (!body.name || typeof body.total !== 'number') {
        return sendJson(res, 400, { error: 'Datos invalidos: se requiere name y total' });
      }
      const results = readResults();
      const entry = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name: String(body.name).slice(0, 40),
        mode: body.mode || 'full',
        total: Math.round(body.total),
        listening: Math.round(body.listening || 0),
        structure: Math.round(body.structure || 0),
        reading: Math.round(body.reading || 0),
        correct: body.correct || 0,
        wrong: body.wrong || 0,
        totalQuestions: body.totalQuestions || 140,
        correct_listening: body.correct_listening || 0,
        wrong_listening: body.wrong_listening || 0,
        correct_structure: body.correct_structure || 0,
        wrong_structure: body.wrong_structure || 0,
        correct_reading: body.correct_reading || 0,
        wrong_reading: body.wrong_reading || 0,
        date: new Date().toISOString(),
      };
      results.push(entry);
      writeResults(results);
      return sendJson(res, 200, { ok: true, id: entry.id });
    } catch (e) {
      return sendJson(res, 400, { error: 'Cuerpo JSON invalido' });
    }
  }

  if (pathname === '/api/chat' && req.method === 'POST') {
    try {
      const body = JSON.parse(await readBody(req));
      const key = process.env.GROQ_API_KEY;
      if (!key) return sendJson(res, 500, { error: 'GROQ_API_KEY no configurada.' });
      const result = await chatReply(body.message, key, body.context);
      return sendJson(res, 200, result);
    } catch (e) {
      console.error('Chat error:', e && e.message);
      return sendJson(res, 502, { error: 'Error del modelo: ' + (e && e.message) });
    }
  }

  // Static files
  let filePath = pathname === '/' ? '/index.html' : pathname;
  filePath = path.normalize(path.join(ROOT, filePath));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 Not Found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  const lan = getLanIP();
  console.log('');
  console.log('  ============================================');
  console.log('   TOEFL ITP Simulator - Servidor iniciado');
  console.log('  ============================================');
  console.log('');
  console.log(`   Local:      http://localhost:${PORT}`);
  console.log(`   Red (LAN):  http://${lan}:${PORT}`);
  console.log('');
  console.log('   Comparte el enlace LAN con tus amigos');
  console.log('   para que todos puedan entrar y comparar.');
  console.log('');
});
