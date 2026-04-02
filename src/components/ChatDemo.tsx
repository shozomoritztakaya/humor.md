import { useState, useEffect, useRef, useCallback } from 'react'
import { Pause, Play } from 'lucide-react'
import { chatScenarios } from '../data/chatResponses'

const humorModes = [
  { id: 'none', label: 'No humor', color: 'bg-gray-500/20 text-gray-400' },
  { id: 'sarcasm', label: 'Sarcasm', color: 'bg-purple-500/20 text-purple-400' },
  { id: 'deadpan', label: 'Deadpan', color: 'bg-cyan-500/20 text-cyan-400' },
  { id: 'absurdist', label: 'Absurdist', color: 'bg-amber-500/20 text-amber-400' },
]

function useTypewriter(text: string, speed = 18) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDone(false)
    let i = 0
    const timer = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(timer)
        setDone(true)
      }
    }, speed)
    return () => clearInterval(timer)
  }, [text, speed])

  return { displayed, done }
}

export default function ChatDemo() {
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [modeIdx, setModeIdx] = useState(0)
  const [playing, setPlaying] = useState(true)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const mode = humorModes[modeIdx]
  const scenario = chatScenarios[scenarioIdx]
  const responseText = scenario.responses[mode.id] ?? ''

  const { displayed, done } = useTypewriter(responseText, 16)

  const advance = useCallback(() => {
    if (modeIdx < humorModes.length - 1) {
      setModeIdx((i) => i + 1)
    } else {
      setModeIdx(0)
      setScenarioIdx((i) => (i + 1) % chatScenarios.length)
    }
  }, [modeIdx])

  useEffect(() => {
    if (!playing || !done) return
    timerRef.current = setTimeout(advance, 1800)
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [playing, done, advance])

  const totalSteps = chatScenarios.length * humorModes.length
  const currentStep = scenarioIdx * humorModes.length + modeIdx + 1

  return (
    <section id="demo" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2">See the difference</h2>
        <p className="text-gray-500 text-sm mb-8">
          Same question. Different <code className="text-gray-400">humor.md</code> loaded. Watch it cycle automatically.
        </p>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {/* Mode pills */}
          {humorModes.map((h, i) => (
            <button
              key={h.id}
              onClick={() => { setModeIdx(i); setPlaying(false) }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                modeIdx === i
                  ? h.color + ' ring-1 ring-white/20'
                  : 'bg-white/5 text-gray-500 hover:bg-white/10'
              }`}
            >
              {h.label}
            </button>
          ))}

          <div className="flex-1" />

          {/* Play / pause */}
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs bg-white/5 text-gray-400 hover:bg-white/10 transition-colors"
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
            {playing ? 'Pause' : 'Play'}
          </button>

          {/* Counter */}
          <span className="text-xs text-gray-600 font-mono">{currentStep}/{totalSteps}</span>
        </div>

        {/* Chat window */}
        <div className="card overflow-hidden">
          {/* Header bar */}
          <div className="flex items-center gap-3 px-5 py-3 border-b border-white/5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
            <span className="text-xs text-gray-500 font-mono truncate">
              {mode.id === 'none' ? 'agent (no humor.md)' : `agent + ${mode.id}.humor.md`}
            </span>
            <div className="flex-1" />
            <span className="text-xs text-gray-600 font-mono shrink-0">
              scenario {scenarioIdx + 1}/{chatScenarios.length}
            </span>
          </div>

          {/* Messages */}
          <div className="p-6 space-y-5 min-h-[220px]">
            {/* Profile loaded badge */}
            <div className="flex justify-center">
              <span className={`text-xs font-mono px-3 py-1 rounded transition-all ${mode.color}`}>
                {mode.id === 'none' ? 'no humor profile loaded' : `${mode.id}.humor.md loaded`}
              </span>
            </div>

            {/* User message */}
            <div className="flex justify-end">
              <div className="chat-bubble-user px-4 py-3 max-w-md">
                <p className="text-sm text-gray-300">{scenario.userMessage}</p>
              </div>
            </div>

            {/* Agent response with typewriter */}
            <div className="flex justify-start">
              <div className="chat-bubble-agent px-4 py-3 max-w-lg">
                <p className="text-sm text-gray-300 leading-relaxed">
                  {displayed}
                  {!done && <span className="inline-block w-1.5 h-4 bg-gray-400 ml-0.5 animate-pulse align-middle" />}
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-600 mt-3">
          Auto-cycles through {chatScenarios.length} scenarios × {humorModes.length} humor modes = {totalSteps} jokes. Click a mode to pause and explore.
        </p>
      </div>
    </section>
  )
}
