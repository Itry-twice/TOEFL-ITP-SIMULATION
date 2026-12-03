// Función serverless de Vercel: /api/chat
// Lee la API key desde la variable de entorno GROQ_API_KEY (configúrala en Vercel).
const { chatReply } = require('../shared/chat.js');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    res.status(500).json({ error: 'GROQ_API_KEY no configurada en el servidor.' });
    return;
  }

  let body = req.body;
  if (!body || typeof body !== 'object') {
    try { body = JSON.parse(req.body || '{}'); } catch (e) { body = {}; }
  }

  try {
    const result = await chatReply(body.message, key, body.context);
    res.status(200).json(result);
  } catch (e) {
    console.error('Chat error:', e && e.message);
    res.status(502).json({ error: 'Error del modelo: ' + (e && e.message) });
  }
};
