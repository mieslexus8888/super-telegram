import React from 'react'

const steps = [
  { id: 1, title: 'Prerequisites', description: 'Node.js, PM2, audio tools' },
  { id: 2, title: 'Install Piper TTS', description: 'Download and test Piper' },
  { id: 3, title: 'Install Ollama', description: 'Install LLM locally' }
]

export default function SetupWizard() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Setup Wizard</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {steps.map((s) => (
          <div key={s.id} className="p-4 border rounded bg-white">
            <h3 className="font-medium">{s.title}</h3>
            <p className="text-sm text-slate-600">{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
