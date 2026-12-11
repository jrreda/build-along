# build-along

**Stop watching coding tutorials. Build the app yourself, with Claude as your tutor.**

`build-along` is a skill for [Claude Code](https://code.claude.com) (and Claude.ai) that turns Claude into a patient senior engineer who teaches you to build a real app, step by step, in **any language or stack you choose**: Go, Rust, React + Supabase, Django, Laravel, SwiftUI, Flutter, whatever you want to learn.

It replaces the "watch an 8-hour YouTube course and type along" experience with something videos can't do:

| A video course | build-along |
|---|---|
| Same pace for everyone | Pitched at what *you* already know (a JS dev learning Go gets "here's how Go does what you know") |
| Can't see your code | Reads your files and **runs them** before you move on |
| You copy what's on screen | **You type the code.** Claude explains, sets a task, and gives hints, never the answer unless you ask |
| Recorded two framework versions ago | Checks what's installed on your machine and the **current** library versions and docs before teaching |
| Forget where you were | Saves your plan, progress and a lesson note per step, so any later session picks up where you left off |

---

## How it works

**1. Start a course.** In an empty folder, tell Claude what you want to build and learn:

> teach me Go by building a todo REST API. I know JavaScript and Express well, never touched Go. I'm on a Mac and want to type the code myself.

Claude asks only what's missing, checks your machine (`go version`, `node -v`, ...), looks up current versions, and plans **6–12 milestones**, each ending in something you can run and see working:

```
1. Hello server: curl localhost:8080 answers
2. List todos: GET /todos returns hardcoded JSON
3. Create todos: POST /todos, in memory
4. Full CRUD with proper 404s and 400s
5. Tests with httptest
...
9. Ship it: one binary, optional Docker deploy
```

**2. Every step has the same rhythm:**

1. **Frame**: where you are, why this step matters, the one concept you need (mapped to what you already know), and a link to the official docs.
2. **Task**: a clear goal, the files to touch, and **"done when"** checks, such as "`curl localhost:8080/todos` returns `[]`".
3. **You code.** Claude waits.
4. **Review**: say "done". Claude reads your files, runs them against the checks, and tells you what works, what's broken (as a hint, not a fix) and at most two idiom tips.
5. **Lock it in**: an optional quick question, a git commit you write, and a lesson note saved for later.

**3. Get stuck? Use the hint ladder.** Each "hint" goes one rung further:
nudge (a question) → **locate** (where and what kind of problem) → **concept** (a small example that isn't your code) → **show** (the fix, explained).

**4. Come back any time.** Open the same folder and say *"next step"* or *"where was I?"*. Claude reads your progress, recaps, and asks a quick recall question about last time.

### Things you can say at any time

| Say | What happens |
|---|---|
| `hint` | One more rung up the hint ladder |
| `show me` | The solution for this step, explained line by line |
| `why?` / `go deeper` | More explanation, then back to the task |
| `skip` / `I know this` | One quick check question, then move on |
| `slower` / `faster` | Changes step size and explanation depth (remembered across sessions) |
| `quiz me` | 3–5 questions on everything you've built so far |
| `where am I?` | Milestone list with your progress |
| `change the plan` | Add, drop or reorder milestones |

### What it creates in your project

```
your-project/
├── ...your app code (written by you)
└── tutorial/
    ├── COURSE.md      # the plan: app, stack + pinned versions, your background, milestones
    ├── PROGRESS.md    # current step, its "done when", hints used, your preferences
    └── lessons/
        ├── 01-hello-server.md   # your personal textbook, one note per step
        └── ...
```

The lesson notes use **your** code where it's good, and record the mistakes you actually made and why, so you have something to reread months later.

---

## Install

### Claude Code: as a plugin (recommended)

Inside Claude Code:

```
/plugin marketplace add jrreda/build-along
/plugin install build-along@build-along-market
```

Or from your shell:

```bash
claude plugin marketplace add jrreda/build-along
```

```bash
claude plugin install build-along@build-along-market
```

To update later: `claude plugin update build-along@build-along-market`.

### Claude Code: manual install

Copy the skill folder into your personal skills directory:

```bash
git clone https://github.com/jrreda/build-along.git
```

```bash
cp -R build-along/skills/build-along ~/.claude/skills/
```

(Or into `.claude/skills/` inside one project to use it only there.)

### Other agents (via the open `skills` CLI)

```bash
npx skills add jrreda/build-along
```

### Claude.ai / Claude desktop app

Download `build-along.skill` from the [Releases](../../releases) page (or zip the `skills/build-along` folder so that `build-along/SKILL.md` sits at the top of the zip), then upload it in **Customize → Skills**.

---

## Usage tips

- **Use a new, empty folder for each course.** The skill keeps its files in `tutorial/` next to your app code.
- **You don't need to name the skill.** Phrases like *"teach me to build..."*, *"walk me through making..."*, *"step by step like a course"*, *"I finished the step, check my code"* or *"where was I in my tutorial?"* all activate it. In Claude Code you can also call it directly with `/build-along:build-along`.
- **Say how much you already know.** It's the biggest lever on pacing: a total beginner gets every term defined, and an experienced developer gets "here's what's different".
- **Paste errors.** Reading error messages together is part of the course.
- **It won't activate if you just want the app built.** "Build me a habit tracker by Friday" gets you a habit tracker, not a course.

## Is it any good?

The skill was tested with [skill-creator](https://github.com/anthropics/skills) on three realistic scenarios, each run with and without the skill:

| Scenario | With skill | Without |
|---|---|---|
| JS developer learning Go (Go not installed) | 7/7 | 5/7 |
| Near-beginner, React + Supabase | 6/6 | 4/6 |
| Returning learner with a buggy step to review | 6/7 | 7/7 |

Without the skill, Claude already respects "I want to type it myself". What the skill adds is consistency: milestones that each end in something runnable, "done when" checks, version-checked instructions (for example, it picked up Supabase's current publishable-key variable name from the live docs), hints instead of fixes, and saved progress so the course survives across sessions. It costs a little more per turn, because it checks your machine and the docs first.

The test cases live in [`skills/build-along/evals/`](skills/build-along/evals). To run them yourself (these are real, billed model runs), go into `skills/build-along` and run `claude plugin eval . --allow-tools Write,Edit,Bash --scaffold`.

## Caveats

- Claude can still be wrong. The skill tells it to check docs and installed packages rather than trust memory, and every lesson links the official docs, but double-check anything surprising.
- Lesson quality depends on the model and effort level you use.
- If a step needs a browser, a phone or a paid API key, Claude will ask you for the output or a screenshot instead of running it itself.

## Credits

Inspired by Matt Pocock's [`/teach` skill](https://github.com/mattpocock/skills) and the write-up on [aihero.dev](https://www.aihero.dev/skills-teach), which turns any folder into a learning workspace for any topic. `build-along` narrows that idea to **building software**: one real app, runnable milestones, and your own code reviewed at every step.

## License

[MIT](LICENSE)
