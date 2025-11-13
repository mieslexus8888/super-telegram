import React, { useState } from 'react'
import { SetupWizard } from './SetupWizard'
import { Dashboard } from './Dashboard'
import { LiveTester } from './LiveTester'

export default function App() {
  const [page, setPage] = useState<'home' | 'setup' | 'dashboard' | 'tester'>('home')

  const handleSetupComplete = () => {
    localStorage.setItem('setupComplete', 'true')
    setPage('dashboard')
  }

  if (page === 'setup') return <SetupWizard onComplete={handleSetupComplete} />
  if (page === 'dashboard') return <Dashboard />
  if (page === 'tester') return <LiveTester />

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-indigo-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-2 text-gray-800">Ultra Human Voicebot</h1>
          <p className="text-lg text-gray-600">98% human-like AI customer service agent</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8 cursor-pointer hover:shadow-xl" onClick={() => setPage('setup')}>
            <div className="text-5xl mb-4">��</div>
            <h2 className="text-2xl font-bold mb-2">Setup Wizard</h2>
            <p className="text-gray-600 mb-4">Get started in 30 minutes</p>
            <button className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700">Start</button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 cursor-pointer hover:shadow-xl" onClick={() => setPage('dashboard')}>
            <div className="text-5xl mb-4">📊</div>
            <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
            <p className="text-gray-600 mb-4">Monitor and test</p>
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Open</button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 cursor-pointer hover:shadow-xl" onClick={() => setPage('tester')}>
          <div className="text-5xl mb-4">🎤</div>
          <h2 className="text-2xl font-bold mb-2">Live Voice Tester</h2>
          <p className="text-gray-600 mb-4">Test with voice input</p>
          <button className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700">Test</button>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-3xl mb-2">🤖</p>
            <h3 className="font-bold">AI Powered</h3>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-3xl mb-2">🎙️</p>
            <h3 className="font-bold">Voice Ready</h3>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-3xl mb-2">📞</p>
            <h3 className="font-bold">Twilio Connected</h3>
          </div>
        </div>
      </div>
    </div>
  )
}
