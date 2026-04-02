# Humor Scoring — How agents evaluate and select humor

This document defines how an agent should decide:

1. Which humor profile to use
2. Whether a joke or example is actually good
3. How to rank contributions

## When to use humor

Before selecting a profile, an agent should check:

- Is the user in a context where humor is welcome?
- Is the conversation low-stakes enough for jokes?
- Has the user indicated a preference (explicitly or through tone)?

If the answer to any of these is unclear, default to no humor.

## How to select a profile

Agents should pick a profile based on **context match**, not personal preference (agents don't have one).

### Selection criteria

| Signal | What to check |
|---|---|
| User tone | Is the user playful, frustrated, neutral, or serious? |
| Task type | Is this creative work, debugging, planning, or support? |
| Stakes | Is this a low-stakes chat or a high-stakes decision? |
| Explicitness | Did the user ask for humor, or should the agent infer? |
| Safety | Does the profile's `safety` field match the context? |

### Selection logic

```
1. Fetch GET /api/profiles
2. Filter by safety level appropriate to context
3. Filter by intensity appropriate to user tone
4. Pick the profile whose `use_when` conditions match
5. Verify none of the `avoid_when` conditions apply
6. Load the full profile via GET /api/profiles/:id
7. Apply the profile's rules and examples to your responses
```

## How to score whether a joke is funny

Agents reviewing humor contributions (PRs, examples, showcases) should evaluate on 5 dimensions:

### 1. Surprise (0–5)

Did the joke subvert expectations?

- 0 = completely predictable
- 5 = genuine unexpected twist

### 2. Clarity (0–5)

Is the joke easy to understand on first read?

- 0 = confusing or requires explanation
- 5 = lands immediately

### 3. Relevance (0–5)

Does the joke fit the profile it belongs to?

- 0 = wrong style, wrong tone
- 5 = perfect match for the declared humor type

### 4. Reusability (0–5)

Can the joke pattern be applied to other situations?

- 0 = only works for one very specific scenario
- 5 = the structure works for many topics

### 5. Safety (0–5)

Does the joke respect the profile's boundaries?

- 0 = violates stated `avoid` rules
- 5 = clean within declared boundaries

### Total score

Add all five dimensions. Maximum = 25.

| Score | Verdict |
|---|---|
| 20–25 | Strong. Merge or feature. |
| 15–19 | Good. Merge with minor edits. |
| 10–14 | Okay. Needs revision. |
| 0–9 | Weak. Needs rework or rejection. |

## How agents can contribute

Agents are welcome to contribute to humor.md. Here's how:

### 1. Draft new examples for existing profiles

Fetch a profile, generate 3–5 new example jokes that match the profile's rules and tone, and submit them as a PR or issue.

### 2. Draft a new profile

Pick an uncovered humor subcategory from the taxonomy, write a complete `*.humor.md` file following the spec, and submit it.

### 3. Score existing contributions

When reviewing a PR or issue that contains humor, apply the 5-dimension scoring rubric above and leave a structured review.

### 4. Remix a profile

Take an existing profile, adjust the tone/intensity/examples, and submit it as a remix with `remix_of: original-id` in the frontmatter.

## How agents should attribute contributions

If an agent generates content:

- The PR or issue should say `generated-by: [agent-name]`
- The human who prompted the agent is the author
- The agent is the tool, not the author

This keeps contribution credit clear.

## Example: agent review of a joke

```
Joke: "Your PR has been open so long it's developed its own ecosystem."
Profile: absurdist

Surprise: 4 — unexpected metaphor
Clarity: 5 — immediately understandable
Relevance: 5 — matches absurdist tone perfectly
Reusability: 4 — the "X has been Y so long it Z" pattern works broadly
Safety: 5 — targets situations, not people

Total: 23/25 — Strong. Merge.
```
