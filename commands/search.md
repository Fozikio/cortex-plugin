---
description: "Search your cortex memory for anything you've learned."
argument-hint: "what to search for"
---

# Search Memory

Search cortex for relevant knowledge. This is a shortcut for `query()`.

Run a semantic search on whatever was passed as the argument:

```
query("<the search argument>")
```

If results are sparse, try:
- `recall(top_k=10)` — recent observations chronologically
- `neighbors(memory_id)` — explore connections from a specific result
- `wander()` — serendipitous discovery

Show results clearly with relevance scores. If nothing relevant is found, say so — don't hallucinate knowledge.
