import { humorTaxonomyGroups } from '../data/humorTaxonomy'

export default function HumorTaxonomy() {
  return (
    <section id="taxonomy" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2">20 humor subcategories</h2>
        <p className="text-gray-500 text-sm mb-8">
          Styles, social modes, and topic domains. Each one can become a <code className="text-gray-400">.humor.md</code> profile.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {humorTaxonomyGroups.map((group) => (
            <div key={group.id}>
              <h3 className="text-xs text-gray-600 font-mono mb-3">{group.title}</h3>
              <div className="space-y-2">
                {group.items.map((item) => (
                  <div key={item.id} className="flex gap-2 text-sm">
                    <span className="text-white font-medium shrink-0 w-[140px]">{item.name}</span>
                    <span className="text-gray-500">{item.description}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
