# Designing the course

How to turn "I want to build X in Y" into a sequence of milestones that teach well.

## Contents
- Principles
- Sizing to the learner
- Milestone shape
- Example syllabi (CRUD web app, REST API, CLI tool, mobile app, realtime app)
- Common mistakes

## Principles

**Something works at the end of every milestone.** The learner should be able to run a command and see a result after milestone 1, ideally in the first 15 minutes. Motivation is the scarcest resource in self-directed learning; a visible win each milestone keeps it topped up.

**Vertical slices.** Each milestone adds one user-visible capability, cutting thinly through every layer it needs. "Add a todo" (form → handler → database → list) teaches how the layers connect, which is exactly what tutorials that build "all the models first" fail to show.

**Hardcode first, then make it real.** Return a hardcoded list before reading from a database. Render static HTML before fetching data. This isolates one new concept at a time and gives a working checkpoint in between.

**Concepts follow need.** Introduce a concept the moment the app needs it, not before. Error handling arrives when the first thing can fail; tests arrive when there's logic worth protecting; env vars arrive with the first secret. Each concept then has an obvious "why".

**End shippable.** The last milestones should take it to something they can show: deployed, or at minimum a README and a clean repo. A finished small app beats an unfinished ambitious one.

## Sizing to the learner

| Learner | Step size | Explanations | Milestones |
|---|---|---|---|
| New to programming | 5–10 min, one idea | Define every term on first use; analogies; no assumed vocabulary | 8–12, smaller app |
| Knows another language | 10–20 min | Map to what they know ("Go's `struct` is like a TS interface plus the data"); focus on idioms and what's *different* | 6–10 |
| Knows the language, new framework | 15–25 min | Framework conventions, the "why" behind its structure, where the magic happens | 6–8 |

Undefined jargon was the top complaint about AI-generated lessons: when in doubt, define the term in half a sentence.

## Milestone shape

Each milestone in COURSE.md gets:
- A one-line outcome stated as what the learner can *do or see* ("Todos survive a server restart").
- The concepts it introduces (2–4 bullet words).
- 2–5 steps, each with a one-line goal.

## Example syllabi

These are starting points to adapt, not scripts. Swap tools for the learner's stack.

### CRUD web app (e.g. habit tracker in React + Supabase, Django, Rails, Laravel)
0. Tools installed, project scaffolded, dev server shows a page *(skip if already set up)*
1. Static UI: render a hardcoded list of habits → components, props/templates
2. Interactivity: add a habit in local state → state, events, forms
3. Persistence: save and load from the database → DB client/ORM, schema, async
4. Edit and delete → update patterns, IDs, optimistic vs confirmed UI
5. Auth: sign up and log in; each user sees only their habits → sessions/JWT, row-level security or ownership checks
6. The app's core feature (e.g. streaks): domain logic plus its first tests
7. Polish: loading and error states, validation, empty states
8. Deploy → env vars in production, build step, hosting

### REST/JSON API (e.g. Go, FastAPI, Express, Spring, ASP.NET)
0. Toolchain plus hello-world server responding on a port
1. GET returns a hardcoded list → routing, handlers, JSON encoding
2. POST creates items in memory → request bodies, status codes, validation
3. Persistence (SQLite or Postgres) → DB driver, migrations, SQL or ORM
4. GET-by-id, PUT, DELETE, plus proper 404/400 errors → path params, error handling
5. Tests for the handlers → the language's test runner, test DB or fakes
6. Structure refactor once it hurts → packages/modules, separation of concerns
7. Auth (API key or JWT) → middleware
8. Deploy (container or PaaS) → config, Dockerfile, health check

### CLI tool (e.g. Rust, Go, Python, Node)
1. Prints something; reads args → entry point, args parsing
2. Core action on a file or input → I/O, error handling
3. Subcommands and flags → the CLI library of choice
4. Config file or persistent state → serialization, paths per OS
5. Tests → unit plus an end-to-end run of the binary
6. Package and install it globally → build/release, distribution

### Mobile app (e.g. React Native/Expo, Flutter, SwiftUI)
1. Runs on simulator/device with one screen
2. A list screen with hardcoded data → layout, list rendering
3. Navigation to a detail screen → navigation stack, params
4. Add/edit form → state, input handling, keyboard
5. Local persistence → device storage
6. Remote data / API → fetching, loading and error states
7. Platform polish and a release build

### Realtime app (e.g. chat with WebSockets, Phoenix, Socket.IO)
1. Server and static page
2. One-way: server pushes a message to the page
3. Two-way chat between two browser tabs
4. Rooms/channels → state on the server
5. Persist history
6. Usernames/auth
7. Deploy (sticky sessions or a pub/sub backplane, explained when needed)

## Common mistakes

- **Setup marathon**: three milestones of tooling before anything renders. Collapse setup into milestone 0 and get to a visible result fast.
- **Big-bang steps**: "build the auth system". Break it down until each step has one new idea.
- **Teaching the framework's whole surface**: teach the 20% the app uses. Point to docs for the rest.
- **Outdated scaffolds**: always verify the current create/init command and default project layout before step 0.
- **Ignoring what the learner already knows**: a JS developer learning Go doesn't need loops explained, but does need pointers, error values and goroutines explained carefully.
