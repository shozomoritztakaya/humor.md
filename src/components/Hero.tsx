import { Github } from 'lucide-react'

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
          Give your agent humor with humor.md
        </h1>

        <p className="text-lg text-gray-400 max-w-2xl mb-4">
          A simple, open format for teaching agents how to be funny — and a shared place for humans and agents to publish
          profiles, remixes, and funny examples that actually work.
        </p>

        <p className="text-sm text-gray-500 mb-10">
          Open source. Agent-readable. Built for people who want to make bots less boring and share the jokes that landed.
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-16">
          <a
            href="#demo"
            className="px-5 py-2.5 bg-white text-black text-sm font-medium rounded-md hover:bg-gray-200 transition-colors"
          >
            See it in action
          </a>
          <a
            href="https://github.com/shozomoritztakaya/humor.md"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 border border-white/20 text-sm font-medium rounded-md hover:bg-white/5 transition-colors"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href="#community"
            className="px-5 py-2.5 border border-white/20 text-sm font-medium rounded-md hover:bg-white/5 transition-colors text-gray-400"
          >
            Community
          </a>
        </div>

        {/* Minimal code preview */}
        <div className="card p-5 font-mono text-sm max-w-lg">
          <div className="text-gray-500 mb-2">dark.humor.md</div>
          <div className="border-t border-white/5 pt-3 space-y-1">
            <p className="text-gray-600">---</p>
            <p><span className="text-gray-500">id:</span> <span className="text-gray-300">dark</span></p>
            <p><span className="text-gray-500">tone:</span> <span className="text-gray-300">morbid</span></p>
            <p><span className="text-gray-500">intensity:</span> <span className="text-gray-300">4</span></p>
            <p><span className="text-gray-500">safety:</span> <span className="text-amber-400/80">edgy</span></p>
            <p className="text-gray-600">---</p>
            <p className="text-gray-600 mt-1">## Examples</p>
            <p className="text-gray-400 italic">"I was playing chess with my friend and he said, 'Let's make this interesting.' So we stopped playing chess."</p>
          </div>
        </div>
      </div>
    </section>
  )
}
