---
description: "Run cortex maintenance — consolidation, deduplication, graph audit."
argument-hint: "full|quick|check"
---

# Dream Maintenance

Memory accumulates noise. Dream maintenance compresses, deduplicates, and audits your knowledge graph.

## Hard Rules

<HARD-GATE>
1. ALWAYS check `sleep_pressure()` before running `dream()`. If pressure is low, skip consolidation.
2. NEVER run `dream()` in the middle of active work. Run at session boundaries or maintenance windows.
3. Run the check protocol FIRST before taking action.
</HARD-GATE>

## Quick Check

```
stats()
sleep_pressure()
```

Look at: unprocessed observations, memory:edge ratio (healthy = 1:4 to 1:6), unresolved signals.

## Quick Maintenance

### Step 1: Find duplicates
```
find_duplicates(threshold=0.85)
```

### Step 2: Check open signals
```
surface()
```
Resolve stale ones, act on active ones.

### Step 3: Audit retrieval
```
retrieval_audit()
```

## Full Maintenance

### Step 1: Quick check first (above)

### Step 2: Consolidate
```
dream()
```
7-phase cycle: cluster, refine, create, discover, FSRS review, synthesis, summarize.

### Step 3: Post-consolidation audit
```
consolidation_status()
```

### Step 4: Graph health
```
graph_report()
```
Look for orphaned concepts, over/under-connected nodes.

### Step 5: Clean up
```
forget(memory_id)
```
Reduces salience 40%. Memory fades, doesn't disappear.

## Warning Signs

| Signal | Action |
|--------|--------|
| Unprocessed > 100 | Run `dream()` |
| Duplicates > 10 | Run `find_duplicates()` |
| Ratio < 1:2 | Run `dream()` for link discovery |
| Ratio > 1:10 | Review edge quality |
| Unresolved signals > 5 | Run `surface()` and resolve |
