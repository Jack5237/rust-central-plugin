---
name: rust-central-show
description: Show the user's Rust Central servers and which modules are enabled on each. Read-only.
---

1. Call `list_servers`. If there are several, ask which one, or summarise all of them.
2. Call `get_server` for the chosen server.
3. Present a short summary: server name, status, hoster, Pro, and the enabled / disabled modules. No raw JSON. Never modify anything.
