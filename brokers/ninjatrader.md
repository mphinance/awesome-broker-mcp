---
name: NinjaTrader
region: US
status: official
trading: true
server_type: remote  # official hosted, OAuth 2.1, separate Demo/Live URLs; community local bridges and CrossTrade also exist
source_url: https://docs.ninjatrader.com/mcp
last_verified: 2026-12-07
confidence: high
---

# NinjaTrader

## Overview

**Changed since the 2026-07-16 check: NinjaTrader now ships an official MCP server.** It is documented
at docs.ninjatrader.com/mcp, hosted on the Tradovate API domain, and open to Tradovate and NinjaTrader
accounts. It is remote (nothing to install), authorizes with OAuth 2.1 against your NinjaTrader/Tradovate
login, and exposes 29 tools (docs tool reference, counted 2026-12-07): account and portfolio reads, market
data, history and performance reports, risk settings, alerts, and order placement and management. It covers
futures and event contracts. NinjaTrader's own `NT-NinjaTrader/mcp-skills` repo (Apache-2.0, created
2026-07-19, last pushed 2026-12-05) labels the service a beta. The same server backs the Tradovate entry.

Before this, the only routes were community servers (still listed below) and CrossTrade, an independent
vendor with its own hosted MCP.

## How to connect

```bash
# Demo (simulated money), start here
claude mcp add ninjatrader-demo --transport http https://mcp-demo.tradovateapi.com/mcp
# Live (real money)
claude mcp add ninjatrader-live --transport http https://mcp-live.tradovateapi.com/mcp
```

Then run `/mcp` and authenticate; the first connection opens the OAuth flow in a desktop browser. Each URL
hosts one environment with completely separate accounts. Optional skills plugin for Claude Code:
`/plugin marketplace add NT-NinjaTrader/mcp-skills` then `/plugin install ninjatrader@mcp-skills`.
Both endpoints answer an unauthenticated POST with HTTP 401 and OAuth discovery headers (checked 2026-12-07,
no authentication attempted).

## Trading scope

Futures and event contracts on a NinjaTrader/Tradovate account. Tools: `place_order` (with OCO/OSO bracket
legs, which are signed offsets from the entry price, not absolute prices), `modify_order`, `cancel_order`
(one or all working orders), `close_position` (one symbol or all), `estimate_order` (dry-run margin, fees
and feasibility), plus `my_portfolio`, `search_contracts`, `market_snapshot`, `market_history`,
`dom_snapshot`, order/fill/position/cash/balance history, `performance_summary`, `risk_settings`,
`update_risk_settings`, alerts, an economic and earnings calendar, and a `describe` help tool.

## Safety / guardrails

- OAuth consent screen: the account owner approves per-permission scopes (Orders: Full Access for trading,
  Risks: Full Access for risk changes, Alerts: Full Access, plus read scopes). Enforced server-side per tool.
- Six of the seven write tools (`place_order`, `modify_order`, `cancel_order`, `close_position`,
  `update_risk_settings`, `dismiss_alert`) carry the MCP destructive-action hint, so most clients pause
  for approval. `create_alert` does not.
- Every order goes through the platform's normal pre-trade risk engine (margin, position limits, loss
  limits, liquidation-only status). Optional per-connection exposure and volume caps and a product
  allowlist can be set at approval time. `place_order` returns `ok`, `blocked`, `rejected` or `failed`.
- Demo and Live are separate servers; a Demo connection cannot reach Live. The agent cannot move funds or
  change login credentials.
- NinjaTrader's own skills repo says its skills propose orders and never submit them; that describes the
  skills, not the server, which can place orders when you grant the Trade scope.

## Caveats

- Marked beta in NinjaTrader's skills repo; the docs pages themselves read as general availability.
  Expect tool and scope changes.
- Available only to Tradovate and NinjaTrader users. Whether every NinjaTrader account type (for example
  an account only connected through a third-party broker) is eligible is not stated; unverified.
- The `describe` tool and the server's live tool list were not enumerated over MCP (that needs OAuth, which
  I did not attempt); the 29-tool count comes from the docs reference page.
- Community and third-party routes remain, and are the only options for a local NT8 desktop bridge:
  - ozmnf4/ninjatrader-mcp (37 stars as of 2026-12-07, JavaScript, last push 2026-04-05; earlier note that
    it had a single commit was not re-checked). Reads positions, places orders, reads NinjaScript
    indicator values via a local NT8 add-on port.
  - Other repos from a GitHub search on 2026-12-07: WelokkDev/ninjatrader-mcp (7 stars, pushed
    2026-11-19), anfs-pain/ninjatrader-mcp (7 stars), hoquet98/ninjatrader-mcp (2). Not read.
  - CrossTrade (independent vendor, not affiliated with NinjaTrader Group) hosts
    https://app.crosstrade.io/v1/api/mcp (Streamable HTTP, OAuth 2.1, scopes `mcp:read` / `mcp:trade`). Its
    llms.txt (2026-12-07) says an active Elite subscription is required for tool calls ($99/month per its
    own page); it drives the NT8 desktop through its add-on and adds Tradovate `Tv_` tools for linked
    Tradovate accounts. Its llms.txt itself calls native NinjaTrader MCP "a separate brokerage-account
    integration".
- EXCLUDED AS UNVERIFIABLE (from 2026-07-16): a 'schroeder247' Rust server claiming 88 tools; the GitHub
  URL 404ed then and was not re-checked.
- The old NinjaTrader forum thread requesting MCP (discourse.ninjatrader.com/t/model-context-protocol-mcp/4159)
  was not re-read; its "no staff reply" status is superseded by the official docs.

## Sources

Checked directly on 2026-12-07:

- <https://docs.ninjatrader.com/mcp> (overview), `/mcp/connect`, `/mcp/authentication`, `/mcp/safety`,
  `/mcp/pre-trade-risk`, `/mcp/tools`
- <https://github.com/NT-NinjaTrader/mcp-skills> (README, repo metadata)
- <https://mcp-demo.tradovateapi.com/mcp> and <https://mcp-live.tradovateapi.com/mcp> (unauthenticated
  initialize returned 401 with OAuth metadata, nothing else)
- <https://crosstrade.io/llms.txt>
- <https://github.com/ozmnf4/ninjatrader-mcp> and a GitHub repository search for "ninjatrader mcp"
