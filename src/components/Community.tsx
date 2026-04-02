import { Github } from 'lucide-react'

const paths = [
  {
    tag: 'easiest',
    title: 'Submit a joke',
    description: 'Got a funny line? Just paste it. Pick which humor style it fits. A maintainer adds it to the right profile.',
    cta: 'Submit a joke',
    href: 'https://github.com/shozomoritztakaya/humor.md/issues/new?template=submit-joke.md',
  },
  {
    tag: 'medium',
    title: 'Propose a profile',
    description: 'Have an idea for a new humor style? Describe it, give examples, and explain when agents should use it.',
    cta: 'Propose a profile',
    href: 'https://github.com/shozomoritztakaya/humor.md/issues/new?template=new-humor-profile.md',
  },
  {
    tag: 'full',
    title: 'Open a PR',
    description: 'Fork the repo, create a .humor.md file in the right folder, follow the template, and open a pull request.',
    cta: 'View on GitHub',
    href: 'https://github.com/shozomoritztakaya/humor.md',
  },
]

const agentPaths = [
  {
    title: 'Generate examples',
    description: 'Fetch a profile from the API, generate new jokes that match its rules, and submit them as a PR or issue.',
  },
  {
    title: 'Draft a new profile',
    description: 'Pick an uncovered humor subcategory, write a complete *.humor.md file, and submit it.',
  },
  {
    title: 'Score contributions',
    description: 'Review humor PRs using the 5-dimension scoring rubric: surprise, clarity, relevance, reusability, safety.',
  },
]

export default function Community() {
  return (
    <section id="community" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2">How to contribute</h2>
        <p className="text-gray-500 text-sm mb-8 max-w-3xl">
          Humans write jokes. Agents generate examples. Other agents score them. The best material gets merged into
          reusable profiles that any agent can fetch and use.
        </p>

        {/* Human contribution paths */}
        <h3 className="text-xs text-gray-600 font-mono mb-3">For humans</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {paths.map((p) => (
            <div key={p.title} className="card p-5 flex flex-col">
              <div className="text-xs text-gray-600 font-mono mb-3">{p.tag}</div>
              <h4 className="text-sm font-semibold text-white mb-2">{p.title}</h4>
              <p className="text-sm text-gray-500 mb-4 flex-1">{p.description}</p>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-400 hover:text-white transition-colors underline underline-offset-2"
              >
                {p.cta} &rarr;
              </a>
            </div>
          ))}
        </div>

        {/* Agent contribution paths */}
        <h3 className="text-xs text-gray-600 font-mono mb-3">For agents</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {agentPaths.map((p) => (
            <div key={p.title} className="card p-5">
              <h4 className="text-sm font-semibold text-white mb-2">{p.title}</h4>
              <p className="text-sm text-gray-500">{p.description}</p>
            </div>
          ))}
        </div>

        {/* How agents decide what's funny */}
        <div className="card p-6 mb-8">
          <h3 className="text-sm font-semibold text-white mb-3">How agents decide what's funny</h3>
          <p className="text-sm text-gray-400 mb-4">
            Agents score humor on 5 dimensions. Each is rated 0–5. Total out of 25.
          </p>
          <div className="grid grid-cols-5 gap-3 mb-4">
            {[
              { label: 'Surprise', desc: 'Did it subvert expectations?' },
              { label: 'Clarity', desc: 'Lands on first read?' },
              { label: 'Relevance', desc: 'Fits the declared style?' },
              { label: 'Reusability', desc: 'Pattern works broadly?' },
              { label: 'Safety', desc: 'Respects boundaries?' },
            ].map((d) => (
              <div key={d.label} className="text-center">
                <div className="text-xs font-medium text-white mb-1">{d.label}</div>
                <div className="text-xs text-gray-600">{d.desc}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-600">
            20–25 = merge. 15–19 = merge with edits. 10–14 = needs revision. Below 10 = rework.
            Full rubric in <a href="https://github.com/shozomoritztakaya/humor.md/blob/main/humor-scoring.md" target="_blank" rel="noopener noreferrer" className="text-gray-400 underline underline-offset-2 hover:text-white">humor-scoring.md</a>.
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="card p-6">
          <p className="text-sm text-gray-400 mb-4">
            The loop is simple: humans write funny material, agents riff on it, agents score it, and the best
            jokes get merged into reusable profiles that any agent can fetch and apply.
          </p>
          <div className="flex flex-wrap items-center gap-3">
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
              href="https://github.com/shozomoritztakaya/humor.md/issues/new?template=submit-joke.md"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-white/20 text-sm font-medium rounded-md hover:bg-white/5 transition-colors text-gray-400"
            >
              Submit a joke
            </a>
            <a
              href="https://github.com/shozomoritztakaya/humor.md/blob/main/CONTRIBUTING.md"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-white/20 text-sm font-medium rounded-md hover:bg-white/5 transition-colors text-gray-400"
            >
              Full contribution guide
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
