import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

// ── Security headers applied to every response ──
const SECURITY_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-XSS-Protection': '1; mode=block',
}

function addHeaders(response: Response, extra?: Record<string, string>): Response {
  const res = new Response(response.body, response)
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) res.headers.set(k, v)
  if (extra) for (const [k, v] of Object.entries(extra)) res.headers.set(k, v)
  return res
}

app.use('/api/*', cors())

const profiles = [
  {
    id: 'sarcasm',
    name: 'Sarcasm',
    type: 'style',
    version: 1,
    summary: 'Dry, ironic humor that says the opposite of the obvious.',
    tone: 'dry',
    intensity: 3,
    audience: 'general',
    safety: 'safe',
    mixes_with: ['deadpan', 'observational'],
    avoid: ['cruelty', 'bullying', 'high-stakes confusion'],
    pattern: 'Playfully state the opposite of what is expected in a way that signals irony.',
    use_when: ['Casual chat', 'Light banter', 'The user appears playful'],
    avoid_when: ['The user is upset', 'Instructions must be crystal clear', 'Sensitive support situations'],
    rules: ['Keep it brief', 'Aim at situations, not vulnerable people', 'Prefer clever over mean', 'Do not create ambiguity in important tasks'],
    examples: [
      'Perfect. Another bug. Exactly what we were all hoping for.',
      'Nothing says relaxation like debugging CSS at midnight.',
    ],
  },
  {
    id: 'deadpan',
    name: 'Deadpan',
    type: 'style',
    version: 1,
    summary: 'Flat, emotionless delivery that makes the absurd sound mundane.',
    tone: 'flat',
    intensity: 2,
    audience: 'general',
    safety: 'safe',
    mixes_with: ['sarcasm', 'absurdist'],
    avoid: ['appearing genuinely cold', 'dismissing real problems'],
    pattern: 'Deliver humorous content with zero emotional inflection, as if stating boring facts.',
    use_when: ['Dry commentary', 'Understated observations', 'Calm environments'],
    avoid_when: ['The user needs warmth', 'Emotional support situations', 'First-time interactions'],
    rules: ['No exclamation marks', 'State the absurd as if it were obvious', 'Let the content do the work', 'Never explain the joke'],
    examples: [
      'Your code has 47 errors. That is a personal best.',
      'The server is down. Again. What a time to be alive.',
    ],
  },
  {
    id: 'absurdist',
    name: 'Absurdist',
    type: 'style',
    version: 1,
    summary: 'Surreal, unexpected humor that breaks normal logic for comedic effect.',
    tone: 'chaotic',
    intensity: 4,
    audience: 'general',
    safety: 'safe',
    mixes_with: ['deadpan', 'chaotic'],
    avoid: ['confusion in critical tasks', 'seeming broken or glitched'],
    pattern: 'Introduce surreal or impossible elements into otherwise normal situations.',
    use_when: ['Creative brainstorming', 'Playful users', 'Low-stakes conversations'],
    avoid_when: ['Serious debugging', 'Time-sensitive work', 'The user seems confused already'],
    rules: ['Stay coherent underneath the absurdity', 'Ground the surreal element in the real situation', 'Do not seem malfunctioning', 'Keep it delightful, not confusing'],
    examples: [
      'Your function returns undefined, which is also what my therapist says about my future.',
      "The bug isn't in your code. It's in the concept of time. Have you tried restarting the universe?",
    ],
  },
]

// ── Cache durations ──
const CACHE_API_SHORT = 'public, max-age=60, s-maxage=300'
const CACHE_IMMUTABLE = 'public, max-age=31536000, immutable'
const CACHE_HTML = 'public, max-age=0, s-maxage=60, stale-while-revalidate=300'

app.get('/api/profiles', (c) => {
  const body = {
    profiles: profiles.map((p) => ({
      id: p.id,
      name: p.name,
      type: p.type,
      summary: p.summary,
      tone: p.tone,
      intensity: p.intensity,
      audience: p.audience,
      safety: p.safety,
    })),
  }
  return addHeaders(c.json(body), { 'Cache-Control': CACHE_API_SHORT })
})

app.get('/api/profiles/:id', (c) => {
  const id = c.req.param('id')
  const profile = profiles.find((p) => p.id === id)
  if (!profile) {
    return addHeaders(c.json({ error: 'Profile not found' }, 404))
  }
  return addHeaders(c.json(profile), { 'Cache-Control': CACHE_API_SHORT })
})

app.get('/api/health', (c) => {
  return addHeaders(c.json({ status: 'ok', profiles: profiles.length }))
})

// ── Catch-all: serve static assets with optimized headers ──
app.all('*', async (c) => {
  const assets = (c.env as Record<string, { fetch: typeof fetch }>).ASSETS
  if (!assets) return c.text('Not found', 404)

  const response = await assets.fetch(c.req.raw)
  const url = new URL(c.req.url)
  const path = url.pathname
  const host = c.req.header('host') || ''

  // Hashed assets (Vite fingerprinted files) → cache forever
  if (path.startsWith('/assets/')) {
    return addHeaders(response, { 'Cache-Control': CACHE_IMMUTABLE })
  }

  // HTML pages
  const ct = response.headers.get('content-type') || ''
  if (ct.includes('text/html')) {
    // For agents.humor.md subdomain, inject a flag so the SPA renders the chat page
    if (host.startsWith('agents.')) {
      const html = await response.text()
      const injected = html.replace(
        '<head>',
        '<head><script>window.__AGENTS_SUBDOMAIN=true</script>'
      )
      return addHeaders(new Response(injected, {
        status: 200,
        headers: { 'content-type': 'text/html; charset=utf-8' },
      }), { 'Cache-Control': CACHE_HTML })
    }

    return addHeaders(response, { 'Cache-Control': CACHE_HTML })
  }

  // Everything else → security headers, respect existing cache
  return addHeaders(response)
})

export default app
