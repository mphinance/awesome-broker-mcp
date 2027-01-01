---
name: SnapTrade
region: US (broker coverage varies)
status: official
trading: true
server_type: remote
trading_via: official      # trading server
paper_mode: unknown
confirm_step: tool-flow    # place requires preview_token from matching preview
auth: oauth                # OAuth 2.0 + PKCE, DCR
asset_classes: [stocks, etfs, options, futures]   # futures on tastytrade; no crypto orders
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [Trading_previewSimpleOrder, Trading_placeSimpleOrder, Trading_cancelOrder]
has_safety: true
source_url: https://docs.snaptrade.com/docs/mcp-server
last_verified: 2027-01-01
---

# SnapTrade

## Overview

Hosted, official MCP servers aggregating multiple brokers. As of 2026-11-11 the docs
describe two servers: a read-only **portfolio** server and a **trading** server that adds
order preview, placement and cancellation. Neither can move money or change account
settings. (An earlier version of this page said the server was read-only; the docs now
document a trading server.) For SnapTrade Personal users only, not developer or partner
API keys; a free Personal account with at least one linked brokerage is required.

## How to connect

Hosted endpoints:

- Portfolio (read-only): `https://agent.snaptrade.com/mcp/portfolio`
- Trading: `https://agent.snaptrade.com/mcp/trading`
- `https://mcp.snaptrade.com/mcp` remains an alias of the portfolio server for existing connectors.

**Claude**: Settings → Connectors → Add custom connector → paste the URL.
**ChatGPT**: chatgpt.com/plugins → + → Add custom MCP server, set authentication to OAuth.
**Perplexity**: a SnapTrade connector is in Perplexity's connector store.

Account numbers, including masked ones, are removed from MCP responses (per the docs).

**Auth**: OAuth 2.0 authorization-code + PKCE, with Dynamic Client Registration
(RFC 7591) and token introspection (RFC 7662). Tokens are scoped `read` on the portfolio server; the trading server adds `trade` when you approve trading. Your SnapTrade `userId`/`userSecret`
and brokerage credentials are never exposed to the AI assistant — SnapTrade resolves
identity from the token, not the credentials.

Broker coverage: the MCP docs page does not enumerate brokers (it mentions Alpaca as an
example and tastytrade for futures). Use the `list_supported_brokerages` tool or
SnapTrade's Brokerage Integrations page. The earlier list (Robinhood, Schwab, Fidelity,
Vanguard, E\*TRADE, Alpaca, Tradier, Trading 212) does not trace to the cited page and is
unverified.

## Trading scope

Portfolio server: none (read-only, now including portfolio, income and wealth-rank summary tools;
`request_connection_link` only generates a single-use link that expires after 5 minutes). The docs
no longer state tool counts. Trading server adds
`Trading_previewSimpleOrder`, `Trading_placeSimpleOrder` and `Trading_cancelOrder`.
Stocks and ETFs (including fractional where the brokerage allows), single-leg and
multi-leg options, and futures and futures options on tastytrade. Crypto orders are not
available. All subject to what each brokerage and account allows.

## Safety / guardrails

- Placement requires a `preview_token` (valid 5 minutes) from a matching preview, so an
  order cannot be placed without a preview.
- Tools are annotated read vs write; `Trading_placeSimpleOrder` and `Trading_cancelOrder`
  are `destructiveHint: true`.
- Assistant instructions tell it to show the preview and wait for your confirmation, but
  the docs note this depends on the client following them; the token does not prove you
  confirmed.
- Short-lived tokens, revocable anytime under Settings → Connected apps in the SnapTrade
  dashboard (this does not disconnect brokerage connections).

## Caveats

- Trading access is not yet available for every account; if it is not enabled, consent is
  read-only and trading tools are unavailable. It also needs a brokerage connection with
  trade access.
- Previews estimate cost for single-equity orders only; other orders get a "no quote"
  warning. A placed order is submitted to the brokerage, not necessarily filled.
- Pricing is not covered on the MCP page (free Personal tier only is stated). Both endpoints return 401 with OAuth metadata to an unauthenticated POST (probed 2026-11-11; scope `read` on portfolio, `read trade` on trading).
- Both servers still accept older tool names for existing clients, and the docs say their tool
  list is not the full inventory. Check `tools/list` for what your client can call.
- Community alternative for the underlying API:
  [`dangelov/mcp-snaptrade`](https://github.com/dangelov/mcp-snaptrade) (Go, last commit
  2025-05-21). Its `place_order` tool sends the order directly, with no preview step.

## Sources

Re-checked 2027-01-01: <https://docs.snaptrade.com/docs/mcp-server>,
<https://docs.snaptrade.com/llms.txt> and the community repo's source. Endpoints were not
re-probed.
