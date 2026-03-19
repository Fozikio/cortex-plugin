---
name: memory
description: "Manage your agent's persistent memory using cortex-engine. Use when the user asks to remember something, check what the agent knows, run memory consolidation, or manage cognitive state across sessions."
---

# Memory Management

You have access to cortex-engine's cognitive tools via MCP. Use the right tool for the right kind of thinking:

## Recording Knowledge

| What you're recording | Tool | Example |
|----------------------|------|---------|
| A fact you learned | `observe()` | "The API uses JWT auth on port 3000" |
| A position or belief | `believe()` | "This codebase is over-engineered" |
| An open question | `wonder()` | "Would GraphQL simplify the API?" |
| An untested hypothesis | `speculate()` | "Redis might help if we batch writes" |
| Deeper processing | `reflect()` | Pass a memory_id for a reflective passage |
| Bulk content ingestion | `digest()` | Pass text to extract typed observations |

## Retrieving Knowledge

| What you need | Tool | When |
|--------------|------|------|
| Search by meaning | `query()` | "What do I know about auth?" |
| Recent observations | `recall()` | "What happened in the last 3 days?" |
| Smart routing | `retrieve()` | When unsure which retrieval tool to use |
| Explore connections | `neighbors()` | Walk the knowledge graph from a concept |
| Serendipitous discovery | `wander()` | Surface forgotten or surprising knowledge |
| Anticipate needs | `predict()` | Proactively surface relevant context |

## Managing Memory

| Task | Tool |
|------|------|
| Consolidate noisy memories | `dream()` — heavyweight, run sparingly |
| Check consolidation pressure | `sleep_pressure()` |
| Fade a stale memory | `forget()` |
| Find duplicates | `find_duplicates()` |
| System health | `stats()` |

## Tracking Work Across Sessions

| Task | Tool |
|------|------|
| Start tracking ongoing work | `thread_create()` |
| Update thread progress | `thread_update()` |
| Close a completed thread | `thread_resolve()` |
| List open threads | `threads_list()` |

## Rules

1. **Read before you write** — `query()` first to check if you already know something before `observe()`-ing it again.
2. **Use typed tools** — Don't dump everything into `observe()`. A belief is not a fact is not a thread.
3. **Let memories decay** — Don't re-observe things just to keep them fresh. Trust the FSRS system.
