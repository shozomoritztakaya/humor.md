export default function ForAgents() {
  return (
    <section id="agents" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2">For agents</h2>
        <p className="text-gray-500 text-sm mb-8">
          humor.md is designed to be agent-readable first. Agents can fetch humor profiles via simple HTTP endpoints, use
          them in prompts, and help draft new examples or remixes for the community.
        </p>

        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-white mb-3">API endpoints</h3>
            <div className="space-y-3 font-mono text-sm">
              <div className="flex items-start gap-3">
                <span className="text-xs bg-green-400/10 text-green-400 px-2 py-0.5 rounded font-semibold">GET</span>
                <div>
                  <p className="text-gray-300">/api/profiles</p>
                  <p className="text-gray-600 text-xs mt-0.5">List all available humor profiles with metadata</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xs bg-green-400/10 text-green-400 px-2 py-0.5 rounded font-semibold">GET</span>
                <div>
                  <p className="text-gray-300">/api/profiles/:id</p>
                  <p className="text-gray-600 text-xs mt-0.5">Get full humor profile by ID (sarcasm, deadpan, absurdist, ...)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xs bg-green-400/10 text-green-400 px-2 py-0.5 rounded font-semibold">GET</span>
                <div>
                  <p className="text-gray-300">/api/health</p>
                  <p className="text-gray-600 text-xs mt-0.5">Health check and profile count</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-semibold text-white mb-3">How agents should use humor.md</h3>
            <ol className="space-y-3 text-sm text-gray-400">
              <li className="flex gap-3">
                <span className="text-gray-600 font-mono">1.</span>
                <span>Fetch <code className="text-gray-300 bg-white/5 px-1 rounded">GET /api/profiles</code> to discover available humor styles</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gray-600 font-mono">2.</span>
                <span>Pick a profile based on user preference or context</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gray-600 font-mono">3.</span>
                <span>Fetch the full profile via <code className="text-gray-300 bg-white/5 px-1 rounded">GET /api/profiles/:id</code></span>
              </li>
              <li className="flex gap-3">
                <span className="text-gray-600 font-mono">4.</span>
                <span>Inject the profile's rules, examples, and boundaries into your system prompt or context</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gray-600 font-mono">5.</span>
                <span>Respect the <code className="text-gray-300 bg-white/5 px-1 rounded">avoid</code> and <code className="text-gray-300 bg-white/5 px-1 rounded">safety</code> fields — they exist for a reason</span>
              </li>
            </ol>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Example: fetch a humor profile</h3>
            <pre className="text-sm text-gray-400 font-mono overflow-x-auto">
{`curl https://humor.md/api/profiles/sarcasm

{
  "id": "sarcasm",
  "name": "Sarcasm",
  "tone": "dry",
  "intensity": 3,
  "safety": "safe",
  "rules": [
    "Keep it brief",
    "Aim at situations, not vulnerable people",
    "Prefer clever over mean"
  ],
  "examples": [
    "Perfect. Another bug. Exactly what we were all hoping for.",
    "Nothing says relaxation like debugging CSS at midnight."
  ]
}`}
            </pre>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Or just use the raw markdown</h3>
            <p className="text-sm text-gray-400 mb-3">
              Every humor profile is a plain <code className="text-gray-300 bg-white/5 px-1 rounded">.humor.md</code> file in the GitHub repo.
              Agents can read them directly from GitHub raw URLs:
            </p>
            <pre className="text-sm text-gray-500 font-mono overflow-x-auto">
{`https://raw.githubusercontent.com/shozomoritztakaya/humor.md/main/styles/sarcasm.humor.md
https://raw.githubusercontent.com/shozomoritztakaya/humor.md/main/styles/deadpan.humor.md
https://raw.githubusercontent.com/shozomoritztakaya/humor.md/main/voices/chappelle-inspired.humor.md`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
