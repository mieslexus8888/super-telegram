import React, { useState } from 'react'

interface SetupStep {
  id: number
  title: string
  description: string
  status: 'pending' | 'in-progress' | 'complete'
}

interface SetupWizardProps {
  onComplete?: () => void
}

export function SetupWizard({ onComplete }: SetupWizardProps) {
  const [steps, setSteps] = useState<SetupStep[]>([
    { id: 1, title: 'Check Prerequisites', description: 'Node.js, npm, Git installed?', status: 'pending' },
    { id: 2, title: 'Install Ollama', description: 'Download Ollama and pull Llama 3.1', status: 'pending' },
    { id: 3, title: 'Install Piper TTS', description: 'Download and extract Piper voice model', status: 'pending' },
    { id: 4, title: 'Setup Backend', description: 'Run npm install and configure .env', status: 'pending' },
    { id: 5, title: 'Setup Frontend', description: 'Build React dashboard', status: 'pending' },
    { id: 6, title: 'Voice Cloning (Optional)', description: 'Record and train custom voice', status: 'pending' },
    { id: 7, title: 'Test System', description: 'Run health checks', status: 'pending' },
    { id: 8, title: 'Deployment', description: 'Setup Cloudflare tunnel', status: 'pending' },
  ])

  const handleStepStart = (id: number) => {
    setSteps(steps.map(s => s.id === id ? { ...s, status: 'in-progress' } : s))
  }

  const handleStepComplete = (id: number) => {
    setSteps(steps.map(s => s.id === id ? { ...s, status: 'complete' } : s))
  }

  const completeCount = steps.filter(s => s.status === 'complete').length
  const progress = (completeCount / steps.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-indigo-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Setup Wizard</h1>
        <p className="text-gray-600 mb-6">Follow these steps to get your voicebot running in 30 minutes.</p>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium">Progress</span>
            <span className="text-sm font-medium">{completeCount}/{steps.length}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-gradient-to-r from-teal-500 to-indigo-500 h-3 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          {steps.map((step) => (
            <div key={step.id} className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{step.id}. {step.title}</h3>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>
                <div className="flex gap-2">
                  {step.status === 'pending' && (
                    <button onClick={() => handleStepStart(step.id)} className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                      Start
                    </button>
                  )}
                  {step.status === 'in-progress' && (
                    <button onClick={() => handleStepComplete(step.id)} className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600">
                      Done
                    </button>
                  )}
                  {step.status === 'complete' && <span className="text-green-600 font-semibold">✓</span>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Message */}
        {completeCount === steps.length && (
          <div className="mt-6 p-4 bg-green-100 border border-green-400 rounded text-green-800">
            <p className="font-semibold">🎉 Setup complete! Your voicebot is ready.</p>
            <button onClick={onComplete} className="mt-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              Go to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
