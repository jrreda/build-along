# Progress

**Current**: Milestone 2, step 1: POST /notes creates a note in memory
**Status**: in progress
**Last session**: 2026-12-04

## Current task
- Goal: Add a POST /notes route that reads a JSON body like {"text": "hi"}, creates a note with the next id, stores it in the `notes` array, and returns it.
- Files: server.js
- Done when:
  - `curl -i -X POST localhost:3000/notes -H 'Content-Type: application/json' -d '{"text":"hi"}'` returns status **201** and a body like `{"id":2,"text":"hi"}`
  - `curl localhost:3000/notes` then includes the new note
- Hints given so far: 0

## Completed
- [x] 1.1 Create the server (2026-12-02)
- [x] 1.2 Route on method and URL (2026-12-02)
- [x] 2.0 GET /notes returns the hardcoded list (2026-12-04)

## Learner notes
- Preferences: likes comparisons to Python
- Strong at: reading docs
- Struggled with: arrow function syntax at first (1.1)
- Revisit: what `res.end()` does vs `res.write()`
