import React, { useState, useEffect } from 'react'

interface ConversationItem {
  role: 'user' | 'bot'
  text: string
  emotion?: string
  timestamp: string
}

interface SystemStatus {
  backend: 'ok' | 'offline'
  ollama: 'connected' | 'offline'
  piper: 'available' | 'not-available'
  tunnel: 'active' | 'inactive'
}

export function Dashboard() {
  const [conversations, setConversations] = useState<ConversationItem[]>([])
  const [status, setStatus] = useState<SystemStatus>({
    backend: 'offline',
    ollama: 'offline',
    piper: 'not-available',
    tunnel: 'inactive',
  })
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    checkSystemStatus()
    const interval = setInterval(checkSystemStatus, 10000)
    return () => clearInterval(interval)
  }, [])

  const checkSystemStatus = async () => {
    try {
      const res = await fetch('http://localhost:8800/health')
      setStatus(prev => ({ ...prev, backend: res.ok ? 'ok' : 'offline' }))
    } catch {
      setStatus(prev => ({ ...prev, backend: 'offline' }))
    }
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return
    setLoading(true)

    const userMsg: ConversationItem = {
      role: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString('nl-NL'),
    }
    setConversations(prev => [...prev, userMsg])
    setInputText('')

    try {
      const res = await fetch('http://localhost:8800/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: 'dashboard', text: inputText }),
      })
      const data = await res.json()
      const botMsg: ConversationItem = {
        role: 'bot',
        text: data.text || 'Geen antwoord',
        emotion: data.emotion,
        timestamp: new Date().toLocaleTimeString('nl-NL'),
      }
      setConversations(prev => [...prev, botMsg])
    } catch (err) {
      setConversations(prev => [...prev, {
        role: 'bot',
        text: 'Error: Could not reach backend.',
        timestamp: new Date().toLocaleTimeString('nl-NL'),
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-indigo-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mb-6">Monitor and interact with your voicebot.</p>

        {/* Status Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow">
            <p className="text-sm text-gray-600">Backend</p>
            <p className={`text-lg font-semibold ${status.backend === 'ok' ? 'text-green-600' : 'text-red-600'}`}>
              {status.backend === 'ok' ? '✓ Online' : '✗ Offline'}
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <p className="text-sm text-gray-600">Ollama</p>
            <p className={`text-lg font-semibold ${status.ollama === 'connected' ? 'text-green-600' : 'text-red-600'}`}>
              {status.ollama === 'connected' ? '✓ Connected' : '✗ Offline'}
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <p className="text-sm text-gray-600">Piper TTS</p>
            <p className={`text-lg font-semibold ${status.piper === 'available' ? 'text-green-600' : 'text-gray-600'}`}>
              {status.piper === 'available' ? '✓ Available' : '○ N/A'}
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <p className="text-sm text-gray-600">Tunnel</p>
            <p className={`text-lg font-semibold ${status.tunnel === 'active' ? 'text-green-600' : 'text-gray-600'}`}>
              {status.tunnel === 'active' ? '✓ Active' : '○ N/A'}
            </p>
          </div>
        </div>

        {/* Conversation View */}
        <div className="bg-white rounded-lg shadow p-6 mb-4">
          <h2 className="text-lg font-semibold mb-4">Live Conversation</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto mb-4">
            {conversations.length === 0 && (
              <p className="text-gray-500 text-center py-8">Start a conversation...</p>
            )}
            {conversations.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs p-3 rounded-lg ${msg.role === 'user' ? 'bg-teal-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                  <p>{msg.text}</p>
                  {msg.emotion && <p className="text-xs mt-1 opacity-75">Emotion: {msg.emotion}</p>}
                  <p className="text-xs mt-1 opacity-50">{msg.timestamp}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              disabled={loading}
            />
            <button
              onClick={handleSendMessage}
              disabled={loading}
              className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>

        {/* Analytics (stub) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 shadow">
            <p className="text-sm text-gray-600">Total Calls</p>
            <p className="text-2xl font-bold text-teal-600">{conversations.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <p className="text-sm text-gray-600">Avg Response Time</p>
            <p className="text-2xl font-bold text-indigo-600">~1.5s</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <p className="text-sm text-gray-600">Uptime</p>
            <p className="text-2xl font-bold text-green-600">100%</p>
          </div>
        </div>
      </div>
    </div>
  )
}
