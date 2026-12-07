---
name: OANDA
region: Global (US / UK / EU / APAC)
status: community
trading: true
server_type: local  # stdio
source_url: https://developer.oanda.com/
last_verified: 2026-12-07
confidence: medium
---

# OANDA

## Overview

OANDA has no official MCP server: developer.oanda.com (re-fetched 2026-12-07) contains no "MCP" string
and still presents REST v20, FIX, MT4 and SDKs. The community picture changed since 2026-07-16: the
previous only order-capable repo, BJLG-92/oanda-mcp-server (a FastAPI REST app that only claimed MCP
compatibility), now returns 404 on the GitHub API. In its place there are genuine MCP servers with gated
order tools. All are one-person projects with 0 to 2 stars.

## How to connect

No install command is given here, deliberately. These are unaudited single-author projects that can place
orders with your OANDA token; read the source first and start on a practice account. The two I read both
run as local stdio servers configured through environment variables (`OANDA_API_TOKEN`, `OANDA_ENV`).

## Trading scope

Forex and CFDs on the OANDA v20 API. Read verified in source (2026-12-07):

- florinel-chis/oanda-mcp (v0.2.0, MIT, FastMCP, created 2026-07-16, pushed 2026-07-17, 2 stars, 1
  commit): 22 read tools (accounts, candles, pricing, order and position books, orders, trades,
  positions, transactions) plus 7 write tools: `configure_account`, `create_order` (market, limit, stop,
  market-if-touched, with optional TP/SL/trailing), `replace_order`, `cancel_order`, `close_trade`,
  `set_trade_orders`, `close_position`. Write tools are registered only when `OANDA_MCP_ENABLE_TRADING`
  is set. Defaults to the practice host; `OANDA_ENV=live` is opt-in.
- HappyCool121/oanda-mcp (created 2026-12-03, pushed 2026-12-03, 0 stars, 1 commit; official MCP Python SDK,
  stdio): read tools plus write tools for order execution with a preview-then-confirm payload flow. Its
  README says PRACTICE ACCOUNTS ONLY, not production-audited, no live account used to build or test it.
  Kill switch `OANDA_TRADING_DISABLED` defaults on in its docs. I counted `@app.tool` registrations in
  `server.py` but did not enumerate the exact tool names.
- aobathree/oanda-mcp: read-only by design (0 stars, last push 2026-07-24).

## Safety / guardrails

- florinel-chis: write tools absent unless explicitly enabled; practice by default; refuses to bind a
  non-loopback host without `--allow-remote`; no per-order confirmation step in the server.
- HappyCool121: practice-only pinning, a trading kill switch, an autonomy setting, and execution only of a
  confirmed previewed payload, per its README (not tested by me).

## Caveats

- No official OANDA server. An SEO blog claiming otherwise is unreliable.
- Not tested: I read source and READMEs, I did not run any server or call any OANDA API.
- Both order-capable servers are days to months old, 0 to 2 stars, no releases audited, single maintainers.
  Treat maturity as unproven. Never point them at a live account untested.
- Other repos seen in a GitHub search on 2026-12-07 and not read: hvilleg-dev/OANDA-MCP (claims
  "production-ready", 0 stars, pushed 2026-11-05), SleepingTalent/oanda-mcp-server (0 stars, pushed
  2026-06-08), LegitCodeRed/oanda-mcp-server (0 stars, 2025-10).
- Previous version of this page: BJLG-92/oanda-mcp-server was verified in July to have no MCP SDK; it is
  now gone (404), so that finding is moot.
- Strong DIY-wrapper candidate still: the v20 REST API is stable and well documented.

## Sources

Checked directly on 2026-12-07:

- <https://developer.oanda.com/>
- <https://github.com/florinel-chis/oanda-mcp> (README, pyproject, tool registration in `src/oanda_mcp/tools/`)
- <https://github.com/HappyCool121/oanda-mcp> (README, `src/oanda_mcp/server.py`)
- <https://github.com/aobathree/oanda-mcp> (repo metadata)
- <https://api.github.com/repos/BJLG-92/oanda-mcp-server> (404)
- a GitHub repository search for "oanda mcp"
