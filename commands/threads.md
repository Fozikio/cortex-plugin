---
description: "Manage long-running work across sessions with cortex threads."
argument-hint: "create|review|cleanup"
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

## Reviewing Open Threads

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

## Updating a Thread

```
thread_update(thread_id, {
  body: "Updated status",
  next_step: "New next action",
  priority: "high"
})
```

## Resolving a Thread

```
thread_resolve(thread_id, {
  resolution: "What was accomplished and any final notes"
})
```

## Cleanup Protocol

1. `threads_list(status="open")` — see everything
2. For each thread older than 7 days without updates:
   - Still relevant? → `thread_update()` with current state
   - Quietly completed? → `thread_resolve()`
   - Abandoned? → `thread_resolve()` with "Abandoned: reason"
3. Duplicate topics → resolve the older one

## Thread Hygiene

- **Same-session updates:** If you ship something a thread tracks, update it NOW.
- **Specific next_steps:** Your future self can't act on "continue working on this."
- **Don't hoard:** 3-5 open threads is healthy. 15+ means resolve or consolidate.
