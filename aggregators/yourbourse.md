---
name: YourBourse Trade Server
region: Global (broker-side platform for MT4, MT5 and crypto brokers)
status: official
trading: true
server_type: local
trading_via: official      # client mode
paper_mode: unknown
confirm_step: tool-flow    # plan then commit token for opening and closing; modify and cancel run directly
auth: password             # YB_LOGIN / YB_PASSWORD; admin can use API keys
asset_classes: []          # instruments depend on broker, not enumerated
bracket_orders: yes  # place_order_plan takes stopLoss and takeProfit
oco_close: unknown
cancel_replace: yes  # modify_order
close_position: yes  # full or partial, plus close_by and close_all
trailing_stop: unknown
extended_hours: unknown
order_tools: [place_order_plan, place_order_commit, modify_order, cancel_order, modify_order_sltp, modify_position_sltp, close_position_plan, close_position_commit, close_by_plan, close_by_commit, cancel_all_orders, close_all_positions_plan, close_all_positions_commit]  # client mode
has_safety: true
source_url: https://github.com/yourbourse/trade-server-mcp
last_verified: 2027-01-01
confidence: high
---

# YourBourse Trade Server

## Overview

`trade-server-mcp` in the `yourbourse` GitHub org (org homepage www.yourbourse.com, "Order Execution and Reporting for MT4, MT5 and Crypto Brokers"). It is a stdio MCP server for the YourBourse Trade Server, which brokers run, so it is listed as an aggregator. Apache-2.0, version 2.2.0 (released 2026-07-02), last commit on main 2026-07-21, 0 stars (2026-12-12).

## How to connect

Claude Desktop: a one-click `.mcpb` extension from the repo's releases, or an `npx -y github:yourbourse/trade-server-mcp` config entry. Codex is supported through `npx`. Env vars: `YB_BASE_URL`, `YB_MODE` (`client` or `admin`), `YB_LOGIN`, `YB_PASSWORD`; admin can use `YB_API_KEY` and `YB_SECRET_KEY`. Your broker must run a YourBourse Trade Server; get the address from them. It runs locally and calls the server's API, so no hosted endpoint was probed.

## Trading scope

Client mode registers 30 tools: 13 that place, change, cancel or close orders, the rest for account monitoring and market data (quotes, depth, candles, currency conversion). Order types are market, limit, stop and stop-limit, with optional stop loss and take profit. Admin mode registers 43 tools plus 4 resources, adding cash transfers, order routing changes, `force_delete_order` and trading on any account.

## Safety / guardrails

- Opening and closing positions (and admin cash transfers) is two calls: a `*_plan` tool previews and returns a random single-use token, valid 5 minutes and bound to that action, and the matching `*_commit` tool executes it. The model can make both calls itself; the tool text tells it to wait for your confirmation.
- **No gate on the rest.** `modify_order`, `cancel_order`, `cancel_all_orders` and both stop loss / take profit tools act at once. Omitting one side in `modify_position_sltp` removes that stop or target. In admin mode routing changes are also direct.
- Order-placing requests are never retried on connection errors; bulk tools report per-item outcomes; client sessions cannot touch other accounts.
- Admin mode is server-wide: only for broker staff.

## Caveats

- Source and tool registration were read, not run. The retry, per-item and account-scope claims above are from the README.
- The `npx` config runs whatever is on the repo's `main` branch, not a pinned release.
- Password-based login stored in env or extension config.
- Single-vendor, young repo, 0 stars.

## Sources

Read 2027-01-01: README, `docs/CONFIGURATION.md` and source (tool registration for both modes,
client trading tools, plan/commit token store).

Read directly on 2026-11-11: README and repo listing of <https://github.com/yourbourse/trade-server-mcp>; GitHub org `yourbourse`.
