# Rust Central MCP plugin

Manage your Rust Central servers and module settings from any MCP-capable AI agent.

**MCP server:** `https://glorious-roadrunner-174.convex.site/mcp` (OAuth2)

## Install

**One command (detects Claude Code, Codex, Gemini CLI, Cursor, VS Code, Windsurf, Zed, OpenCode):**

```bash
npx @rust-central/wizard@latest mcp add
```

Or by hand:

**Claude Code** 
```
/plugin marketplace add Jack5237/rust-central-plugin
/plugin install rust-central@rust-central
```
MCP only, no plugin: `claude mcp add --transport http rust-central https://glorious-roadrunner-174.convex.site/mcp`

**Codex** — add to `~/.codex/config.toml`, then `codex mcp login rust-central`:
```toml
[mcp_servers.rust-central]
url = "https://glorious-roadrunner-174.convex.site/mcp"
```

**Cursor / Windsurf / Kiro** — copy `.cursor/mcp.json`, `.windsurf/mcp.json` or `.kiro/mcp.json`.
**VS Code Copilot Chat** — copy `.vscode/mcp.json`.
**Gemini CLI** — `gemini extensions install <path to this folder>`.
**Other Streamable-HTTP clients** — paste the server URL above.

Clients that support OAuth2 resource discovery (RFC 9728) authenticate automatically.

## Sign in

Claude Code: run `/mcp`, select `rust-central`, choose **Authenticate**. Your browser opens Rust Central sign-in (Discord), then an approval screen. Other clients prompt on first tool use.

## Commands

| Command | What it does |
|---------|-------------|
| `/rust-central:rust-central` | General server assistant |
| `/rust-central:rust-central-show` | Read-only overview of servers and enabled modules |
| `/rust-central:rust-central-help` | Tools, sign-in, limits |

## Tools

`list_servers` → `get_server` → `get_module_config` → `update_module_config` / `toggle_module`. Also `list_modules`, `whoami`. See `AGENTS.md`.

Webhook URLs and credentials in module configs are returned as `"[redacted]"`. RCON credentials and console commands are never exposed.
