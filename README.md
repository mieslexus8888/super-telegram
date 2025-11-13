# Ultra Human Voicebot

A complete, production-ready AI voicebot system that sounds 98% human-like with voice cloning.

## 🎯 Features

- ✅ 98% human-like voice with voice cloning (Piper TTS)
- ✅ Handles phone calls via Twilio webhooks
- ✅ Runs 24/7 with zero cost (except Twilio)
- ✅ Web dashboard for setup, monitoring, and testing
- ✅ Conversation memory with SQLite
- ✅ Emotion detection (angry, frustrated, happy, confused, urgent, neutral)
- ✅ Human-like imperfections: fillers, hesitations, self-corrections
- ✅ Personality system with Michael character (Dutch, age 37)
- ✅ Response delay simulation
- ✅ Cloudflare Tunnels ready for deployment

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** ([download](https://nodejs.org/))
- **Git** (for version control)
- **Ollama** ([optional, for local LLM](https://ollama.ai/))
- **Piper TTS** ([optional, for voice synthesis](https://github.com/rhasspy/piper))

### Installation

```bash
cd ultra-human-voicebot

# Backend setup
cd backend
npm install
cp .env.example .env

# Frontend setup
cd ../frontend
npm install

cd ..
```

### Running

**Terminal 1 — Backend:**
```bash
cd backend && npm start
# Server runs on http://localhost:8800
```

**Terminal 2 — Frontend:**
```bash
cd frontend && npm run dev
# Dashboard on http://localhost:3000
```

## 📁 Project Structure

```
ultra-human-voicebot/
├── backend/              # Node.js + Express
│   ├── server.js         # Main server
│   ├── utils/
│   │   ├── database.js    # SQLite storage
│   │   ├── ollama.js      # LLM integration
│   │   ├── piper.js       # TTS wrapper
│   │   ├── personality.js # Fillers, catchphrases
│   │   └── emotion.js     # Emotion detection
│   ├── package.json
│   └── .env.example
├── frontend/             # React + TypeScript
│   ├── src/
│   │   ├── App.tsx
│   │   ├── SetupWizard.tsx
│   │   ├── Dashboard.tsx
│   │   └── LiveTester.tsx
│   ├── vite.config.ts
│   ├── package.json
│   └── tailwind.config.cjs
├── scripts/              # Voice processing
│   ├── record_voice_samples.sh
│   ├── process_audio.sh
│   ├── check_audio_quality.py
│   ├── create_metadata.py
│   └── train_voice.sh
├── deploy/               # Deployment automation
├── tests/                # Test suites
└── docs/                 # Documentation
```

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check |
| `POST` | `/process` | Process text → bot response + emotion |
| `POST` | `/voice` | Twilio webhook for calls (TwiML) |
| `POST` | `/tts` | Text-to-speech → audio file |
| `GET` | `/conversations/:session` | Conversation history |

### Test the API

```bash
# Health check
curl http://localhost:8800/health

# Process text
curl -X POST http://localhost:8800/process \
  -H "Content-Type: application/json" \
  -d '{"session_id":"test","text":"Hallo"}'

# Text-to-speech
curl -X POST http://localhost:8800/tts \
  -H "Content-Type: application/json" \
  -d '{"text":"Goedemiddag"}'
```

## 🎨 Frontend Pages

- **Home**: Overview and feature highlights
- **Setup Wizard**: 8-step installation guide
- **Dashboard**: Status, conversation UI, analytics
- **Live Tester**: Voice input testing with Web Speech API

## 🗣️ Voice Cloning

Record and train a custom Dutch voice:

```bash
# 1. Record 75+ sentences
bash scripts/record_voice_samples.sh

# 2. Process audio
bash scripts/process_audio.sh

# 3. Generate metadata
python3 scripts/create_metadata.py

# 4. Train model (requires GPU)
bash scripts/train_voice.sh

# 5. Configure backend .env
# CUSTOM_VOICE=/path/to/your_model.onnx
```

## 📞 Twilio Integration

1. Sign up at [Twilio](https://www.twilio.com/)
2. Create phone number
3. Set webhook: `https://your-domain.com/voice`
4. Set environment variables:
   ```
   TWILIO_ACCOUNT_SID=xxx
   TWILIO_AUTH_TOKEN=xxx
   TWILIO_PHONE_NUMBER=+1234567890
   ```

## 🌐 Deployment (Cloudflare Tunnels)

```bash
# Install tunnel
curl https://pkg.cloudflare.com/cloudflared-apt/ubuntu.gpg | sudo apt-key add -
sudo apt-get install cloudflared

# Authenticate and setup
cloudflared tunnel login
cloudflared tunnel create voicebot
cloudflared tunnel route dns voicebot yourdomain.com

# Run
cloudflared tunnel run voicebot
```

## 📖 Documentation

- `docs/INSTALLATION.md` - Detailed setup
- `docs/VOICE_CLONING.md` - Voice training guide
- `docs/DEPLOYMENT.md` - Production deployment
- `docs/API.md` - API reference
- `docs/ARCHITECTURE.md` - System architecture

## 🧪 Testing

```bash
# Health check
npm run test:health

# Integration test
npm run test:integration

# Load test
npm run test:load
```

## 🛠️ Troubleshooting

**Backend won't start?**
```bash
cd backend && npm install && node server.js
```

**Port 8800 in use?**
```bash
lsof -i :8800 | kill -9
```

**Ollama not connecting?**
```bash
ollama serve  # Ensure Ollama is running
curl http://localhost:11434/api/generate -d '{"model":"llama3.1:8b"}'
```

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Submit issues or PRs.

---

**Built with:** React, Node.js, TypeScript, Tailwind CSS, Vite, SQLite, Ollama, Piper TTS, Web Speech API
