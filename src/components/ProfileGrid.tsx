import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { profiles } from '../data/profiles'

export default function ProfileGrid() {
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = (id: string) => {
    const profile = profiles.find((p) => p.id === id)
    if (!profile) return
    const md = `---\nid: ${profile.id}\nname: ${profile.name}\ntone: ${profile.tone}\nintensity: ${profile.intensity}\nsafety: ${profile.safety}\n---\n\n## Examples\n${profile.examples.map((e) => `- ${e}`).join('\n')}`
    navigator.clipboard.writeText(md)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section id="profiles" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2">Humor profiles</h2>
        <p className="text-gray-500 text-sm mb-8">
          Each profile is a single <code className="text-gray-400">.humor.md</code> file. Pick one, feed it to your agent.
        </p>

        <div className="space-y-4">
          {profiles.map((profile) => (
            <div key={profile.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xl">{profile.emoji}</span>
                    <h3 className="text-lg font-semibold text-white">{profile.name}</h3>
                    <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-500">{profile.type}</span>
                  </div>
                  <p className="text-sm text-gray-400">{profile.summary}</p>
                </div>
                <button
                  onClick={() => handleCopy(profile.id)}
                  className="p-2 rounded bg-white/5 hover:bg-white/10 transition-colors text-gray-500"
                  title="Copy humor.md"
                >
                  {copied === profile.id ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="flex gap-4 text-xs text-gray-500 mb-3">
                <span>tone: <span className="text-gray-400">{profile.tone}</span></span>
                <span>intensity: <span className="text-gray-400">{profile.intensity}/5</span></span>
                <span>safety: <span className="text-green-400/80">{profile.safety}</span></span>
                <span>audience: <span className="text-gray-400">{profile.audience}</span></span>
              </div>

              <div className="border-t border-white/5 pt-3">
                <p className="text-xs text-gray-600 mb-2">Examples</p>
                {profile.examples.map((ex, j) => (
                  <p key={j} className="text-sm text-gray-400 italic mb-1">{ex}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
