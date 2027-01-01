---
name: Wealthsimple
region: Canada
status: community
trading: true
server_type: local           # ws-mcp; the help-centre server below is remote
trading_via: community      # noahchalifour/ws (ws-mcp), local
paper_mode: available       # read, paper and trade modes; read is the default
confirm_step: tool-flow     # single-use ticket from preview_order; approval above 250.00
auth: password              # private web-app GraphQL API
asset_classes: [stocks, etfs]   # XEQT and SHOP:TSX in the tool schema
bracket_orders: no
oco_close: unknown
cancel_replace: no  # cancel only, no modify tool
close_position: unknown
trailing_stop: no  # market, limit and stop-limit sell only
extended_hours: unknown
order_tools: [preview_order, place_order, cancel_order]  # ws-mcp community server
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://github.com/lwsinclair/wealthsimple-mcp-server
last_verified: 2027-01-01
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
public developer API. The only trade-capable route is an unofficial, brand-new local
server (noahchalifour/ws, see Trading scope and Caveats), which is why `trading` is `true`.

## How to connect

```bash
Deploy to Cloudflare Workers (yarn deploy), then connect via npx mcp-remote to <your-worker>.workers.dev/sse; or run locally with yarn start at http://localhost:8787/sse
```

## Trading scope

lwsinclair/wealthsimple-mcp-server: none, public marketing/help content only, zero account access.

noahchalifour/ws (`ws-mcp`, unofficial, local, Rust, Apache-2.0): registers `preview_order`, `place_order`, `cancel_order` and `limits_status` over Wealthsimple's private web-app GraphQL API when `mode = "trade"`. Modes are `read`, `paper` (simulated against live quotes) and `trade`. Orders go through a single-use ticket from `preview_order`. Shipped default limits in `config.toml`: max order value 500.00, max daily spend 1000.00, 5 orders per day, limit orders only, market hours only, approval above 250.00 given in your own terminal or its dashboard (`approve_in_chat` is off by default). Order types: market, limit and stop-limit sells. Read 2027-01-01 from the README, `config.toml`, `server.rs`, `tool.rs`.

## Caveats

- MISATTRIBUTION TRAP: mcp.so, MseeP and MCPlane list this as an official Wealthsimple
  server. It is not. The repo github.com/wealthsimple/wealthsimple-mcp-server returns
  HTTP 404, and a search of the real Wealthsimple GitHub org returns 'No repositories
  matched your search' for 'mcp'. The actual owner is the individual user lwsinclair.
- Despite the name, this gives an AI assistant zero brokerage capability — it is a
  help-centre/promotions/status wrapper. Do not file it as a broker connector.
- A second community repo, tatianathevisionary/wealthsimple-mcp, is explicitly Help
  Center only (7 tools over the public Zendesk JSON API, no auth, no account data). On
  2027-01-01 the repo could no longer be cloned without credentials (private or removed).
- TRADING-CAPABLE BUT UNOFFICIAL AND BRAND NEW: noahchalifour/ws (created 2026-11-14, last push 2026-11-14, 0 stars, Apache-2.0, not archived; description "Unofficial Wealthsimple MCP Server and CLI"). Same GraphQL API as the Wealthsimple web app; its README says Wealthsimple has no public API, the API can change without notice and automated access may conflict with Wealthsimple's terms. Treat as high ToS and account-termination risk (see below) and unaudited code. Not run against a live account by this list. The previously listed addu390/ws now returns 404 on the GitHub API, while the new repo's README still says `git clone https://github.com/addu390/ws.git`; whether this is a rename or a copy was not established.
- Wealthsimple offers no official developer API. Its Terms of Service PROHIBIT
  API-based trading, and the platform detects orders submitted outside official apps;
  flagged accounts receive warnings and face termination. Any 'trading MCP' built on
  unofficial GraphQL wrappers (e.g. ws-api, Wsimple) carries account-termination risk.
- No hosted/shared instance is provided — the user must self-deploy to their own
  Cloudflare Workers account.
- Read-only account data may be reachable via third-party aggregators (SnapTrade), but
  that is an aggregator route, not a Wealthsimple MCP server.

## Sources

lwsinclair and noahchalifour repos checked directly on 2027-01-01 (no new commits in either); the Wealthsimple org search on 2026-11-11:

- <https://github.com/lwsinclair/wealthsimple-mcp-server>
- <https://github.com/noahchalifour/ws> (README, config.toml, ws-mcp source; addu390/ws returned 404 on 2026-12-07)
- <https://github.com/orgs/wealthsimple/repositories?q=mcp>
- <https://github.com/wealthsimple/wealthsimple-mcp-server>
