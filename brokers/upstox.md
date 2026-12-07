---
name: Upstox
region: India
status: official
trading: false
server_type: remote  # hosted
source_url: https://upstox.com/developer/api-documentation/mcp-integration/
last_verified: 2026-12-07
confidence: high
---

# Upstox

## Overview

Upstox ships an official hosted MCP server at https://mcp.upstox.com/mcp, distributed
for Claude via an official plugin marketplace (upstox/upstox-plugin-marketplace). It
is explicitly read-only: it exposes holdings, orders, positions, mutual funds, account
funds, profile and market data context, but the docs state you cannot place orders,
modify positions or execute trades through the AI assistant. Auth is OAuth.

Re-checked 2026-12-07: still read-only. The docs page (updated since July) says "read-only
access to your account data" and "You cannot place orders, modify positions, or execute
trades through the AI assistant", and now points to a separate **`upstox-skill`** (a Claude
Code / Codex agent skill on the official `upstox-python-sdk`, **not** an MCP server) that
*can* place and manage orders. Upstox's own split: `upstox-mcp` to analyze, `upstox-skill`
to trade. That is a skill, so it does not change this entry's `trading: false`.

## How to connect

```bash
Claude Code: /plugin marketplace add upstox/upstox-plugin-marketplace then /plugin install upstox-mcp@upstox-plugins-official. Direct endpoint: https://mcp.upstox.com/mcp
```

## Trading scope

none — read-only by design.

The public repo [`upstox/mcp-server-upstox-api`](https://github.com/upstox/mcp-server-upstox-api)
(official org, last push 2026-08-19, linked from the docs page, a Cloudflare Worker with
OAuth) registers 17 tools in `src/index.ts`, all reads: profile, funds/margin, holdings,
positions, MTF positions, order book, order details, trades, order trades, order history,
mutual fund holdings/order book/order details/SIPs, and IPO list/details/orders/order
details. No place, modify or cancel tool. We did not confirm it is byte-for-byte what runs
at `mcp.upstox.com`, but the names and scope match the docs.

## Caveats

- Read-only by design — Upstox docs state plainly: 'You cannot place orders, modify
  positions, or execute trades through the AI assistant.' Not an execution route.
- Requires an active, non-dormant Upstox trading account.
- OAuth authorization must be re-done daily — Upstox requires daily reconnection for
  security, which makes it awkward for unattended/automated use.
- Correction: an earlier version of this page said no first-party repo exists. There is one
  (see Trading scope), so the tool surface is auditable from source, subject to the
  deployed-version caveat above.
- The Claude plugin marketplace (`upstox/upstox-plugin-marketplace`) now ships two plugins:
  `upstox-mcp` (read-only connector) and `upstox-skill` (can trade, Claude Code only).
  `https://mcp.upstox.com/mcp` answers `401` to an unauthenticated initialize.

## Sources

Checked directly on 2026-07-16, re-opened 2026-12-07:

- <https://upstox.com/developer/api-documentation/mcp-integration/>
- <https://github.com/upstox/mcp-server-upstox-api> (src/index.ts tool registrations)
- <https://github.com/upstox/upstox-plugin-marketplace> (README)
