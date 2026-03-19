---
name: review
description: "Memory-grounded code review. Queries cortex for past decisions and patterns before reviewing code, then captures new patterns discovered during review."
---

# Memory-Grounded Review

Review code by comparing against accumulated knowledge — past decisions, known patterns, and project conventions stored in cortex.

<HARD-GATE>
1. ALWAYS ground the review in cortex first. Query before judging.
2. Record new patterns you discover during the review.
3. Flag divergences from known patterns — but distinguish intentional from accidental.
</HARD-GATE>

## Protocol

### Step 1: Ground in memory

```
query("<domain being reviewed>")
```

Surfaces past decisions, known patterns, and conventions.

### Step 2: Review the code

Compare against what cortex knows:
- Does it follow established patterns?
- Does it diverge from past decisions? Intentional or accidental?
- Does it introduce new patterns worth capturing?

### Step 3: Produce the review

```markdown
## Review — Grounded in Memory

### Aligned with known patterns
- [matches cortex context]

### Divergences
- [what differs, intentional or accidental]

### New patterns to capture
- [novel approaches worth observing]

### Questions
- [things unclear even with cortex context]
```

### Step 4: Capture what you learned

```
observe("New pattern discovered during review")
wonder("Is this divergence intentional?")
```
