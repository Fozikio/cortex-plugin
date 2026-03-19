---
name: dream
description: "Run cortex maintenance. Consolidate memories with dream(), find duplicates, audit graph health, check system stats. Use periodically to keep memory clean and performant."
---

# Dream Maintenance

Memory accumulates noise. Dream maintenance compresses, deduplicates, and audits your knowledge graph so retrieval stays sharp.

## Hard Rules

<HARD-GATE>
1. ALWAYS check `sleep_pressure()` before running `dream()`. If pressure is low, skip consolidation — it wastes compute.
2. NEVER run `dream()` in the middle of active work. It's a heavy operation. Run it at session boundaries or during maintenance windows.
3. Run the check protocol FIRST to understand what needs attention before taking action.
</HARD-GATE>

## Modes

### Quick Check (`/dream-maintenance check`)

Fast health snapshot. Run this anytime — it's read-only.

```
stats()
```

Look at:
- **unprocessed observations** — how many are queued for consolidation?
- **total memories vs edges** — healthy ratio is roughly 1:4 to 1:6
- **signals_unresolved** — open contradictions or tensions that need attention

Then:
```
sleep_pressure()
```

This tells you how many observations are waiting for `dream()`. If it's low (< 20), consolidation isn't urgent.

### Quick Maintenance (`/dream-maintenance quick`)

Light cleanup without full consolidation:

#### Step 1: Find duplicates
```
find_duplicates(threshold=0.85)
```

Review results. Near-duplicates (same concept, slightly different wording) fragment retrieval. Merge or forget the redundant ones.

#### Step 2: Check for open signals
```
surface()
```

Open signals are contradictions, tensions, or knowledge gaps that were flagged but never resolved. For each:
- If it's resolved → `resolve(signal_id, "explanation")`
- If it's still open → decide if you want to act on it now or leave it
- If it's stale → `resolve()` with "No longer relevant"

#### Step 3: Audit retrieval patterns
```
retrieval_audit()
```

This shows how your query/recall/predict tools are performing. Look for:
- High retry counts (queries that keep failing to find relevant results)
- Imbalanced tool usage (are you only using `query()` and ignoring `predict()`?)

### Full Maintenance (`/dream-maintenance full`)

Complete maintenance cycle. Run during dedicated maintenance sessions, not during active work.

#### Step 1: Run the quick check first
Follow the check protocol above to understand current state.

#### Step 2: Consolidate memories
```
dream()
```

This runs a 7-phase consolidation cycle:
1. **Cluster** — group related observations
2. **Refine** — sharpen and merge similar concepts
3. **Create** — form new abstract concepts from clusters
4. **Discover** — find hidden connections
5. **FSRS Review** — schedule spaced repetition for important memories
6. **Synthesis** — generate cross-domain insights
7. **Summarize** — compress verbose observations

**This is heavyweight.** It touches the entire knowledge graph. Run it when you have compute budget and time.

#### Step 3: Post-consolidation audit
```
consolidation_status()
```

Review what dream() did:
- How many observations were processed?
- Were new concepts created?
- What's the quality trend (improving, stable, declining)?

#### Step 4: Graph health
```
graph_report()
```

Look for:
- **Orphaned concepts** — nodes with no connections. Link them or forget them.
- **Most connected concepts** — are they genuinely central, or just over-observed?
- **Least connected** — potential knowledge gaps worth exploring

#### Step 5: Clean up
For orphaned or low-value memories surfaced in the audit:
```
forget(memory_id)
```

This reduces salience by 40% — the memory fades rather than disappearing. If it turns out to be important later, natural recall will bring it back.

---

## Maintenance Schedule

| Frequency | What to run |
|-----------|------------|
| Every session start | `stats()` — 5-second health check |
| Weekly | Quick maintenance — duplicates, signals, retrieval audit |
| After mass ingestion | Full maintenance — consolidation + graph audit |
| Monthly | Full maintenance + `graph_report()` deep review |

---

## Warning Signs

| Signal | Meaning | Action |
|--------|---------|--------|
| Unprocessed observations > 100 | Consolidation backlog | Run `dream()` |
| Duplicate count > 10 | Recording without checking | Run `find_duplicates()`, review query habits |
| Memory:edge ratio < 1:2 | Sparse graph, poor connections | Run `dream()` to discover links |
| Memory:edge ratio > 1:10 | Over-connected, noisy | Review if edges are meaningful |
| Retrieval retries high | Queries aren't finding what you need | Check if observations are too vague |
| Unresolved signals > 5 | Contradictions piling up | Run `surface()` and resolve them |
