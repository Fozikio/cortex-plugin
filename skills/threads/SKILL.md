---
name: threads
description: "Manage long-running work across sessions with cortex threads. Create, update, and resolve threads. Use when starting multi-session work, reviewing open threads, or cleaning up stale tracking."
---

# Thread Tracking

Threads track work that spans multiple sessions. They're your long-running memory — what you're working on, what's blocked, what's next.

## Hard Rules

<HARD-GATE>
1. ALWAYS `threads_list()` before creating a new thread — check if one already exists for this work.
2. NEVER let a thread describe shipped work as "next step" — update or resolve it the SAME SESSION you ship.
3. Threads are for multi-session work. Don't create threads for tasks you'll finish this session.
</HARD-GATE>

## Creating a Thread

Before creating, check what exists:
```
threads_list(status="open")
```

If no existing thread covers this work:
```
thread_create({
  title: "Short, scannable title",
  kind: "work",           // work | exploration | creative | meta
  priority: "medium",     // low | medium | high | critical
  body: "What this is about and current state",
  next_step: "The very next concrete action",
  project: "project-name" // optional: groups threads by project
})
```

### Good thread titles
- "API rate limiting implementation"
- "Investigate memory leak in sync daemon"
- "Blog post: why agents need to forget"

### Bad thread titles
- "Working on stuff"
- "TODO"
- "Fix things"

### Good next_steps
- "Write integration tests for /api/auth endpoint"
- "Deploy to staging and run load test"
- "Read the FSRS paper section 3.2 for decay curve formula"

### Bad next_steps
- "Continue working on this"
- "Do more"
- "Figure it out"

---

## Reviewing Open Threads

Run this periodically (at session start, or when you feel scattered):

```
threads_list(status="open")
```

For each thread, evaluate:

| State | Action |
|-------|--------|
| `next_step` is already done | `thread_resolve()` or `thread_update()` with new next_step |
| Thread is 5+ days old with no updates | Update it or resolve as stale |
| Thread is blocked | `thread_update()` with blocker info |
| Thread is still active and accurate | Leave it alone |

---

## Updating a Thread

When you make progress on tracked work:

```
thread_update(thread_id, {
  body: "Updated status — what's changed",
  next_step: "New next action",
  priority: "high"  // adjust if priority changed
})
```

When something is blocking progress:
```
thread_update(thread_id, {
  blockers: ["Waiting on API key from vendor", "Need to upgrade Node to 20+"]
})
```

---

## Resolving a Thread

When the work is done:

```
thread_resolve(thread_id, {
  resolution: "What was accomplished and any final notes"
})
```

Be specific. The resolution is what your future self reads when they wonder "did we finish that?"

### Good resolutions
- "Rate limiting deployed to prod. 1000 req/min per API key. Load test passed at 2x expected traffic."
- "Abandoned — the sync daemon issue was actually a Firestore quota problem, not our code. Documented in ops log."

### Bad resolutions
- "Done"
- "Fixed it"

---

## Cleanup Protocol

Run when thread list feels cluttered:

1. `threads_list(status="open")` — see everything
2. For each thread older than 7 days without updates:
   - Is the work still relevant? → `thread_update()` with current state
   - Was it quietly completed? → `thread_resolve()`
   - Was it abandoned? → `thread_resolve()` with "Abandoned: <reason>"
3. For threads with duplicate topics → resolve the older one, keep the more current one

---

## Thread Hygiene Discipline

Threads rot fast. The rules:

- **Same-session updates:** If you ship something a thread tracks, update it NOW. Not next session.
- **Specific next_steps:** Your future self can't act on "continue working on this."
- **Don't hoard threads:** 3-5 open threads is healthy. 15+ means you're tracking too much. Resolve or consolidate.
- **Threads are not todos:** They track _ongoing work_, not individual tasks. "Refactor auth system" is a thread. "Add semicolon to line 47" is not.
