require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const fs = require('fs');

const { initDb } = require('./utils/database');
const { generateResponse } = require('./utils/ollama');
const { applyPersonality } = require('./utils/personality');
const { detectEmotion } = require('./utils/emotion');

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

// Simple endpoint to fetch conversation history
app.get('/conversations/:session', async (req, res) => {
  const rows = await db.all(`SELECT * FROM conversations WHERE session_id = ? ORDER BY created_at ASC`, [req.params.session]);
  res.json({ rows });
});

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
