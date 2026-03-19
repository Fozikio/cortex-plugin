---
description: "One-shot cortex dashboard — system health, open threads, and recent activity."
---

# Cortex Status Dashboard

Show a complete picture of the current cortex state in one call.

## Run all three checks:

### 1. System Health
```
stats()
```

Report: total memories, edges, unprocessed observations, memory:edge ratio, unresolved signals.

### 2. Open Threads
```
threads_list(status="open")
```

List each thread with title, priority, age, and next_step. Flag any that are stale (5+ days without updates).

### 3. Recent Activity
```
ops_query(limit=5)
```

Show the last 5 ops log entries — what was worked on recently.

## Format the output as:

```
CORTEX STATUS
═══════════════════════════════════

Health:     [HEALTHY | NEEDS_ATTENTION | DEGRADED]
Memories:   X memories, Y edges (ratio Z)
Unprocessed: N observations waiting for dream()
Signals:    N unresolved

OPEN THREADS (N)
─────────────────
1. [title] (priority, age) → next: [next_step]
2. ...

RECENT ACTIVITY
─────────────────
- [timestamp] [entry]
- ...
```

Keep it scannable. This is a dashboard, not a report.
