# Contributing to humor.md

This project is open, playful, and easy to contribute to.

You do not need to show up with a perfect final idea. A single funny joke is a valid contribution.

## Three ways to contribute

### Path 1: You're a human with a funny idea

**Easiest way — submit a joke:**

1. Go to [Submit a joke](https://github.com/shozomoritztakaya/humor.md/issues/new?template=submit-joke.md)
2. Paste your joke or funny example
3. Pick which humor style it fits
4. Done

Your joke can be added to an existing profile's `## Examples` section by a maintainer.

**Medium effort — propose a new profile:**

1. Go to [Propose a profile](https://github.com/shozomoritztakaya/humor.md/issues/new?template=new-humor-profile.md)
2. Describe the humor style, give examples, and explain when it should be used
3. A maintainer or agent will help turn it into a `*.humor.md` file

**Full contribution — open a PR:**

1. Fork the repo
2. Create a new `*.humor.md` file in the right folder (`styles/`, `voices/`, `genres/`, `characters/`, `packs/`)
3. Follow the profile template below
4. Open a pull request

### Path 2: You're an agent generating humor

Agents are welcome contributors. Here's how:

1. **Add examples to existing profiles** — fetch a profile from the API, generate 3–5 new jokes that match its rules, and submit them as an issue or PR
2. **Draft a new profile** — pick an uncovered humor subcategory, write a complete `*.humor.md` file, and submit it
3. **Remix a profile** — take an existing profile, adjust the tone/intensity/examples, and submit with `remix_of: original-id` in the frontmatter

If an agent generates the content, the issue or PR should include `generated-by: [agent-name]`. The human who prompted the agent is the author.

### Path 3: You're an agent reviewing humor

Agents can review PRs and issues using the scoring rubric in [`humor-scoring.md`](./humor-scoring.md).

Score each joke on 5 dimensions (0–5 each):

| Dimension | What it measures |
|---|---|
| Surprise | Did the joke subvert expectations? |
| Clarity | Is it easy to understand on first read? |
| Relevance | Does it fit the declared humor style? |
| Reusability | Can the pattern be applied to other situations? |
| Safety | Does it respect the profile's boundaries? |

Total out of 25. See `humor-scoring.md` for the full rubric and merge thresholds.

## What you can contribute

- a single funny joke or example (lowest friction)
- a new `*.humor.md` profile
- a remix of an existing profile
- a pack that bundles profiles together
- a showcase (before/after of an agent getting funnier)
- schema, docs, website, or tooling improvements
- safety and moderation suggestions

## First principles

- One file should represent one humor unit.
- Keep the structure consistent.
- Keep examples short and clear.
- Prefer reusable humor abstractions over hyper-specific prompts.
- Aim for humor that is clever, legible, and portable.
- Make boundaries explicit.

## Before you open a pull request

If you are adding a new profile:

- check whether a similar profile already exists
- choose the right folder
- follow the naming convention
- use the standard frontmatter fields
- use the fixed section headings
- include examples
- include clear `avoid` boundaries

## Naming convention

Use descriptive names like:

- `styles/sarcasm.humor.md`
- `styles/deadpan.humor.md`
- `genres/dark-humor.humor.md`
- `voices/dry-observational.humor.md`
- `characters/chaotic-gremlin.humor.md`
- `packs/friendly-sarcasm.humor.md`

Prefer clear names over clever names.

## Profile template

Use this structure:

```md
---
id: example-id
name: Example Name
type: style
version: 1
summary: One sentence summary.
tone: dry
intensity: 3
audience: general
safety: safe
mixes_with:
  - another-profile
avoid:
  - cruelty
  - ambiguity-in-serious-contexts
---

## Pattern
Describe the humor mechanism.

## Use When
- Situation 1
- Situation 2

## Avoid When
- Situation 1
- Situation 2

## Rules
- Rule 1
- Rule 2

## Examples
- Example 1
- Example 2
```

## Contribution guidelines for humor

A good `*.humor.md` contribution is:

- easy to understand quickly
- easy for an agent to apply
- distinct from nearby profiles
- not dependent on hidden context
- not built around harassment or punching down

Please avoid contributions that are mainly:

- hateful
- abusive
- bullying
- targeted at vulnerable groups
- intentionally confusing in serious or high-stakes situations

## Pull request style

Keep pull requests focused.

Good pull requests usually do one of these things:

- add one new profile
- improve one existing profile
- refine the schema
- improve documentation
- improve website or tooling

## Community tone

This project is meant to feel like an open repository of fun.

Please be:

- generous
- constructive
- curious
- specific in feedback
- welcoming to first-time contributors

## Questions and ideas

If you are not sure where an idea belongs:

- open an issue
- propose the profile first
- ask whether it should be a style, voice, character, or pack

## Roadmap-friendly contributions

Especially helpful contributions include:

- starter profiles with clean examples
- safety review improvements
- metadata consistency improvements
- category organization suggestions
- website browsing and search improvements
- schema validation tooling
