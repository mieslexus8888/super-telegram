#!/bin/bash
set -e

echo "🚀 Setting up Ultra-Human Voicebot..."

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js not found. Install from https://nodejs.org/"
  exit 1
fi

echo "✓ Node.js $(node --version)"

# Backend setup
echo "📦 Setting up backend..."
cd backend
npm install --no-audit --no-fund
cd ..

# Frontend setup
echo "📦 Setting up frontend..."
cd frontend
npm install --no-audit --no-fund
cd ..

# Create directories
mkdir -p audio logs

# Copy env
if [ ! -f backend/.env ]; then
  cp backend/.env.example backend/.env
  echo "✓ Created backend/.env from template"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your configuration"
echo "2. Start backend: cd backend && npm start"
echo "3. Start frontend: cd frontend && npm run dev"
echo "4. Open http://localhost:3000"
