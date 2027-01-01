---
name: Freedom24 (Tradernet)
region: Freedom24 / Tradernet customers (country availability not checked)
status: official
trading: true
server_type: remote
trading_via: official
paper_mode: unknown       # README suggests a dedicated test account, no paper mode stated
confirm_step: client-only # orders_put executes directly; the one-time-code session is not required with API keys
auth: api-key             # API key and secret as HMAC headers
asset_classes: [stocks]   # stock tickers in the order schema; other classes not confirmed
bracket_orders: no        # orders_put has no stop-loss or take-profit argument; set them afterwards
oco_close: unknown
cancel_replace: no        # no order-modify tool registered
close_position: unknown
trailing_stop: yes        # stoploss_trailing_percent on orders_set_stop_loss
extended_hours: yes       # expiration_id 2 is Day+Ext
order_tools: [orders_put, orders_delete, orders_set_stop_loss]
has_safety: true
source_url: https://github.com/tradernet-api/tradernet-mcp-claude
last_verified: 2027-01-01
confidence: medium
---

# Freedom24 (Tradernet)

## Overview

Tradernet, the platform behind Freedom24, publishes a hosted MCP endpoint plus client packages under its GitHub org `tradernet-api` ("tradernet.com/freedom24.com API Support", blog tradernet.com). Repos exist for Claude Desktop, Codex and Cursor (created and pushed August 2026, MIT, tiny star counts). Tradernet's own API site has a page titled "Tradernet MCP" at `tradernet.com/tradernet-api/mcp`.

## How to connect

Endpoint: `https://tradernet.com/mcp/tn`. The Claude Desktop package uses the `mcp-remote` bridge with an API key and secret sent as `X-TN-API-Key` and `X-TN-API-Secret` headers (HMAC), created at `tradernet.com/tradernet-api/auth-api`. A session id (`X-TN-SID`) route exists for login-based tools.

Endpoint probe, 2027-01-01: unauthenticated `initialize` and `tools/list` both returned `200` (server `tn-mcp` 1.27.1). No tool was called. Opened in a browser, the endpoint shows setup steps for Cursor and Claude Desktop.

## Trading scope

61 tools in the live `tools/list`: quotes, portfolio, orders, news, alerts, watchlists, analytics, tariffs, reports. Order tools: `orders_put` (market, limit, stop or stop limit; buy, buy on margin, sell, sell short; day, day plus extended hours, or GTC), `orders_delete` and `orders_set_stop_loss` (stop loss, take profit or trailing stop on an open position). Examples in the schemas are stock tickers such as `AAPL.US`; an options reference tool exists, but whether options can be ordered is not stated. Orders can also target a linked account through `client_*` arguments.

## Safety / guardrails

- README warns that every call runs against a real Tradernet account and recommends a dedicated test account.
- README says Claude Desktop has no write-guard hook and tells the assistant to confirm with you before mutating tools. That is a prompt-level rule, not enforced by the server.
- The server's own `initialize` instructions state: "No money-movement tools exist: there is no cash withdrawal/payout and no internal or account-to-account transfer". Order tools are still there.
- **No confirmation step on orders.** The `orders_put` description calls it a "DESTRUCTIVE WRITE" that "spends real money", and it takes no confirm argument. The one-time-code tools (`orders_open_security_session`, `orders_confirm_security_session`) are not a gate: their descriptions say they are "NOT REQUIRED for HMAC-keypair trading". The README's note that live orders "may also need" them predates or contradicts that.
- Write tools carry `destructiveHint`, so a client that honours it can prompt you.

## Caveats

- Credentials are a full-access API key and secret held in local env files; the server itself is hosted by Tradernet.
- Official status rests on the org linked from the broker's site and its API docs page; the repos are small and young (v1.0.0).
- Passing both a stop loss and a take profit to `orders_set_stop_loss` creates two orders but returns one ID. Its description warns that cancelling only that ID leaves the other live.
- No tool was called, so behaviour is from the schemas.

## Sources

Read directly on 2027-01-01: the live `tools/list` and landing page at <https://tradernet.com/mcp/tn>, and the repo README (unchanged since 2026-08-05).

Read directly on 2026-11-11: <https://github.com/tradernet-api/tradernet-mcp-claude>, <https://tradernet.com/tradernet-api/mcp> (title and index only), GitHub org `tradernet-api`.
