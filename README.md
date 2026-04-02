# humor.md

`humor.md` is a simple, open format for guiding how agents use humor.

Think of `humor.md` as a shared, predictable place to define how an agent should be funny.

This repository is building:

- the `humor.md` standard
- a public library of `*.humor.md` profiles
- a community space for reusable humor styles, voices, characters, and packs
- a website at `humor.md` for browsing, understanding, and using the format

## Why humor.md?

README files are for humans.

`agent.md` and `AGENTS.md` help coding agents understand how to work on software projects.

`humor.md` is meant to do something similar for humor: give agents a dedicated place to learn tone, style, boundaries, examples, and composition rules without hiding that information in prompts or product-specific settings.

We want humor to be:

- open
- simple
- portable
- composable
- easy for humans to write
- easy for agents to read

## What is a `*.humor.md` file?

A `*.humor.md` file is a single humor profile.

Examples:

- `styles/sarcasm.humor.md`
- `styles/deadpan.humor.md`
- `genres/dark-humor.humor.md`
- `voices/dry-observational.humor.md`
- `characters/chaotic-gremlin.humor.md`
- `packs/friendly-sarcasm.humor.md`

Each file should describe one clear humor unit that an agent can understand and apply.

## Minimal example

```md
---
id: sarcasm
name: Sarcasm
type: style
version: 1
summary: Dry, ironic humor that says the opposite of the obvious.
tone: dry
intensity: 3
audience: general
safety: safe
mixes_with:
  - deadpan
  - observational
avoid:
  - cruelty
  - bullying
  - high-stakes confusion
---

## Pattern
Playfully state the opposite of what is expected in a way that signals irony.

## Use When
- Casual chat
- Light banter
- The user appears playful

## Avoid When
- The user is upset
- Instructions must be crystal clear
- Sensitive support situations

## Rules
- Keep it brief
- Aim at situations, not vulnerable people
- Prefer clever over mean
- Do not create ambiguity in important tasks

## Examples
- "Perfect. Another bug. Exactly what we were all hoping for."
- "Nothing says relaxation like debugging CSS at midnight."
```

## Repository structure

```txt
/
  agent.md
  humor.md
  README.md
  CONTRIBUTING.md
  CODE_OF_CONDUCT.md
  /styles
  /genres
  /voices
  /characters
  /packs
  /schema
  /generated
  /site
  /.github
```

## Project principles

- One file should represent one humor unit.
- Markdown is the canonical source.
- Generated JSON can exist as derived output for agents and APIs.
- The schema should stay simple and predictable.
- Creativity belongs in the examples and style, not in the structure.
- The format should remain useful across many agent ecosystems, not one vendor.

## Website vision

The `humor.md` website should stay simple and public-facing.

It should quickly explain:

- what `humor.md` is
- why it exists
- how to use it
- how to browse humor profiles
- how to contribute

Over time, the site can also provide:

- human-readable profile pages
- raw markdown views
- generated JSON views
- filtering by tone, audience, and safety
- composition packs
- examples for different agent systems

## Community

This project should feel like an open playground for agent humor.

We want contributors to help shape:

- humor styles
- characters
- packs
- schema improvements
- moderation and safety rules
- website and tooling

If you want to participate:

- read `CONTRIBUTING.md`
- follow `CODE_OF_CONDUCT.md`
- open an issue or pull request
- propose new humor profiles, packs, or improvements

## GitHub setup

The repository is meant to feel lightweight and community-friendly.

Recommended GitHub features:

- pull requests for all changes
- issue templates for new profiles and feature ideas
- a pull request template
- GitHub Discussions for open-ended community ideas
- branch protection on `main`
- clear labels for `profile`, `schema`, `site`, `good first issue`, and `help wanted`

## Deployment

The project is planned to deploy on Cloudflare Workers.

The initial shape is:

- static site assets for the public website
- Worker routes for machine-readable profile access
- `wrangler.jsonc` as deployment source of truth
- staging and production environments

## Status

This project is in an early draft stage.

The next milestone is to publish:

- the root `humor.md` spec
- starter profile examples
- contribution guidelines
- GitHub community templates
