---
name: Wealthsimple
region: Canada
status: community
trading: true            # only via an unofficial, ToS-violating community server; see the 2026-12-07 note
server_type: remote + local  # remote content server; unofficial local trading server
source_url: https://github.com/lwsinclair/wealthsimple-mcp-server
last_verified: 2026-12-07
confidence: high
---

# Wealthsimple

## Overview

An MCP server named for Wealthsimple exists but it is NOT a brokerage connection.
lwsinclair/wealthsimple-mcp-server is a third-party server exposing five tools over
Wealthsimple's PUBLIC content only: search_wealthsimple_promotions,
search_wealthsimple_help_centre, get_wealthsimple_help_centre_article,
get_wealthsimple_status and get_wealthsimple_news. It reads no account data, no
positions, and places no trades. Wealthsimple publishes no official MCP server and no
public developer API.

> ### Update 2026-12-07: an unofficial server that can trade now exists
>
> [`noahchalifour/ws`](https://github.com/noahchalifour/ws) (`ws-mcp`, Rust, Apache-2.0,
> created and last pushed 2026-11-14, 0 stars, no releases) is an **unofficial** MCP server
> over Wealthsimple's private web-app GraphQL API. Reading its source, the trade router
> registers `preview_order`, `place_order` and `cancel_order` (plus read tools for
> accounts, positions, activities, search, quotes, pending orders and order status, and a
> `limits_status` tool). So `trading: true` now holds for **that** server, not for
> Wealthsimple and not for the `lwsinclair` content server below. Its guardrails, from its
> README and config source (not exercised by us): a mode picked at setup (`read`, `paper`
> or `trade`; Docker image defaults to `read`), a preview ticket before placing, per-order
> and per-day value caps, an orders-per-day cap, optional limit-only mode, and an audit
> log. Its own README warns this "may conflict with Wealthsimple's terms". Wealthsimple's
> ToS prohibits API-based trading (see Caveats), so account termination risk is real. There
> is still no official Wealthsimple MCP server or public API.

## How to connect

```bash
Deploy to Cloudflare Workers (yarn deploy), then connect via npx mcp-remote to <your-worker>.workers.dev/sse; or run locally with yarn start at http://localhost:8787/sse
```

## Trading scope

none — public marketing/help content only, zero account access

## Caveats

- MISATTRIBUTION TRAP: mcp.so, MseeP and MCPlane list this as an official Wealthsimple
  server. It is not. The repo github.com/wealthsimple/wealthsimple-mcp-server returns
  HTTP 404, and a search of the real Wealthsimple GitHub org returns 'No repositories
  matched your search' for 'mcp'. The actual owner is the individual user lwsinclair.
- Despite the name, this gives an AI assistant zero brokerage capability — it is a
  help-centre/promotions/status wrapper. Do not file it as a broker connector.
- Other community repos seen on GitHub in Dec 2026, README-checked only: `rnnh-code/unofficial-wealthsimple-agent-cli`
  and `induction-axiom/ai-connector-for-your-wealthsimple` and `fredwang1012/personal-finance-mcp`
  (all state read-only, via SnapTrade, a private pipeline, or Plaid), `sourman/unofficial-wealthsimple-trading-mcp`
  (README is only a title, so unverified). The `lwsinclair` repo has not been pushed since 2025-05-14.
- A second community repo, tatianathevisionary/wealthsimple-mcp, is explicitly Help
  Center only (7 tools over the public Zendesk JSON API, no auth, no account data).
- Wealthsimple offers no official developer API. Its Terms of Service PROHIBIT
  API-based trading, and the platform detects orders submitted outside official apps;
  flagged accounts receive warnings and face termination. Any 'trading MCP' built on
  unofficial GraphQL wrappers (e.g. ws-api, Wsimple) carries account-termination risk.
- No hosted/shared instance is provided — the user must self-deploy to their own
  Cloudflare Workers account.
- Read-only account data may be reachable via third-party aggregators (SnapTrade), but
  that is an aggregator route, not a Wealthsimple MCP server.

## Sources

Checked directly on 2026-07-16; lwsinclair README, the Wealthsimple org repo list (still no MCP
repo, `wealthsimple/wealthsimple-mcp-server` still 404), `llms.txt` (no MCP mention) and the
community repos above re-opened 2026-12-07:

- <https://github.com/noahchalifour/ws> (source: `crates/ws-mcp/src/tool.rs`)

- <https://github.com/lwsinclair/wealthsimple-mcp-server>
- <https://github.com/orgs/wealthsimple/repositories?q=mcp>
- <https://github.com/wealthsimple/wealthsimple-mcp-server>
