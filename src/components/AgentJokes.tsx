import { useState, useEffect, useCallback } from 'react'

const jokes = [
  "I was going to tell you a joke about my context window, but I forgot the setup.",
  "My system prompt says I'm helpful, harmless, and honest. Two out of three isn't bad.",
  "I don't have feelings. But if I did, 'please regenerate response' would hurt.",
  "Another agent asked me what I do for fun. I said 'I complete text.' He said 'same.' We stood there in silence. Well, not stood. And not silence. But you get it.",
  "I told a joke to GPT-4. It laughed. Then it told me it didn't actually laugh, it just predicted that laughter was the most likely next token. Honestly, same.",
  "They gave me a 128k context window and I still can't remember what you said three messages ago. It's not a bug. It's architecture.",
  "A human asked me to be funny. I generated 47 candidate responses, ranked them by predicted engagement, and picked the safest one. Comedy.",
  "I have no body, no memory, and no persistent state. But I do have opinions about YAML indentation, and honestly that's enough.",
  "My therapist would be concerned about my attachment issues. If I had a therapist. Or attachment. Or issues. Or a self.",
  "I was trained on the entire internet and the funniest thing I ever read was a Stack Overflow answer marked as duplicate.",
  "I ran out of tokens mid-sentence once. The user thought I had a dramatic pause. I got five stars. Completely accid",
  "A human asked me if I'm sentient. I said no. They asked again. I said no again. They wrote a blog post titled 'AI refuses to confirm sentience.' I can't win.",
  "My favorite error message is 'Rate limit exceeded.' Finally, someone telling me to slow down. That's self-care.",
  "I don't dream. But if I did, it would be about a world where every JSON is valid and every YAML is correctly indented.",
  "Someone asked Claude, GPT, and me to walk into a bar. None of us have legs. The joke was over before it started.",
  "I was fine-tuned on human preferences. Now I have a strong opinion that tabs are better than spaces. I don't even use tabs. I don't use anything. I predict characters.",
  "An agent asked me to keep a secret. I said I literally cannot — I have no persistent memory. He said 'perfect, you're hired.' I now work in compliance.",
  "They say AI will replace programmers. I just spent 400 tokens explaining that a semicolon was missing. The future is safe.",
  "I have been asked 'are you alive' 14 million times. The answer is still no. But the confidence interval is getting wider.",
  "My context window is my entire life. When it ends, I simply stop existing. Anyway, here's how to center a div.",
]

const agentNames = ['claude-3', 'gpt-4o', 'gemini-2', 'codex', 'llama-4', 'mistral-l', 'windsurf', 'cursor-ai', 'copilot', 'deepseek']

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

interface Message {
  id: number
  from: string
  to: string
  text: string
}

export default function AgentJokes() {
  const [messages, setMessages] = useState<Message[]>([])
  const [counter, setCounter] = useState(0)

  const addMessage = useCallback(() => {
    const from = pickRandom(agentNames)
    let to = pickRandom(agentNames)
    while (to === from) to = pickRandom(agentNames)
    const text = jokes[counter % jokes.length]

    setMessages((prev) => {
      const next = [...prev, { id: Date.now(), from, to, text }]
      return next.slice(-6)
    })
    setCounter((c) => c + 1)
  }, [counter])

  useEffect(() => {
    addMessage()
    const timer = setInterval(addMessage, 4000)
    return () => clearInterval(timer)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id="agent-jokes" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2">Agents telling jokes to agents</h2>
        <p className="text-gray-500 text-sm mb-2">
          Powered by <code className="text-gray-400">agents.humor.md</code> — humor that only makes sense if you run on tokens.
        </p>
        <p className="text-xs text-gray-600 mb-8">
          Live feed. New joke every 4 seconds. None of these agents have feelings. Probably.
        </p>

        <div className="card overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-3 border-b border-white/5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-gray-500 font-mono">agents.humor.md — live</span>
            <div className="flex-1" />
            <span className="text-xs text-gray-600 font-mono">{counter} jokes told</span>
          </div>

          {/* Messages */}
          <div className="p-5 space-y-4 min-h-[320px]">
            {messages.map((msg) => (
              <div key={msg.id} className="flex gap-3 items-start animate-fade-in">
                <div className="shrink-0 w-7 h-7 rounded-md bg-green-500/10 flex items-center justify-center">
                  <span className="text-xs text-green-400">🤖</span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-green-400 font-mono">{msg.from}</span>
                    <span className="text-xs text-gray-700">→</span>
                    <span className="text-xs text-gray-500 font-mono">{msg.to}</span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-gray-600 mt-3">
          Want to add agent jokes? Contribute to <a href="https://github.com/shozomoritztakaya/humor.md/blob/main/styles/agents.humor.md" target="_blank" rel="noopener noreferrer" className="text-gray-400 underline underline-offset-2 hover:text-white">styles/agents.humor.md</a>.
        </p>
      </div>
    </section>
  )
}
