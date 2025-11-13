require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const fs = require('fs');

const { initDb } = require('./utils/database');
const { generateResponse } = require('./utils/ollama');
const { applyPersonality } = require('./utils/personality');
const { detectEmotion } = require('./utils/emotion');
const { synthesize } = require('./utils/piper');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8800;
const DB_FILE = path.join(__dirname, 'voicebot.db');

let db;
(async () => {
  db = await initDb(DB_FILE);
})();

app.get('/', (req, res) => {
  res.json({ ok: true, service: 'ultra-human-voicebot-backend' });
});

// Simple healthcheck
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Twilio-like webhook: accept text input, generate response with personality and emotion
app.post('/process', async (req, res) => {
  try {
    const { session_id, text } = req.body || {};
    if (!text) return res.status(400).json({ error: 'text required' });

    const emotion = detectEmotion(text);

    // Save incoming message
    await db.run(`INSERT INTO conversations (session_id, role, message) VALUES (?, ?, ?)`, [session_id || null, 'user', text]);

    // Generate LLM response (or mock)
    const prompt = `User (${emotion}): ${text}\nRespond in Dutch, brief and helpful.`;
    const llmResp = await generateResponse(prompt);

    // Apply personality modifiers
    const final = applyPersonality(llmResp);

    // Save bot message
    await db.run(`INSERT INTO conversations (session_id, role, message) VALUES (?, ?, ?)`, [session_id || null, 'bot', final]);

    // Simulate response delay
    const delay = 500 + Math.floor(Math.random() * 1500);
    setTimeout(() => {
      res.json({ text: final, emotion, delay });
    }, delay);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal' });
  }
});

// Twilio-compatible voice webhook — returns simple TwiML for the call
app.post('/voice', express.urlencoded({ extended: false }), async (req, res) => {
  try {
    const from = req.body.From || 'unknown';
    const callSid = req.body.CallSid || '';
    const greeting = `Hallo, dit is Michael van de klantenservice. ${applyPersonality('Hoe kan ik je helpen vandaag?')}`;
    const twiml = `<?xml version="1.0" encoding="UTF-8"?><Response><Say language="nl-NL">${greeting}</Say></Response>`;
    res.type('text/xml').send(twiml);
  } catch (err) {
    console.error('voice webhook error', err);
    res.status(500).send('<Response><Say>Er is een fout opgetreden</Say></Response>');
  }
});

// Synthesize endpoint (produces audio file path) — uses Piper wrapper (may be mock)
app.post('/tts', async (req, res) => {
  try {
    const { text, filename } = req.body || {};
    if (!text) return res.status(400).json({ error: 'text required' });
    const outDir = path.join(__dirname, 'audio');
    require('fs').mkdirSync(outDir, { recursive: true });
    const outPath = path.join(outDir, filename || `tts_${Date.now()}.wav`);
    const fp = await synthesize(text, outPath);
    res.json({ file: fp });
  } catch (err) {
    console.error('tts error', err);
    res.status(500).json({ error: 'tts failed' });
  }
});

// Periodic audio cleanup: delete files older than 7 days
setInterval(() => {
  try {
    const audioDir = path.join(__dirname, 'audio');
    if (!require('fs').existsSync(audioDir)) return;
    const files = require('fs').readdirSync(audioDir);
    const now = Date.now();
    files.forEach((f) => {
      const fp = path.join(audioDir, f);
      const st = require('fs').statSync(fp);
      if (now - st.mtimeMs > 7 * 24 * 60 * 60 * 1000) {
        require('fs').unlinkSync(fp);
      }
    });
  } catch (err) {
    console.error('cleanup error', err);
  }
}, 60 * 60 * 1000);

// Simple endpoint to fetch conversation history
app.get('/conversations/:session', async (req, res) => {
  const rows = await db.all(`SELECT * FROM conversations WHERE session_id = ? ORDER BY created_at ASC`, [req.params.session]);
  res.json({ rows });
});

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
cd /workspaces/codespaces-blank/backend
tail -f cloudflared.log

curl -i -X POST 'https://helena-blogs-could-driver.trycloudflare.com/voice' \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -d 'From=%2B3197010258905&CallSid=CA_TEST'
