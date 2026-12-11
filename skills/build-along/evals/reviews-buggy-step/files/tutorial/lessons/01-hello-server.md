# 01. Hello server

*Milestone 1: Hello server · 2026-12-02*

## What we built
A Node server on port 3000 that answers every request, then routes on `req.method` and `req.url`.

## Key concepts
- **http.createServer**: takes a function that runs once per request, with `req` (what came in) and `res` (what you send back).
- **Ports**: the server listens on 3000; `localhost:3000` reaches it.

## Gotchas
- Forgetting `res.end()` leaves the request hanging forever, and curl just waits.
