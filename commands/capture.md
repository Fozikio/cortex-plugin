---
description: "Record knowledge using the right cortex tool for each type."
argument-hint: "fact|question|hypothesis|belief|bulk"
---

# Knowledge Capture

Not everything is a fact. Cortex has typed tools because different kinds of knowledge behave differently.

## Hard Rules

<HARD-GATE>
1. ALWAYS `query()` before `observe()` — check if you already know this. Duplicate observations pollute retrieval.
2. NEVER dump everything into `observe()`. A question is not a fact. A hypothesis is not a belief. Use the right tool.
3. Each observation should be ONE clear statement. Not a paragraph. Not a list. One thing.
</HARD-GATE>

## Decision Tree

```
Confirmed to be true?          → observe()
Open question, no answer yet?  → wonder()
Untested idea, might be true?  → speculate()
Update to something believed?  → believe()
Large document to extract from? → digest()
Quick note, don't wait?        → notice()
```

## Tool Reference

### observe() — Confirmed Facts
```
observe("The API rate limits at 1000 req/min per API key, confirmed in docs")
```

### wonder() — Open Questions
```
wonder("Why does the sync daemon stall after exactly 300k seconds?")
```

### speculate() — Untested Hypotheses
```
speculate("Connection pooling might fix the timeout issues under load")
```

### believe() — Evolved Understanding
```
believe(concept_id, "Updated: rate limit is per-user not per-key", "Found in API changelog v2.3")
```

### digest() — Bulk Ingestion
```
digest("paste or reference the full document text here")
```

### notice() — Fast Recording
```
notice("The CI pipeline skips tests on draft PRs")
```

## Quality Checklist

- [ ] Did I query first?
- [ ] Is it one clear statement?
- [ ] Is it the right type?
- [ ] Would my future self search for this?
- [ ] Is it architectural, not trivial?

## Anti-Patterns

| Don't | Do |
|-------|-----|
| `observe("I wonder if X would work")` | `wonder("Would X work?")` |
| `observe("I think X is true")` | `speculate("X might be true")` |
| `observe("X, Y, Z, and also A, B, C")` | One `observe()` per fact |
| Re-observe something you already know | `query()` first, skip if stored |
