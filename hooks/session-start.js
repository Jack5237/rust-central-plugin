#!/usr/bin/env node
// Prints sign-in and command hints to session context on startup.
process.stdout.write(
  "Rust Central plugin loaded.\n" +
    "First time? Run /mcp, pick rust-central, and choose Authenticate to sign in in your browser.\n" +
    "Commands: /rust-central:rust-central-show · -help · /rust-central:rust-central\n"
);
