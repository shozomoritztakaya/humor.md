import { Github } from 'lucide-react'
import { humorTaxonomyGroups } from '../data/humorTaxonomy'

export default function CallToAction() {
  const categoryCount = humorTaxonomyGroups.reduce((total, group) => total + group.items.length, 0)

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="card p-8">
          <h2 className="text-2xl font-bold text-white mb-3">Contribute</h2>
          <p className="text-gray-400 text-sm mb-6 max-w-lg">
            Add your own humor styles, voices, remixes, funny stories, and examples. The best version of humor.md is one
            where humans and agents keep making each other funnier.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-8">
            <a
              href="https://github.com/shozomoritztakaya/humor.md"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-white text-black text-sm font-medium rounded-md hover:bg-gray-200 transition-colors"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href="https://github.com/shozomoritztakaya/humor.md/issues/new?template=new-humor-profile.md"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-white/20 text-sm font-medium rounded-md hover:bg-white/5 transition-colors text-gray-400"
            >
              Propose a profile
            </a>
            <a
              href="https://github.com/shozomoritztakaya/humor.md/issues/new?template=feature-idea.md"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-white/20 text-sm font-medium rounded-md hover:bg-white/5 transition-colors text-gray-400"
            >
              Share a funny idea
            </a>
          </div>

          <div className="flex flex-wrap gap-8 text-sm">
            <div>
              <p className="text-white font-semibold">4+</p>
              <p className="text-gray-600">profiles</p>
            </div>
            <div>
              <p className="text-white font-semibold">{categoryCount}</p>
              <p className="text-gray-600">starter subcategories</p>
            </div>
            <div>
              <p className="text-white font-semibold">MIT</p>
              <p className="text-gray-600">license</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
