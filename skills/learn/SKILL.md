---
name: learn
description: "Digest a codebase or document into cortex memory. Reads key files, extracts architecture decisions, and records knowledge so the agent remembers the project across sessions."
---

# Learn Project

Ingest a codebase or document into cortex so you remember it across sessions.

<HARD-GATE>
1. ALWAYS `query()` the project topic first — don't re-learn what you already know.
2. NEVER digest every file. Focus on architectural files: README, CLAUDE.md, main entry points, config, key abstractions.
3. Use `digest()` for documents. Use `observe()` for individual facts you discover while reading.
</HARD-GATE>

## Codebase Learning Protocol

### Step 1: Check existing knowledge

```
query("<project name or topic>")
```

If cortex already knows about this project, skip what's already captured.

### Step 2: Identify key files

Read these in order (skip any that don't exist):

1. `README.md` — project purpose, setup, architecture overview
2. `CLAUDE.md` — agent instructions, conventions, key decisions
3. `package.json` / `Cargo.toml` / `pyproject.toml` — dependencies, scripts
4. Main entry point (`src/index.ts`, `main.py`, etc.)
5. Config files — what's configurable tells you what matters
6. Test files — tests reveal intended behavior

### Step 3: Digest documents

For large documents (README, design docs):

```
digest("<paste the full document content>")
```

Cortex will extract typed observations automatically — facts, questions, hypotheses.

### Step 4: Observe architecture decisions

For things you notice while reading that aren't in any single document:

```
observe("This project uses a plugin architecture — core is thin, features are plugins")
observe("Auth is JWT-based, tokens expire after 24h, refresh tokens not implemented")
```

### Step 5: Record open questions

```
wonder("Why is the cache TTL set to 5 minutes instead of using ETags?")
```

### Step 6: Verify and consolidate

```
query("<project name>")
```

Confirm cortex captured the key concepts. After mass ingestion, check consolidation pressure:

```
sleep_pressure()
```

If high, consider running `dream()` to connect the dots between what you just learned.
