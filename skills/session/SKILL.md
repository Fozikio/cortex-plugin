---
name: session
description: "Start and end sessions with cortex. Pick up where you left off, leave breadcrumbs for next time. Use at the beginning and end of every work session to maintain continuity across conversations."
---

# Session Continuity

Persistent context across conversations. Never lose track of what you were working on.

## Hard Rules

<HARD-GATE>
You MUST run the start protocol at the beginning of sessions where continuity matters.
You MUST run the end protocol before the session ends if you did meaningful work.
Do NOT skip steps — each one exists because skipping it caused real continuity failures.
</HARD-GATE>

## Start Protocol

Run this when picking up work that spans sessions:

### Step 1: Check where you left off

```
ops_query(project="<current-project>")
```

Read the last few entries. They tell you exactly what was done and what's unfinished — no need to re-read files or re-query everything.

If no project logbook exists yet, try a general recall:
```
recall(top_k=5)
```

### Step 2: Scan open threads

```
threads_list(status="open")
```

For each thread related to your current work:
- If its `next_step` is already done → `thread_update()` or `thread_resolve()` immediately
- If it's stale (5+ days untouched) → update or resolve it now
- Don't carry dead threads forward

### Step 3: Load relevant knowledge

```
query("<what you're working on>")
```

Check if cortex already knows things relevant to today's task. This prevents re-learning and surfaces past decisions.

### Step 4: Proactive context surfacing

```
predict("<what you're working on>")
```

Predict surfaces memories you _might_ need before you ask for them. It anticipates based on your work patterns. If it returns useful context, you've saved yourself future queries. If not, no harm done.

### Step 5: Log session start

```
ops_append("Starting: <what you're working on>", project="<project>")
```

---

## During the Session

### At milestones (shipped something, fixed a bug, made a decision):

```
ops_append("Done: <what you accomplished>", project="<project>")
```

### When you learn something new:

Use the right tool for the right kind of knowledge:

| What you learned | Tool |
|-----------------|------|
| A confirmed fact | `observe("the fact")` |
| An open question | `wonder("the question")` |
| An untested idea | `speculate("the hypothesis")` |
| A changed understanding | `believe(concept_id, "new understanding", "reason")` |

### When ongoing work progresses:

```
thread_update(thread_id, { next_step: "what's next", body: "progress notes" })
```

---

## End Protocol

Run this before the session ends if you did meaningful work:

### Step 1: Final breadcrumb

```
ops_append("Next: <what's unfinished, blockers, decisions pending>", project="<project>")
```

Be specific. "Next: finish auth" is useless. "Next: auth middleware passes tests but needs rate-limit header — see failing test in auth.test.ts:47" is what your future self needs.

### Step 2: Update threads

For every thread related to work you did this session:
- Progress made → `thread_update()` with current status
- Work completed → `thread_resolve()` with what was done
- New multi-session work started → `thread_create()` to track it

### Step 3: Record what you learned

If you discovered facts worth remembering across sessions, `observe()` them now. If you hit a question you didn't resolve, `wonder()` it.

### Step 4: Reflect (optional, for substantial sessions)

```
journal_write({ theme: "what the session was about", body: "reflection" })
```

Only if the session was substantial (30+ minutes of real work). Short sessions don't need reflections — they generate noise.

---

## Why This Matters

Without this protocol:
- You re-read files every session to figure out where you were
- You forget decisions you already made and relitigate them
- Threads rot and show shipped work as "next step"
- Your future self has no breadcrumbs and wastes the first 10 minutes of every session on orientation

With this protocol:
- `ops_query()` tells you exactly where you left off in 1 call
- Threads reflect reality
- Knowledge accumulates instead of evaporating
