# Ultra-Human Voicebot

A production-ready AI voicebot system with voice cloning, emotion detection, and 24/7 operation.

## 🎯 Features

- **98% Human-like Voice**: Custom voice cloning with Piper TTS
- **Emotion Detection**: Intelligent response adaptation
- **Conversation Memory**: SQLite-backed persistent memory
- **Web Dashboard**: React-based setup wizard and monitoring
- **AI-Powered**: Ollama integration with Llama 3.1
- **Deployable**: Cloudflare Tunnels ready, PM2 supported

## 📋 Tech Stack

- **Backend**: Node.js + Express + SQLite
- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS
- **AI**: Ollama (Llama 3.1 8B), Piper TTS
- **Deployment**: Cloudflare Tunnels, PM2

## 🚀 Quick Start

```bash
# 1. Install and setup
bash setup.sh

# 2. Configure
cp backend/.env.example backend/.env
# Edit backend/.env with your settings

# 3. Start backend
cd backend && npm start

# 4. Start frontend (in new terminal)
cd frontend && npm run dev

# 5. Open dashboard
# Visit http://localhost:3000
```

## 📁 Project Structure

```
ultra-human-voicebot/
├── backend/              # Express server
│   ├── server.js         # Main server
│   ├── utils/            # Helper modules
│   │   ├── database.js
│   │   ├── ollama.js
│   │   ├── personality.js
│   │   └── emotion.js
│   └── package.json
├── frontend/             # React dashboard
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
├── tests/                # Test scripts
├── deploy/               # Deployment scripts
├── setup.sh              # Master setup
└── README.md
```

## 🔧 API Endpoints

### Backend (Port 8800)

- `GET /health` - Health check
- `POST /process` - Process user input
  ```json
  {"text": "Hello", "session_id": "user-123"}
  ```
- `GET /conversations/:session` - Get conversation history

## 🎨 Frontend (Port 3000)

- Setup Wizard
- Live voice tester
- Conversation history
- Dashboard with status indicators

## 🧪 Testing

```bash
bash tests/test_voicebot.sh
```

## 📖 Documentation

See `docs/` folder for detailed guides:
- `INSTALLATION.md` - Step-by-step setup
- `VOICE_CLONING.md` - Custom voice training
- `DEPLOYMENT.md` - Production deployment
- `API.md` - API reference

## 🆘 Troubleshooting

**Backend won't start?**
```bash
cd backend
npm install
node server.js
```

**Port 8800 already in use?**
```bash
lsof -i :8800
kill -9 <PID>
```

**Frontend not connecting to backend?**
- Ensure backend is running on 8800
- Check CORS is enabled
- Verify no firewall blocks

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Submit PRs to improve the voicebot.
