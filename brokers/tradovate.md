---
name: Tradovate
region: US
status: official
trading: true
server_type: remote  # official hosted (shared with NinjaTrader), Demo/Live URLs; community local servers also exist
source_url: https://docs.ninjatrader.com/mcp
last_verified: 2026-12-07
confidence: high
---

# Tradovate

## Overview

**Changed since the 2026-07-16 check: Tradovate users now have an official MCP server.** Tradovate is
owned by NinjaTrader Group, and NinjaTrader's developer docs describe one MCP server that is "available
only to Tradovate and NinjaTrader users". It is hosted on the `tradovateapi.com` domain, authorizes with
OAuth 2.1 against Tradovate's own authorization servers (`demo.tradovateapi.com`, `live.tradovateapi.com`),
and exposes 29 tools. See the [NinjaTrader entry](ninjatrader.md) for the full tool list, scopes and
guardrails; this page records the Tradovate-specific parts. NinjaTrader's skills repo labels the service a
beta.

Community servers (below) predate it and are now mostly superseded for anyone who just wants an agent on a
Tradovate account.

## How to connect

```bash
# Demo (simulated money), start here
claude mcp add ninjatrader-demo --transport http https://mcp-demo.tradovateapi.com/mcp
# Live (real money)
claude mcp add ninjatrader-live --transport http https://mcp-live.tradovateapi.com/mcp
```

Then `/mcp` and authenticate with your Tradovate login in a desktop browser. The server names
`ninjatrader-demo` / `ninjatrader-live` match NinjaTrader's skills plugin (`NT-NinjaTrader/mcp-skills`).
Both endpoints answer an unauthenticated POST with HTTP 401 and OAuth discovery headers (checked
2026-12-07, no authentication attempted).

## Trading scope

Futures and event contracts: place, modify and cancel orders (with OCO/OSO brackets), flatten positions,
dry-run an order with `estimate_order`, read portfolio, quotes, depth of market, history and performance,
set risk limits and price alerts. Details in the NinjaTrader entry.

## Safety / guardrails

- Per-permission OAuth consent (Orders: Full Access is the trading scope); read-only grants are possible.
- Six of seven write tools carry the MCP destructive-action hint, so most clients ask before running them.
- Orders pass the platform's pre-trade risk engine; optional per-connection exposure/volume caps and a
  product allowlist. Demo and Live are separate servers.

## Caveats

- Beta label comes from NinjaTrader's skills repo; docs pages do not mention it. Expect changes.
- Not enumerated over MCP (needs OAuth, not attempted); tool count is from the docs reference page.
- Community servers, state as of 2026-12-07 via GitHub API:
  - 0xjmp/mcp-tradovate: 22 stars, Go, last push and latest release (v0.0.10) both 2025-03-07, about 21
    months stale. Verify against the current Tradovate API before trusting it with orders.
  - ozmnf4/tradovate-mcp: 2 stars, pushed 2026-04-05 (has a `tv_place_order` tool per the earlier check).
  - alexanimal/tradovate-mcp-server (1 star, 2025-03), lwsinclair/TradovateMCPServer (0 stars, 2025-07),
    ocrosby/market-bridge (7 stars, Python, pushed 2026-04-19, bridges Tradovate/Bookmap/Thinkorswim data).
    Not re-read.
- CrossTrade (independent vendor) also runs a hosted MCP with `Tv_` tools for linked Tradovate accounts,
  on its Elite plan, per its llms.txt; see the NinjaTrader entry.

## Sources

Checked directly on 2026-12-07:

- <https://docs.ninjatrader.com/mcp>, `/mcp/connect`, `/mcp/authentication`, `/mcp/tools`
- <https://github.com/NT-NinjaTrader/mcp-skills>
- <https://mcp-demo.tradovateapi.com/mcp> and <https://mcp-live.tradovateapi.com/mcp> (401 only)
- <https://github.com/0xjmp/mcp-tradovate> (repo metadata and releases via API)
- <https://github.com/ozmnf4/tradovate-mcp>, a GitHub repository search for "tradovate mcp"
- <https://crosstrade.io/llms.txt>
