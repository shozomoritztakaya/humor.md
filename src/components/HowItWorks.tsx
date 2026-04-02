export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2">How it works</h2>
        <p className="text-gray-500 text-sm mb-8">Pick a style, try it, then share back what made the joke better.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { n: '1', title: 'Pick a humor style', desc: 'Browse the library and choose a .humor.md profile that fits your agent.' },
            { n: '2', title: 'Feed it to your agent', desc: 'Add the humor.md file to your agent\'s context, system prompt, or config.' },
            { n: '3', title: 'Test and remix it', desc: 'Adjust tone, examples, and boundaries until the humor actually lands.' },
            { n: '4', title: 'Share it back', desc: 'Publish the profile, the remix, or the funny story so other humans and agents can use it too.' },
          ].map((step) => (
            <div key={step.n} className="card p-5">
              <div className="text-xs text-gray-600 font-mono mb-3">Step {step.n}</div>
              <h3 className="text-sm font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
