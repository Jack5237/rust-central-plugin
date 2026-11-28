---
name: rust-central
description: Manage Rust Central servers through MCP tools — list servers, read module settings, edit module config, enable or disable modules.
---

## Sequence

1. `list_servers` — identify the target server. If there is more than one, confirm before mutating.
2. `get_server` — status, role, and which modules are enabled.
3. `get_module_config` — read the current config before changing anything.
4. Mutate: `update_module_config` (patch) or `toggle_module`.
5. `get_module_config` again and summarise what changed.

## Tools

| Tool | Required args | Notes |
|------|---------------|-------|
| `whoami` | — | Authenticated user ID |
| `list_servers` | — | Servers you own |
| `get_server` | `serverId` | Summary + module enabled map; no RCON credentials |
| `list_modules` | — | Every valid `moduleId` |
| `get_module_config` | `serverId`, `moduleId` | Webhooks/credentials show as `"[redacted]"` |
| `update_module_config` | `serverId`, `moduleId`, `patch` | Shallow merge; does not change enabled |
| `toggle_module` | `serverId`, `moduleId`, `enabled` | Config unchanged |

## Hard rules

- Never request, log, or echo RCON passwords, webhook URLs or tokens. Point the user to the Rust Central dashboard instead.
- Send only changed keys. A nested object in `patch` replaces the existing one whole, so send the complete nested object.
- Never send `"[redacted]"` back; the call is rejected.
- A newly configured module stays off until `toggle_module` enables it. Tell the user.
- No RCON or console access over MCP.
