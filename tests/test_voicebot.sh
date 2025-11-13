#!/usr/bin/env bash
set -euo pipefail

echo "🧪 Running Voicebot Health Checks..."
echo

# Health endpoint
echo "1️⃣  Health Check"
if curl -sS http://127.0.0.1:8800/health | jq -e '.status == "ok"' > /dev/null 2>&1; then
  echo "   ✓ Backend responding"
else
  echo "   ✗ Backend offline"
  exit 1
fi

# Process endpoint
echo "2️⃣  Process Endpoint"
result=$(curl -sS -X POST http://127.0.0.1:8800/process \
  -H "Content-Type: application/json" \
  -d '{"session_id":"test","text":"Test message"}')
if echo "$result" | jq -e '.text' > /dev/null 2>&1; then
  echo "   ✓ Processing works"
else
  echo "   ✗ Processing failed"
  exit 1
fi

# TTS endpoint
echo "3️⃣  TTS Endpoint"
if curl -sS -X POST http://127.0.0.1:8800/tts \
  -H "Content-Type: application/json" \
  -d '{"text":"Test"}' | jq -e '.file' > /dev/null 2>&1; then
  echo "   ✓ TTS generation works"
else
  echo "   ✗ TTS failed"
  exit 1
fi

# Database check
echo "4️⃣  Database"
if [ -f /workspaces/codespaces-blank/backend/voicebot.db ]; then
  echo "   ✓ Database created"
else
  echo "   ⚠ Database not created yet"
fi

echo
echo "✅ All checks passed!"
