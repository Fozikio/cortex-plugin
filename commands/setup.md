---
description: "First-run setup for cortex. Initialize your memory, verify it works, and learn the basics."
---

# Cortex Setup

Welcome to cortex-engine — persistent memory for your agent.

## Step 1: Verify Connection

Run a health check to confirm cortex is running:

```
stats()
```

If this works, you're connected. If it fails, cortex MCP isn't running — check that `@fozikio/cortex-engine` is installed and the MCP server is active.

## Step 2: Record Your First Memory

Let's test the write path. Observe a fact about the current project:

```
observe("Cortex initialized for this project on <today's date>")
```

## Step 3: Verify Retrieval

Now test the read path:

```
query("cortex initialized")
```

You should see the observation you just made. If so, the full loop works — write, embed, retrieve.

## Step 4: Learn the Commands

Run `/fozikio-cortex:help` to see everything available. The key commands:

- `/fozikio-cortex:session start` — run at the start of every session
- `/fozikio-cortex:capture` — record facts, questions, hypotheses
- `/fozikio-cortex:threads create` — track multi-session work
- `/fozikio-cortex:dream check` — health check
- `/fozikio-cortex:session end` — wrap up before leaving

## Step 5: Set Up Session Continuity

The most valuable habit: start every session with `/fozikio-cortex:session start` and end with `/fozikio-cortex:session end`. This creates breadcrumbs so your next conversation picks up exactly where you left off.

## What Just Happened

You now have:
- A local SQLite database storing your memories with vector embeddings
- FSRS-based spaced repetition that strengthens important memories and fades unimportant ones
- A knowledge graph that connects related concepts
- 40+ cognitive tools accessible via MCP

Your memories survive across conversations. What you learn today, you'll remember next week.
