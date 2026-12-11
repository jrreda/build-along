# Tutorial file formats

All tutorial files live in `tutorial/` at the project root, so the app's own source stays clean and the learner has one place to look back at.

```
tutorial/
├── COURSE.md      # the plan: what we're building, with what, for whom
├── PROGRESS.md    # where the learner is, and how they like to learn
└── lessons/
    ├── 01-hello-server.md
    ├── 02-list-todos.md
    └── ...
```

## COURSE.md

Written once at the start; updated only when the plan changes (and note the change in PROGRESS.md).

```markdown
# Course: <App name> in <Stack>

## What we're building
<2–3 sentences: the app, its core feature, what "done" looks like.>

## Stack (verified <YYYY-MM-DD>)
| Tool | Version | Why |
|---|---|---|
| Go | 1.23.4 (installed) | language |
| chi | v5.1.0 | small router, close to net/http |
| SQLite via modernc.org/sqlite | v1.34.x | no CGO, zero setup |

## Learner
- Background: <e.g. 3 years JavaScript/React; never used a typed compiled language>
- Goal: <e.g. backend job; wants to understand concurrency>
- Pace: <default | slower | faster>

## Milestones
1. **Hello server**: `curl localhost:8080` answers. *Concepts: modules, main package, net/http*
   - 1.1 Install Go and init the module
   - 1.2 First handler
2. **List todos**: GET /todos returns hardcoded JSON. *Concepts: structs, JSON tags, encoding/json*
   - 2.1 ...
...

## Official docs
- <link to the language docs>
- <link to framework docs>
```

## PROGRESS.md

Updated at the end of every step. It's the memory between sessions, so keep it accurate and concise.

```markdown
# Progress

**Current**: Milestone 3, step 2: Insert todos into SQLite
**Status**: in progress | awaiting review | done
**Last session**: <YYYY-MM-DD>

## Current task
- Goal: <one line>
- Files: <paths>
- Done when: <acceptance criteria, verbatim from what you gave the learner>
- Hints given so far: <0–4, and what they were>

## Completed
- [x] 1.1 Install Go and init module (2026-12-01)
- [x] 1.2 First handler (2026-12-01)
- [x] 2.1 Todo struct + hardcoded list (2026-12-02), skipped (already knew structs)
...

## Learner notes
- Preferences: <e.g. "prefers shorter explanations", "wants idiomatic-Go comments">
- Strong at: <...>
- Struggled with: <e.g. pointer vs value receivers (2.2), needed rung-3 hint>
- Revisit: <concepts worth a retrieval question next session>
```

## Lesson notes: `lessons/NN-slug.md`

One per completed step (or per milestone for very small steps). Written *after* the step works, for the learner rereading it months later. Use their real code where it's good; where it isn't, show the corrected version and say what changed.

```markdown
# NN. <Step title>

*Milestone X: <name> · <YYYY-MM-DD>*

## What we built
<1–3 sentences, concrete.>

## Key concepts
- **<Concept>**: <one or two sentence explanation in plain language>
- ...

## The code
```<lang>
<the essential snippet, their version, trimmed to what matters>
```
<A line or two on how it works.>

## Gotchas
- <The mistake they actually made and why it happened, e.g. "Read the body before checking the method, so GET requests crashed">
- <A common trap they avoided but should know about>

## Check yourself
- <1–2 retrieval questions, answers hidden in a <details> block>

## Go further
- [<Official doc page>](<url>)
```
