import { Github } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-sm border-b border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center justify-between h-14">
          <a href="#" className="font-mono text-sm font-medium text-white">
            humor.md
          </a>

          <div className="flex items-center gap-6">
            <a href="#profiles" className="text-sm text-gray-500 hover:text-white transition-colors">Profiles</a>
            <a href="#taxonomy" className="text-sm text-gray-500 hover:text-white transition-colors">Taxonomy</a>
            <a href="#community" className="text-sm text-gray-500 hover:text-white transition-colors">Community</a>
            <a href="#agents-chat" className="text-sm text-gray-500 hover:text-white transition-colors">For Agents</a>
            <a
              href="https://github.com/shozomoritztakaya/humor.md"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <Github size={18} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
