import React from 'react'
import SetupWizard from './pages/SetupWizard'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="p-4 bg-teal-600 text-white">Ultra Human Voicebot</header>
      <main className="p-6">
        <SetupWizard />
      </main>
    </div>
  )
}
import React, { useState, useRef } from 'react';

type Step = 'prerequisites' | 'setup' | 'dashboard' | 'testing';

export function App() {
  const [currentStep, setCurrentStep] = useState<Step>('prerequisites');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4">
      <header className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-indigo-500 bg-clip-text text-transparent">
          Ultra-Human Voicebot
        </h1>
        <p className="text-slate-400 mt-2">AI-powered voice assistant with voice cloning</p>
      </header>

      <nav className="flex gap-4 mb-8">
        <button
          onClick={() => setCurrentStep('prerequisites')}
          className={`px-4 py-2 rounded-lg transition ${currentStep === 'prerequisites' ? 'bg-teal-500' : 'bg-slate-700 hover:bg-slate-600'}`}
        >
          Prerequisites
        </button>
        <button
          onClick={() => setCurrentStep('setup')}
          className={`px-4 py-2 rounded-lg transition ${currentStep === 'setup' ? 'bg-teal-500' : 'bg-slate-700 hover:bg-slate-600'}`}
        >
          Setup
        </button>
        <button
          onClick={() => setCurrentStep('dashboard')}
          className={`px-4 py-2 rounded-lg transition ${currentStep === 'dashboard' ? 'bg-teal-500' : 'bg-slate-700 hover:bg-slate-600'}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setCurrentStep('testing')}
          className={`px-4 py-2 rounded-lg transition ${currentStep === 'testing' ? 'bg-teal-500' : 'bg-slate-700 hover:bg-slate-600'}`}
        >
          Testing
        </button>
      </nav>

      <div className="max-w-4xl mx-auto">
        {currentStep === 'prerequisites' && <Prerequisites />}
        {currentStep === 'setup' && <Setup />}
        {currentStep === 'dashboard' && <Dashboard />}
        {currentStep === 'testing' && <Testing />}
      </div>
    </div>
  );
}

function Prerequisites() {
  return (
    <div className="bg-slate-800 p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Prerequisites</h2>
      <ul className="space-y-2 text-slate-300">
        <li>✓ Node.js 18+</li>
        <li>✓ Git installed</li>
        <li>✓ Audio tools (sox, ffmpeg)</li>
        <li>✓ Ollama or local LLM</li>
        <li>✓ Piper TTS for voice synthesis</li>
      </ul>
    </div>
  );
}

function Setup() {
  return (
    <div className="bg-slate-800 p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Setup Instructions</h2>
      <div className="space-y-4 text-slate-300">
        <div>
          <p className="font-semibold mb-2">1. Install Dependencies</p>
          <code className="bg-slate-900 p-3 rounded block text-sm">npm install</code>
        </div>
        <div>
          <p className="font-semibold mb-2">2. Configure Environment</p>
          <code className="bg-slate-900 p-3 rounded block text-sm">cp backend/.env.example backend/.env</code>
        </div>
        <div>
          <p className="font-semibold mb-2">3. Start Backend</p>
          <code className="bg-slate-900 p-3 rounded block text-sm">cd backend && npm start</code>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const [status, setStatus] = useState('offline');

  React.useEffect(() => {
    fetch('http://localhost:8800/health')
      .then(r => r.json())
      .then(() => setStatus('online'))
      .catch(() => setStatus('offline'));
  }, []);

  return (
    <div className="bg-slate-800 p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-900 p-4 rounded">
          <p className="text-slate-400">Server Status</p>
          <p className={`text-xl font-bold ${status === 'online' ? 'text-green-400' : 'text-red-400'}`}>
            {status.toUpperCase()}
          </p>
        </div>
      </div>
    </div>
  );
}

function Testing() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');

  const handleTest = async () => {
    try {
      const res = await fetch('http://localhost:8800/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, session_id: 'test-session' })
      });
      const data = await res.json();
      setResponse(data.text || 'No response');
    } catch (e) {
      setResponse('Error: ' + String(e));
    }
  };

  return (
    <div className="bg-slate-800 p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Live Tester</h2>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Ask something..."
          value={input}
          onChange={e => setInput(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white placeholder-slate-500"
        />
        <button
          onClick={handleTest}
          className="px-6 py-2 bg-teal-500 hover:bg-teal-600 rounded-lg font-semibold transition"
        >
          Send
        </button>
        {response && (
          <div className="bg-slate-900 p-4 rounded text-slate-300">
            <p className="text-sm text-slate-400">Response:</p>
            <p>{response}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
