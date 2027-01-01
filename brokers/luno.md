---
name: Luno
region: Global (crypto exchange; Africa, UK and parts of Europe, Asia)
status: official
trading: true
server_type: local
trading_via: official
paper_mode: none           # no paper mode found; LUNO_API_DOMAIN can point at staging
confirm_step: client-only  # writes off until ALLOW_WRITE_OPERATIONS is set, then no per-order confirm
auth: api-key              # API key id + secret
asset_classes: [crypto]
bracket_orders: unknown
oco_close: unknown
cancel_replace: no  # cancel and re-enter; there is no amend tool
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [create_order, cancel_order]
has_safety: true
source_url: https://github.com/luno/luno-mcp
last_verified: 2027-01-01
confidence: medium
---

# Luno

## Overview

Luno publishes `luno/luno-mcp` under its own GitHub organization: an MIT-licensed Go MCP server for the Luno exchange API (created 2025-05-22, 29 stars on 2026-12-12), distributed as a Docker image, Homebrew tap and `go install`. Local stdio by default, optional SSE or streamable HTTP.

## How to connect

```bash
claude mcp add luno -- docker run --rm -i -e LUNO_API_KEY_ID=YOUR_API_KEY_ID -e LUNO_API_SECRET=YOUR_API_SECRET ghcr.io/luno/luno-mcp:latest
```

Auth: a Luno API key id and secret from the user's Luno developer settings. Public tools work without keys.

## Trading scope

Price and market data, account balances and transactions, and three write tools: `create_order` (limit orders, good-till-cancelled), `cancel_order` and `convert`. 13 tools in all, with no amend tool.

## Safety / guardrails

Read-only by default: the three write tools return a "write operations are disabled" error unless `ALLOW_WRITE_OPERATIONS` is set to `true`, `1` or `yes` (or `--allow-write-operations`). The README says they are "not exposed", but the source still lists them, so seeing `create_order` in the tool list does not mean it is enabled. Once enabled, nothing asks for confirmation per order. The README also advises keys without withdrawal permission.

## Caveats

- No hosted endpoint, so no probe. Tool list read from the source, not from a running server.
- No paper mode found; `LUNO_API_DOMAIN` can point at Luno's staging API.
- Listed on Glama, which is not a first-party check.

## Sources

Checked directly on 2027-01-01:

- <https://github.com/luno/luno-mcp> (README and tool registration in `internal/`)
