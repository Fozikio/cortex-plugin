#!/usr/bin/env node

/**
 * Cortex MCP launcher for the fozikio-cortex plugin.
 *
 * Detects if cortex is already running (via env vars or existing MCP config)
 * and skips launching a duplicate instance.
 *
 * Detection order:
 * 1. CORTEX_API_URL env var — external cortex service (Cloud Run, VPS, etc.)
 * 2. CORTEX_MCP_SKIP=1 — explicit opt-out
 * 3. Otherwise — launch embedded cortex-engine MCP server
 */

const { spawn } = require('child_process');
const { existsSync, readFileSync } = require('fs');
const { join } = require('path');

function detectExistingCortex() {
  // Check 1: External cortex service configured via env
  if (process.env.CORTEX_API_URL) {
    return `External cortex detected via CORTEX_API_URL: ${process.env.CORTEX_API_URL}`;
  }

  // Check 2: Legacy env var
  if (process.env.MARTY_API_TOKEN || process.env.CORTEX_API_TOKEN) {
    return 'Cortex auth token detected — external cortex likely configured';
  }

  // Check 3: Explicit skip
  if (process.env.CORTEX_MCP_SKIP === '1') {
    return 'CORTEX_MCP_SKIP=1 — skipping plugin MCP server';
  }

  // Check 4: User's .mcp.json has cortex already
  const homeMcp = join(process.env.HOME || process.env.USERPROFILE || '', '.mcp.json');
  if (existsSync(homeMcp)) {
    try {
      const config = JSON.parse(readFileSync(homeMcp, 'utf-8'));
      const servers = config.mcpServers || {};
      if (servers.cortex || servers['cortex-engine'] || servers['idapixl-cortex']) {
        return `Cortex MCP already configured in ${homeMcp}`;
      }
    } catch {
      // ignore parse errors
    }
  }

  return null;
}

const existing = detectExistingCortex();

if (existing) {
  // Log to stderr (visible in MCP debug logs, not in tool output)
  process.stderr.write(`[fozikio-cortex] ${existing}. Skipping embedded MCP server.\n`);
  process.stderr.write('[fozikio-cortex] Skills and agents are still available — they work with your existing cortex.\n');

  // Exit cleanly — Claude Code will see the MCP server stopped but skills/agents remain usable
  process.exit(0);
} else {
  // No existing cortex — launch the embedded one
  const child = spawn('npx', ['@fozikio/cortex-engine@latest', 'serve'], {
    stdio: 'inherit',
    shell: true,
    env: process.env
  });

  child.on('error', (err) => {
    process.stderr.write(`[fozikio-cortex] Failed to start cortex-engine: ${err.message}\n`);
    process.exit(1);
  });

  child.on('exit', (code) => {
    process.exit(code || 0);
  });
}
