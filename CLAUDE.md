# cortex-plugin

## Workflow tier: Prototype

Claude Code plugin for Fozikio Cortex. Provides persistent memory and cognition via 11 slash commands, 7 auto-triggering skills, and MCP tool integration.

## Structure

```
cortex-plugin/
├── agents/         # Subagent definitions (memory-auditor, onboarding, session-reflector, thread-janitor)
├── commands/       # Slash command implementations (/session, /capture, /search, etc.)
├── hooks/          # session-hooks.json — single JSON file covering all hook events
├── mcp/            # cortex-engine.json (MCP server config) + launch-cortex.js (launcher)
├── skills/         # Auto-triggering skill definitions
├── templates/      # CLAUDE.md.template — starter CLAUDE.md for repos adopting the plugin
└── cortex-plugin.zip  # Packaged distribution (gitignored via *.zip — local artifact only)
```

## Development

This is a pure Claude Code plugin — no build step. Files are YAML frontmatter + markdown.

- Commands go in `commands/` — one `.md` file per command
- Skills go in `skills/` — one `.md` file per skill
- Agents go in `agents/` — one `.md` file per agent
- Hooks live in `hooks/session-hooks.json` — one JSON file, all events (not one file per event)
- `templates/CLAUDE.md.template` is the CLAUDE.md content consumer repos start from; no command stamps it automatically — copy it manually
- `cortex-plugin.zip` is not tracked in git and goes stale as soon as any file changes; there is no packaging script — regenerate manually (zip the repo minus `.git`)

## Key Patterns

- Plugin connects to cortex-engine via MCP (configured in `mcp/cortex-engine.json`, which runs `mcp/launch-cortex.js` — skips launching if `CORTEX_API_URL` is set or `CORTEX_MCP_SKIP=1`)
- Skills auto-trigger based on description matching — keep descriptions precise
- Agents have tool restrictions defined in frontmatter
- Commands support arguments via `$ARGUMENTS` in the prompt body
