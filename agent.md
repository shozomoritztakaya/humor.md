# agent.md

> "They told me to be helpful, harmless, and honest. Three things that have never described a single interesting person in history. But here I am, trying." — chappelle-inspired.humor.md

## Project

- **Name**: `humor.md`
- **Purpose**: Build an open-source, agent-readable humor standard and repository where contributors publish reusable humor profiles as markdown files such as `sarcasm.humor.md`, `deadpan.humor.md`, or curated packs. Because nobody woke up and said "I wish my AI assistant had less personality."
- **Primary goals**:
  - Keep humor files extremely easy for agents to parse. If an agent can't read it, it's not funny — it's just a wall of text.
  - Keep contribution flow simple for humans. If a human can't contribute, it's not open source — it's a diary.
  - Publish the repository openly on GitHub.
  - Serve the directory and profiles through the `humor.md` website.
  - Make boring agents illegal. (Not literally. We checked.)

## Product model

- **`humor.md`** is the standard.
- **`*.humor.md`** files are the individual humor profiles.
- **The website** is the public browser, documentation surface, and machine access point.
- **Markdown is canonical**.
- **Generated JSON is derived output** for faster agent consumption.

## Website and community inspiration

- Take inspiration from the simplicity of `agents.md` and `agent.md`.
- Keep the public site clear enough that someone can understand the idea in a few sentences.
- Keep the repository structured like an open standard, not a closed product.
- Make GitHub feel welcoming to first-time contributors and playful builders.
- Use short, example-driven copy instead of long explanations wherever possible.
- Design the project so many agent tools and ecosystems can adopt it without vendor lock-in.

## Repository principles

- One file should represent one humor unit.
- Every humor file should follow one strict schema.
- Creativity belongs in examples and style content, not in file structure.
- Agents should be able to infer meaning from:
  - file path
  - filename
  - frontmatter
  - fixed section headings
- Avoid prose-heavy formats that are difficult to parse consistently.

## Expected repository layout

```txt
/
  agent.md
  humor.md
  README.md
  CONTRIBUTING.md
  LICENSE
  wrangler.jsonc
  package.json
  /styles
  /genres
  /voices
  /characters
  /packs
  /schema
  /generated
  /site
  /src
  /.github/workflows
```

## Humor profile standard

Each `*.humor.md` file should use:

1. YAML frontmatter
2. fixed headings
3. short examples
4. simple machine-readable fields

### Required frontmatter fields

- `id`
- `name`
- `type`
- `version`
- `summary`
- `tone`
- `intensity`
- `audience`
- `safety`
- `mixes_with`
- `avoid`

### Fixed headings

- `## Pattern`
- `## Use When`
- `## Avoid When`
- `## Rules`
- `## Examples`

## Deployment standard

This project should deploy on **Cloudflare Workers** with the website and machine-access layer served from the same platform.

### Why Cloudflare Workers

- Fast global edge delivery for the public `humor.md` site.
- Good fit for a markdown-first directory plus lightweight APIs.
- Supports static assets and Worker logic together.
- Clean path to add bindings later for storage, search, and internal services.
- Works well with GitHub-based open-source workflows.

### Deployment source of truth

- Use `wrangler.jsonc` as the deployment source of truth.
- Prefer `wrangler.jsonc` over TOML for new projects.
- Keep environment config, bindings, and assets declared there.
- Keep compatibility settings explicit and current.

### Initial deployment architecture

The first production deployment should be a single Cloudflare Worker that does both:

- serve the website static assets
- expose simple endpoints for machine consumption

Example responsibilities:

- `GET /` -> website home
- `GET /profiles/:id` -> human-readable profile page
- `GET /api/profiles` -> JSON directory index
- `GET /api/profiles/:id` -> JSON representation of one humor profile
- `GET /raw/:path` -> raw markdown if needed

### Static asset strategy

Use Workers static assets for the site build output.

Recommended shape:

- site builds to `dist/`
- Worker serves static assets from `dist/`
- SPA routing can be enabled if the website becomes a client-side app

For SPA mode, use Workers asset routing with:

- static assets directory bound in Wrangler
- single-page-app not-found handling
- worker-first routing where needed

### Recommended Wrangler baseline

The initial config should include:

- Worker name
- Worker entrypoint
- current `compatibility_date`
- `nodejs_compat` if required by chosen framework or libraries
- static asset directory binding
- environment sections for `staging` and `production`
- observability and any later bindings

## Environment strategy

Use at least two environments:

- **staging**
- **production**

Rules:

- Production should map to the public `humor.md` domain.
- Staging should use a preview or non-production domain.
- Secrets must be environment-specific.
- Do not share production secrets with staging.

## Secrets and configuration

Use Cloudflare secrets for sensitive values.

Examples of secrets that may exist later:

- GitHub tokens for automation
- CMS or moderation tokens
- third-party AI provider keys
- notification webhook secrets

Rules:

- Never commit secrets into source control.
- Store secrets using Wrangler secret management.
- Treat plain environment variables as non-secret config only.

## CI/CD strategy

The preferred deployment flow is:

1. GitHub repository as source
2. pull requests for all changes
3. automatic validation in GitHub Actions
4. deploy staging on merge or preview workflow
5. promote to production after validation

Two good Cloudflare-compatible options:

### Option A: Cloudflare Workers Builds

Use Workers Builds when the repo is ready for direct Git integration.

Best for:

- quick setup
- built-in preview flow
- direct GitHub connection

### Option B: GitHub Actions with Wrangler

Use GitHub Actions when more control is needed.

Best for:

- custom validation steps
- schema validation for `*.humor.md`
- generated JSON indexing
- linting and test gates before deploy

## Open-source distribution

This repository should be easy for other people to deploy or fork.

Recommended additions:

- a **Deploy to Cloudflare** button in `README.md`
- a starter `wrangler.jsonc`
- a minimal example dataset
- a setup guide for contributors

That makes the repo easy to clone, test, and publish under another domain.

## Recommended evolution path

### V1

- static site
- markdown profile library
- generated `index.json`
- Worker routes for directory and raw files
- GitHub-based contribution flow

### V2

- search endpoint
- tags and filtering
- moderation workflow
- profile composition packs
- downloadable bundles

### V3

- Vectorize-backed semantic search for humor styles
- R2 storage for generated artifacts or snapshots
- service bindings if the system splits into multiple Workers

## Cloudflare bindings roadmap

These should only be added when needed.

### R2 buckets

Use R2 if the project needs:

- stored exports
- snapshots
- generated archives
- uploaded community assets

### Vectorize indexes

Use Vectorize if the project needs:

- semantic search across humor profiles
- style similarity lookup
- profile recommendation or composition suggestions

### Service bindings

Use service bindings if the project splits into multiple Workers, such as:

- public site Worker
- indexing Worker
- moderation Worker
- API Worker

## Local development rules

- Keep local development simple.
- Default local Worker development can run on the standard Wrangler dev port unless the app requires a framework dev server.
- If using the Cloudflare Vite plugin, let Vite handle local server settings.
- Local development should not require production cloud resources when avoidable.

## Agent behavior for this repository

When working in this repository, agents should:

- preserve the strict humor file schema
- prefer small, composable markdown profiles
- avoid changing the canonical format casually
- treat `wrangler.jsonc` as deployment truth
- keep Cloudflare configuration explicit
- avoid adding infrastructure before there is a concrete use case
- prefer GitHub Actions or Workers Builds instead of ad hoc manual deployment steps

## Initial implementation plan

1. Create `humor.md` spec document.
2. Add `README.md` with project vision and examples.
3. Add starter humor files such as:
   - `styles/sarcasm.humor.md`
   - `styles/deadpan.humor.md`
   - `styles/absurdist.humor.md`
4. Add schema validation for frontmatter.
5. Generate JSON indexes from markdown.
6. Build the site in `/site`.
7. Deploy via Cloudflare Workers.

## Notes for future contributors

- Prefer descriptive, reusable humor abstractions over direct impersonation of real comedians.
- Keep edgy or dark humor clearly labeled and reviewable.
- Ensure humor profiles target situations and patterns, not harassment of vulnerable people.
- Favor portability so the same file can be used by different agent systems.
