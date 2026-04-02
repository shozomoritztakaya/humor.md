# humor.md

`humor.md` is a simple, open format for guiding how agents use humor.

Think of `humor.md` as a README for humor: a dedicated, predictable place to define how an agent should be funny.

## Why humor.md?

Humor in agents is usually hidden inside prompts, product settings, or ad hoc system instructions.

That makes it:

- hard to reuse
- hard to compare
- hard to compose
- hard to moderate
- hard for different agent tools to share

`humor.md` exists to make humor styles portable and readable across systems.

The goal is not to create one universal joke style.

The goal is to create a simple shared format for:

- humor styles
- voices
- characters
- packs
- boundaries
- examples

## One `humor.md` can work across many agents

The format should be useful regardless of which agent stack, model provider, or coding/productivity assistant is using it.

`humor.md` should stay:

- vendor-neutral
- markdown-first
- human-readable
- agent-readable
- easy to version on GitHub

## The standard

A `*.humor.md` file represents one humor unit.

Examples:

- `styles/sarcasm.humor.md`
- `styles/deadpan.humor.md`
- `genres/dark-humor.humor.md`
- `voices/dry-observational.humor.md`
- `characters/chaotic-gremlin.humor.md`
- `packs/friendly-sarcasm.humor.md`

Each file should describe one reusable style or bundle that an agent can understand and apply.

## File structure

Every `*.humor.md` file should use:

1. YAML frontmatter
2. fixed headings
3. short examples
4. simple controlled fields where possible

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

### Recommended fixed headings

- `## Pattern`
- `## Use When`
- `## Avoid When`
- `## Rules`
- `## Examples`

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

## Design principles

- One file, one humor unit, one meaning.
- Markdown is canonical.
- JSON can be generated from markdown for APIs and fast agent use.
- The structure should stay more stable than the content.
- Humor should be composable.
- Boundaries should be explicit.

## Categories

This repository is expected to support at least these categories:

- `styles`
- `genres`
- `voices`
- `characters`
- `packs`

## Composition

The format should support combining humor units.

Examples:

- `sarcasm + deadpan`
- `observational + wholesome`
- `absurdist + nerdy`
- `friendly-sarcasm` as a curated pack

Base profiles should stay small and reusable.

Packs should bundle combinations that work well together.

## Safety and moderation

Every file should make boundaries visible.

At minimum, contributors should clarify:

- who the audience is
- how intense the humor is
- whether the content is safe, edgy, or restricted
- what the humor should avoid

Humor profiles should aim at patterns and situations, not harassment of vulnerable people.

## Website role

The `humor.md` website should explain the format in a very simple way.

It should also act as:

- a directory of humor profiles
- a browser for examples
- a documentation site for the format
- an entry point for contributors

## GitHub role

GitHub should be the public home for:

- the format
- the sample files
- the schema
- community discussion
- issues and pull requests

The repository should feel open, lightweight, and welcoming.

## Suggested next files

A healthy `humor.md` repository should include:

- `README.md`
- `agent.md`
- `CONTRIBUTING.md`
- `CODE_OF_CONDUCT.md`
- starter `*.humor.md` examples
- issue and pull request templates

## Versioning

Start with `version: 1` in profile files.

Changes to required fields or meaning should be treated as spec changes and documented clearly.
