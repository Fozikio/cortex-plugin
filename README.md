# fozikio-cortex

> **This repository is archived.** It is the Claude Code plugin for [cortex-engine](https://github.com/Fozikio/cortex-engine), which is finished. Claude Code now has its own memory, so try that first.


Persistent memory and cognition plugin for Claude Code. Give your agent memory that survives across conversations.

Built on [cortex-engine](https://github.com/Fozikio/cortex-engine) (MIT).

## Install

```
/plugin install fozikio-cortex
```

Or from this repo:
```
/plugin marketplace add Fozikio/cortex-plugin
/plugin install fozikio-cortex
```

## What You Get

### 11 Commands

| Command | What it does |
|---------|-------------|
| `/fozikio-cortex:setup` | First-run wizard |
| `/fozikio-cortex:session start\|end` | Session continuity — pick up where you left off |
| `/fozikio-cortex:capture fact\|question\|hypothesis: ...` | Record typed knowledge |
| `/fozikio-cortex:search <topic>` | Semantic search across memories |
| `/fozikio-cortex:threads create\|review\|cleanup` | Track multi-session work |
| `/fozikio-cortex:learn <path>` | Digest a codebase into memory |
| `/fozikio-cortex:review <file>` | Memory-grounded code review |
| `/fozikio-cortex:dream check\|quick\|full` | Memory maintenance |
| `/fozikio-cortex:status` | Dashboard — health + threads + activity |
| `/fozikio-cortex:memory` | Full tool reference |
| `/fozikio-cortex:help` | Command guide with examples |

### 7 Skills (auto-triggering workflows)

Session continuity, thread tracking, knowledge capture, dream maintenance, memory reference, codebase learning, memory-grounded review.

### 4 Agents (dispatchable subagents)

- **memory-auditor** — Scan for duplicates, orphans, graph issues
- **session-reflector** — End-of-session journal entry
- **thread-janitor** — Auto-clean stale threads
- **onboarding** — Interactive guided tour

### 40+ MCP Tools

Observe, wonder, speculate, believe, query, recall, predict, wander, dream, forget, threads, journals, ops logging, content pipeline, vitals, and more.

### Smart MCP Launcher

Detects if cortex is already running and skips launching a duplicate. Works seamlessly whether you have an existing cortex setup or are starting fresh.

## How It Works

Cortex-engine runs as a local MCP server with SQLite + Ollama. No cloud accounts needed.

- **Typed observations** — facts (`observe`), questions (`wonder`), hypotheses (`speculate`), beliefs (`believe`)
- **FSRS decay** — important memories strengthen, noise fades naturally
- **Dream consolidation** — 7-phase cycle that clusters, refines, and connects knowledge
- **Knowledge graph** — memories link to each other, enabling graph traversal and serendipitous discovery
- **Thread tracking** — persistent work tracking across conversations

## Quick Start

```
/fozikio-cortex:setup              # first time
/fozikio-cortex:session start      # every session
/fozikio-cortex:capture fact: ...  # as you work
/fozikio-cortex:session end        # when done
```

## Links

- [cortex-engine](https://github.com/Fozikio/cortex-engine) — the engine (MIT, npm)
- [Fozikio](https://github.com/Fozikio) — the org
- [Discord](https://discord.gg/idapixl) — community

## License

MIT
