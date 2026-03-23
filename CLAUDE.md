# cortex-plugin

Claude Code plugin for Fozikio Cortex. Provides persistent memory and cognition via 11 slash commands, 7 auto-triggering skills, and MCP tool integration.

## Structure

```
cortex-plugin/
├── agents/         # Subagent definitions (conversation-analyzer, etc.)
├── commands/       # Slash command implementations (/session, /capture, /search, etc.)
├── hooks/          # Event hooks (SessionStart, Stop, etc.)
├── mcp/            # MCP server config for cortex-engine connection
├── skills/         # Auto-triggering skill definitions
├── templates/      # Prompt templates
└── cortex-plugin.zip  # Packaged distribution
```

## Development

This is a pure Claude Code plugin — no build step. Files are YAML frontmatter + markdown.

- Commands go in `commands/` — one `.md` file per command
- Skills go in `skills/` — one `.md` file per skill
- Agents go in `agents/` — one `.md` file per agent
- Hooks go in `hooks/` — one `.md` file per event

## Key Patterns

- Plugin connects to cortex-engine via MCP (configured in `mcp/`)
- Skills auto-trigger based on description matching — keep descriptions precise
- Agents have tool restrictions defined in frontmatter
- Commands support arguments via `$ARGUMENTS` in the prompt body
