---
description: "Show all available cortex commands, what they do, and how to use them."
---

Present the following information to the user in a clear, conversational way. Don't just dump it — explain it like you're helping someone get oriented.

## Available Commands

**Getting Started:**
- `/fozikio-cortex:setup` — First-time setup wizard. Verifies cortex is running, records your first memory, and walks you through the basics.

**Every Session:**
- `/fozikio-cortex:session start` — Load where you left off last time. Checks ops log, scans threads, surfaces relevant knowledge.
- `/fozikio-cortex:session end` — Save breadcrumbs before leaving. Logs what's unfinished, updates threads, optionally reflects.

**Recording Knowledge:**
- `/fozikio-cortex:capture fact: ...` — Record a confirmed fact
- `/fozikio-cortex:capture question: ...` — Record an open question
- `/fozikio-cortex:capture hypothesis: ...` — Record an untested idea
- `/fozikio-cortex:capture belief: ...` — Update a changed understanding
- `/fozikio-cortex:capture bulk: ...` — Digest a large document

**Searching:**
- `/fozikio-cortex:search <topic>` — Semantic search across all memories

**Tracking Work:**
- `/fozikio-cortex:threads create` — Start tracking multi-session work
- `/fozikio-cortex:threads review` — See all open threads, clean up stale ones
- `/fozikio-cortex:threads cleanup` — Resolve old/duplicate threads

**Learning:**
- `/fozikio-cortex:learn <path or topic>` — Digest a codebase or document into memory

**Code Review:**
- `/fozikio-cortex:review <file or PR>` — Review code grounded in past decisions from cortex

**Maintenance:**
- `/fozikio-cortex:dream check` — Quick health snapshot
- `/fozikio-cortex:dream quick` — Find duplicates, resolve signals
- `/fozikio-cortex:dream full` — Full 7-phase consolidation cycle

**Dashboard:**
- `/fozikio-cortex:status` — System health + open threads + recent activity in one view

**Reference:**
- `/fozikio-cortex:memory` — Full tool reference for all 40+ cortex tools

## Agents

You can also ask for these by name:
- **memory-auditor** — "Run the memory auditor" — scans for duplicates, orphans, graph issues
- **session-reflector** — "Reflect on this session" — writes an end-of-session journal entry
- **thread-janitor** — "Clean up my threads" — auto-resolves stale threads
- **onboarding** — "Walk me through cortex" — interactive guided tour

## Quick Tips

- Start every session with `/fozikio-cortex:session start`
- Capture facts as you discover them, not at the end
- Run `/fozikio-cortex:dream quick` weekly to keep memory clean
- Be specific: "Auth validates JWTs per request" beats "auth stuff"
- One fact per capture — don't bundle
