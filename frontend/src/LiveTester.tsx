import React, { useState, useRef, useEffect } from 'react'

interface TestResult {
  text: string
  duration: number
  emotion?: string
  success: boolean
}

export function LiveTester() {
  const [isRecording, setIsRecording] = useState(false)
  const [testResults, setTestResults] = useState<TestResult[]>([])
  const mediaStreamRef = useRef<MediaStream | null>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.lang = 'nl-NL'
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false

      recognitionRef.current.onresult = async (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('')

        const start = Date.now()
        try {
          const res = await fetch('http://localhost:8800/process', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ session_id: 'tester', text: transcript }),
          })
          const data = await res.json()
          const duration = Date.now() - start
          setTestResults(prev => [...prev, {
            text: `You: ${transcript} → Bot: ${data.text}`,
            duration,
            emotion: data.emotion,
            success: true,
          }])
        } catch (err) {
          setTestResults(prev => [...prev, {
            text: `Error processing: ${transcript}`,
            duration: Date.now() - start,
            success: false,
          }])
        }
        setIsRecording(false)
      }

      recognitionRef.current.onerror = () => {
        setIsRecording(false)
      }
    }
  }, [])

  const startRecording = async () => {
    if (!recognitionRef.current) {
      alert('Speech Recognition not supported in this browser.')
      return
    }
    setIsRecording(true)
    recognitionRef.current.start()
  }

  const stopRecording = () => {
    setIsRecording(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-indigo-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Live Voice Tester</h1>
        <p className="text-gray-600 mb-6">Test your voicebot with voice input. Speak naturally and see how it responds.</p>

        {/* Recording Controls */}
        <div className="bg-white rounded-lg shadow p-8 mb-6 text-center">
          <div className="mb-6">
            <div className={`inline-block w-20 h-20 rounded-full flex items-center justify-center ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-teal-500'}`}>
              <span className="text-white text-3xl">{isRecording ? '🎤' : '🔊'}</span>
            </div>
          </div>
          <p className="text-lg font-semibold mb-4">{isRecording ? 'Listening...' : 'Ready to listen'}</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={startRecording}
              disabled={isRecording}
              className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50 font-semibold"
            >
              Start Recording
            </button>
            <button
              onClick={stopRecording}
              disabled={!isRecording}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 font-semibold"
            >
              Stop
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4">Speak a question or statement in Dutch.</p>
        </div>

        {/* Test Results */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Test History</h2>
          {testResults.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No tests yet. Start recording above.</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {testResults.map((result, i) => (
                <div key={i} className={`p-3 rounded-lg border-l-4 ${result.success ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'}`}>
                  <p className="text-sm font-medium">{result.text}</p>
                  <div className="flex gap-4 mt-2 text-xs text-gray-600">
                    <span>⏱ {result.duration}ms</span>
                    {result.emotion && <span>😊 {result.emotion}</span>}
                    <span>{result.success ? '✓ Success' : '✗ Failed'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
