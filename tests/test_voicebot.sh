#!/bin/bash

echo "🧪 Testing Ultra-Human Voicebot Backend..."

# Test health
echo "Testing /health endpoint..."
curl -s http://localhost:8800/health | python3 -m json.tool || echo "❌ Health check failed"

# Test process
echo ""
echo "Testing /process endpoint..."
curl -s -X POST http://localhost:8800/process \
  -H "Content-Type: application/json" \
  -d '{"text":"Hallo, hoe gaat het?","session_id":"test"}' | python3 -m json.tool || echo "❌ Process endpoint failed"

echo ""
echo "✅ Tests complete"
