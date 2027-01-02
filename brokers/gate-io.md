---
name: Gate (Gate.io)
region: Global
status: official
trading: true
server_type: remote
trading_via: official     # /mcp/exchange endpoint, still HTTP 404 at probe on 2027-01-02
paper_mode: available     # keyless /mcp endpoint offers simulation
confirm_step: unknown     # OAuth scopes gate access, no confirm step described
auth: oauth               # Gate OAuth2 with trade scopes
asset_classes: [crypto, futures, options, cfds, stocks]  # spot, futures, options, delivery, CFD and stock domains
bracket_orders: unknown
oco_close: unknown
cancel_replace: yes  # amend tools for spot, futures and options
close_position: partial  # CFD and stock domains only
trailing_stop: partial  # futures trail orders
extended_hours: unknown
order_tools: [cex_fx_create_fx_order, cex_fx_amend_fx_order, cex_spot_amend_spot_order, cex_options_amend_options_order, cex_fx_create_trail_order, cex_cfd_close_position, cex_stock_close_stock_position]  # partial list, from the repo's tool catalogue
has_safety: true
source_url: https://github.com/gate/gate-mcp
last_verified: 2027-01-02
confidence: medium
---

# Gate (Gate.io)

## Overview

Gate publishes an official, MIT-licensed MCP server (`gate/gate-mcp`, 46 stars, last push 2026-11-04) hosted at `api.gatemcp.ai`, split into several endpoints by function. It also ships an official CLI (`gate/gate-cli`) and a skills marketplace (`gate/gate-skills`). A local variant exists in `gate/gate-local-mcp`.

## How to connect

| Endpoint | Auth |
|---|---|
| `https://api.gatemcp.ai/mcp` | none, CEX public data and simulation |
| `https://api.gatemcp.ai/mcp/exchange` | Gate OAuth2, CEX private trading and account |
| `https://api.gatemcp.ai/mcp/dex` | Google or Gate OAuth, DEX wallet and swap |
| `https://api.gatemcp.ai/mcp/info`, `/mcp/news`, `/mcp/docs` | none, research data |

```bash
mcporter config add gate-mcp --url https://api.gatemcp.ai/mcp/exchange --auth oauth
```

Transport is Streamable HTTP with SSE fallback.

## Trading scope

Per the README: spot, futures, options and delivery orders, POV, chase, trigger and trailing orders, strategy bots, earn products, flash swap, multi-collateral loans, wallet transfers and sub-account balances, plus CFD and stock domains. The exchange endpoint's registration ceiling is stated as 310 tools, filtered by authorization and policy.

The repo's tool catalogue includes `cex_fx_create_fx_order`, `cex_fx_amend_fx_order`, `cex_spot_amend_spot_order` and `cex_options_amend_options_order`, futures trailing orders (`cex_fx_create_trail_order`), and position closes for the CFD and stock domains (`cex_cfd_close_position`, `cex_stock_close_stock_position`).

## Safety / guardrails

OAuth2 scopes gate access (`base`, `spot_trade`, `futures_trade`, `earn`, `cfd`, `stock`). The README says `base` is not read-only. The CLI supports an "Agentic subaccount" authorization flow; the skills pack says real transactions are not part of its default checks. Per-tool permissions are in the repo's `gate-exchange` docs.

## Caveats

- **The trading endpoints are still down (re-probed 2027-01-02).** `/mcp`, `/mcp/exchange` and `/mcp/dex` return HTTP 404, as
  they did on 2026-12-12. `/mcp/info`, `/mcp/news` and `/mcp/docs` work. So you cannot currently trade through the hosted server.
- What we saw on 2026-12-12: an unauthenticated `initialize` POST to `/mcp`, `/mcp/exchange` and `/mcp/dex` returned HTTP 404 with an empty body (tried with two user agents), while `/mcp/info`, `/mcp/news`, `/mcp/docs` and `/mcp/open/info` returned 200. The README (unchanged since 2026-11-04) still lists all of them, and the OAuth metadata at `api.gatemcp.ai/.well-known/oauth-protected-resource/mcp/exchange` is still served, so this could be an outage or gating rather than a removal; we found no announcement. Users report the same in the repo's issues: [#14](https://github.com/gate/gate-mcp/issues/14) (404 on `/mcp/exchange`, opened 2026-10-01) and [#16](https://github.com/gate/gate-mcp/issues/16) (503s from 2026-11-17).
- Earlier probe, 2026-11-11 (unauthenticated initialize POST, default curl user agent): `/mcp` and `/mcp/exchange` returned HTTP 503 `{"error":"mcp_disabled","message":"MCP service is temporarily disabled"}`; `/mcp/info` returned HTTP 200 (server "Gate Info", read-only research data). So the trading endpoints were switched off at probe time, despite the README. Recheck before relying on them.
- The README covers CEX, DEX, news and CFD; the DEX endpoint is on-chain and not the exchange account.
- Skills (`gate/gate-skills`, 51 stars) drive the CLI for private reads and writes; no license file detected on that repo or on `gate-cli`.

## Sources

Checked directly on 2026-12-12 (`gate-mcp` README, repo metadata, issues #14 and #16, endpoint probes).
The repos were re-read 2027-01-01 (`gate-mcp` unchanged since 2026-11-04) and the endpoints re-probed 2027-01-02:

- <https://github.com/gate/gate-mcp>
- <https://github.com/gate/gate-skills>
- <https://github.com/gate/gate-cli>
- <https://api.gatemcp.ai/mcp> (probe)
