---
name: capture
description: "Record knowledge using the right cortex tool for each type: facts, questions, hypotheses, beliefs, and bulk content. Use when you need to persist what you've learned so it survives across sessions."
---

# Knowledge Capture

Not everything is a fact. Cortex has typed tools because different kinds of knowledge behave differently — facts are stable, questions drive exploration, hypotheses get tested, beliefs evolve.

## Hard Rules

<HARD-GATE>
1. ALWAYS `query()` before `observe()` — check if you already know this. Duplicate observations pollute retrieval.
2. NEVER dump everything into `observe()`. A question is not a fact. A hypothesis is not a belief. Use the right tool.
3. Each observation should be ONE clear statement. Not a paragraph. Not a list. One thing.
</HARD-GATE>

## The Decision Tree

Ask yourself: what kind of knowledge is this?

```
Is this something I confirmed to be true?
  → observe()

Is this an open question I don't have an answer to?
  → wonder()

Is this an untested idea that might be true?
  → speculate()

Is this an update to something I previously believed?
  → believe()

Is this a large document I want to extract knowledge from?
  → digest()

Is this a quick note I don't want to wait on?
  → notice()
```

---

## Tool Reference

### observe() — Confirmed Facts

Things you verified. Stable knowledge.

```
observe("The API rate limits at 1000 req/min per API key, confirmed in docs")
observe("PostgreSQL JSONB indexes outperform separate tables for this schema shape")
observe("The deploy pipeline takes ~4 minutes end to end")
```

**Not for:**
- Opinions ("I think React is better") → `believe()`
- Questions ("Why does it timeout?") → `wonder()`
- Guesses ("Maybe it's a race condition") → `speculate()`

### wonder() — Open Questions

Things you don't know yet. These drive future exploration — cortex tracks them separately so they don't clutter fact retrieval.

```
wonder("Why does the sync daemon stall after exactly 300k seconds?")
wonder("Would switching to server-sent events reduce our WebSocket complexity?")
wonder("What's the actual latency cost of the prediction-error gate?")
```

### speculate() — Untested Hypotheses

Ideas that might be true but you haven't confirmed. When you eventually test them, use `validate()` to record the result.

```
speculate("Connection pooling might fix the timeout issues under load")
speculate("The memory leak is probably in the event listener cleanup path")
speculate("Batch writes could reduce Firestore costs by 60%")
```

### believe() — Evolved Understanding

When your understanding of something changes. This creates a versioned history — you can see how your beliefs evolved.

```
believe(concept_id, "Updated: rate limit is per-user not per-key", "Found in API changelog v2.3")
```

Requires a `concept_id` — you're updating an existing piece of knowledge, not creating a new one.

### digest() — Bulk Ingestion

When you have a large document (README, design doc, API reference) and want cortex to extract key facts automatically.

```
digest("paste or reference the full document text here")
```

Digest extracts typed observations (facts, questions, hypotheses) from the content. Use for onboarding into a new codebase or processing research.

### notice() — Fast Recording

Like `observe()` but doesn't wait for embedding. Use when you're in a flow state and don't want tool latency to interrupt.

```
notice("The CI pipeline skips tests on draft PRs — found in .github/workflows/ci.yml")
```

Queued for background processing. Will be embedded and indexed later.

---

## Quality Checklist

Before recording any observation, check:

- [ ] **Did I query first?** Run `query("topic")` to confirm this isn't already known
- [ ] **Is it one clear statement?** Not a paragraph, not a list, not a brain dump
- [ ] **Is it the right type?** Fact → observe. Question → wonder. Guess → speculate.
- [ ] **Would my future self search for this?** If not, don't store it
- [ ] **Is it architectural, not trivial?** "Uses React 19" matters. "Has 847 files" doesn't.

---

## Anti-Patterns

| Don't | Do |
|-------|-----|
| `observe("I wonder if X would work")` | `wonder("Would X work?")` |
| `observe("I think X is true")` | `speculate("X might be true")` or `believe()` |
| `observe("X, Y, Z, and also A, B, C")` | One `observe()` per fact |
| Re-observe something you already know | `query()` first, skip if already stored |
| Observe every dependency in package.json | Only observe architectural decisions |
| Observe inside a tight loop | Use `notice()` for speed, or batch with `digest()` |
