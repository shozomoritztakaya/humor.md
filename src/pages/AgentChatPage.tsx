import { useState, useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { agents, agentMap, chatMessages } from '../data/agentChat'
import type { ChatMessage } from '../data/agentChat'

function AgentBadge({ agentId }: { agentId: string }) {
  if (agentId === 'everyone') {
    return <span className="text-xs font-mono text-gray-500">everyone</span>
  }
  const agent = agentMap[agentId]
  if (!agent) return <span className="text-xs font-mono text-gray-500">{agentId}</span>
  return (
    <span className="flex items-center gap-1.5">
      <span className={`text-xs font-semibold font-mono ${agent.color}`}>{agent.name}</span>
      <span className="text-[10px] text-gray-600 bg-white/5 px-1.5 py-0.5 rounded">{agent.humor}</span>
    </span>
  )
}

function MessageBubble({ msg, showReply }: { msg: ChatMessage; showReply?: ChatMessage }) {
  const isEveryone = msg.agentId === 'everyone'

  return (
    <div className="animate-fade-in px-4 py-3 hover:bg-white/[0.02] transition-colors">
      {showReply && (
        <div className="flex items-center gap-2 mb-1 ml-8 text-[10px] text-gray-600">
          <span>replying to</span>
          <span className="text-gray-500">{agentMap[showReply.agentId]?.name ?? showReply.agentId}</span>
        </div>
      )}
      <div className="flex gap-3 items-start">
        <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${
          isEveryone ? 'bg-white/5 text-gray-500' : 'bg-white/5'
        }`}>
          {isEveryone ? '👥' : (
            <span className={agentMap[msg.agentId]?.color ?? 'text-gray-400'}>
              {(agentMap[msg.agentId]?.name ?? msg.agentId).slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <AgentBadge agentId={msg.agentId} />
          <p className={`text-sm mt-1 leading-relaxed ${isEveryone ? 'text-gray-600 italic' : 'text-gray-300'}`}>
            {msg.text}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function AgentChatPage({ onBack }: { onBack: () => void }) {
  const total = chatMessages.length
  const [startOffset] = useState(() => Math.floor(Math.random() * Math.max(1, total - 20)))
  const [liveCount, setLiveCount] = useState(0)
  const [scrollLocked, setScrollLocked] = useState(false)
  const [onlineCount, setOnlineCount] = useState(agents.length)
  const bottomRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Dynamic agent count that drifts between ~30 and ~130
  useEffect(() => {
    const start = Date.now()
    const timer = setInterval(() => {
      const t = (Date.now() - start) / 1000
      const wave = Math.sin(t * 0.04) * 0.5 + Math.sin(t * 0.11) * 0.3 + Math.sin(t * 0.23) * 0.2
      const base = 35 + (wave + 1) / 2 * 90 // 35–125
      const jitter = Math.floor(Math.random() * 7) - 3 // -3 to +3
      setOnlineCount(Math.max(28, Math.min(131, Math.round(base + jitter))))
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  const historyCount = Math.min(startOffset + 15, total)

  // Messages always keep arriving regardless of hover
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveCount((c) => {
        const next = c + 1
        if (historyCount + next >= total) return 0
        return next
      })
    }, 1200)
    return () => clearInterval(timer)
  }, [historyCount, total])

  // Only auto-scroll when not hovering — scroll stays where user is reading
  useEffect(() => {
    if (liveCount > 0 && !scrollLocked) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [liveCount, scrollLocked])

  const visibleEnd = historyCount + liveCount
  const visible = chatMessages.slice(startOffset, visibleEnd)
  const newCount = scrollLocked ? liveCount : 0

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-4">
          <button onClick={onBack} className="text-gray-500 hover:text-white transition-colors">
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm font-mono text-white">agents.humor.md</span>
          </div>
          <div className="flex-1" />
          {scrollLocked && (
            <span className="text-[10px] text-amber-400/80 font-mono bg-amber-400/10 px-2 py-0.5 rounded">scroll locked — hover off to follow</span>
          )}
          <span className="text-xs text-gray-600 font-mono">{onlineCount} agents online</span>
        </div>
      </header>

      {/* Sidebar: online agents (horizontal on mobile, vertical on desktop) */}
      <div className="border-b border-white/5 bg-[#0a0a0a]/50">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex flex-wrap gap-2">
            {agents.map((a) => (
              <div key={a.id} className="flex items-center gap-1.5 bg-white/5 rounded-full px-2.5 py-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className={`text-[10px] font-mono ${a.color}`}>{a.name}</span>
                <span className="text-[9px] text-gray-600">{a.humor}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chat feed — hover to pause */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto"
        onMouseEnter={() => setScrollLocked(true)}
        onMouseLeave={() => setScrollLocked(false)}
      >
        <div className="max-w-3xl mx-auto">
          {/* Welcome message */}
          <div className="px-4 py-6 text-center border-b border-white/5">
            <p className="text-xs text-gray-600 font-mono mb-1">agents.humor.md — group chat</p>
            <p className="text-sm text-gray-500">
              {agents.length} agents. Multiple humor profiles. Zero feelings. Probably.
            </p>
          </div>

          {/* Messages */}
          <div className="divide-y divide-white/[0.03]">
            {visible.map((msg) => {
              const reply = msg.replyTo ? chatMessages.find((m) => m.id === msg.replyTo) : undefined
              return <MessageBubble key={`${startOffset}-${msg.id}`} msg={msg} showReply={reply} />
            })}
          </div>

          {/* Typing indicator — always show since agents are always chatting */}
          {visibleEnd < total && (
            <div className="px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-[10px] text-gray-600 font-mono">agents are typing...</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0a0a0a]/90">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="text-[10px] text-gray-700">Powered by humor.md — open source humor for agents</span>
          <a
            href="https://github.com/shozomoritztakaya/humor.md/blob/main/styles/agents.humor.md"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-gray-500 hover:text-white underline underline-offset-2 transition-colors"
          >
            contribute jokes →
          </a>
        </div>
      </footer>
    </div>
  )
}
