# Course: Notes API in plain Node.js

## What we're building
A small JSON API for notes, using only Node's built-in modules (no Express), so the learner sees what frameworks do under the hood. Ends with persistence to a JSON file, tests with node:test, and a tiny HTML client.

## Stack (verified 2026-12-01)
| Tool | Version | Why |
|---|---|---|
| Node.js | 22.x (installed) | runtime, built-in http and test modules |
| curl | system | testing endpoints by hand |

## Learner
- Background: Python scripting for data analysis (pandas); some HTML. New to JavaScript and to web servers.
- Goal: understand how web backends work before picking up a framework.
- Pace: default

## Milestones
1. **Hello server**: `curl localhost:3000` answers. *Concepts: node:http, request/response, ports*
   - 1.1 Create the server
   - 1.2 Route on method and URL
2. **Notes in memory**: list and create notes. *Concepts: JSON, request bodies, streams/events, status codes*
   - 2.1 POST /notes creates a note in memory
   - 2.2 Validate input and return 400 on bad JSON
3. **Read, update, delete one note**: *Concepts: path params, 404s*
4. **Persist to a JSON file**: *Concepts: fs/promises, async/await*
5. **Tests**: *Concepts: node:test, assert, starting a server in tests*
6. **Tiny HTML client**: *Concepts: fetch, CORS*

## Official docs
- https://nodejs.org/api/http.html
- https://nodejs.org/api/stream.html
