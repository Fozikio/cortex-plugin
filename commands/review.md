---
description: "Memory-grounded code review. Query cortex for past decisions before reviewing, then capture new patterns."
argument-hint: "file or PR"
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

Before looking at the code, load context:

```
query("<domain being reviewed — e.g., auth, API design, database schema>")
```

This surfaces past decisions, known patterns, and conventions. Review with this context loaded.

### Step 2: Review the code

Read the code or diff. Compare against what cortex knows:

- Does it follow established patterns?
- Does it diverge from past decisions? Is that intentional?
- Does it introduce new patterns worth capturing?

### Step 3: Produce the review

```markdown
## Review — Grounded in Memory

### Aligned with known patterns
- [matches cortex context — cite what you found]

### Divergences
- [what differs from established patterns]
- [note if intentional or accidental]

### New patterns to capture
- [novel approaches worth remembering]

### Questions
- [things that aren't clear, even with cortex context]
```

### Step 4: Capture what you learned

```
observe("This project now uses middleware chaining for auth — different from the old decorator pattern")
wonder("Is the new middleware approach intentional or just unfamiliarity with the decorator pattern?")
```

## Why This Is Better Than Normal Review

Normal review: you read code cold, apply general knowledge, miss project-specific context.

Memory-grounded review: you query cortex first, remember that "we decided to use decorators in March because middleware was too implicit" — and now you can flag the divergence with context, not just style preference.
