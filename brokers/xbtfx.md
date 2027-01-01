---
name: XBTFX
region: Antigua and Barbuda entity (global client base)
status: official
trading: true
server_type: local
trading_via: official
paper_mode: unknown         # demo keys not stated
confirm_step: client-only   # no confirmation step documented
auth: api-key
asset_classes: [forex, crypto, stocks]   # also metals, indices, energies on MT5
bracket_orders: unknown
oco_close: unknown
cancel_replace: yes  # modify_order for pending limit and stop orders
close_position: yes
trailing_stop: unknown
extended_hours: unknown
order_tools: [trade, place_order, modify_order, cancel_order, close_position, modify_position, close_by, reverse_position, close_all, close_symbol]
has_safety: true
source_url: https://github.com/xbtfx/xbtfx-mcp-server
last_verified: 2027-01-01
confidence: high
---

# XBTFX

## Overview

XBTFX's own MCP server for its Trading API, MIT licensed. It trades forex, metals, indices, crypto, stocks and energies on **XBTFX MetaTrader 5** accounts. Official: GitHub `xbtfx` is an Organization named XBTFX with blog `https://xbtfx.com`. Launched 2026-07-01 per a Chainwire press release (found via search, not opened).

## How to connect

```bash
claude mcp add xbtfx-trading -e XBTFX_API_KEY=xbtfx_live_your_key_here -- npx @xbtfx/mcp-trading
```

Auth: an account-bound API key from `console.xbtfx.com`. The README says the API is for XBTFX trading accounts only. The key prefix in the README is `xbtfx_live_`; whether demo keys exist is not stated in the README.

## Trading scope

Tools listed in the README: `get_auth_status`, `get_account`, `get_positions`, `get_orders`, `get_history`, `get_symbols` (400+), `get_symbol`, `get_quote` (max 20 symbols); and ten trading tools: `trade` (market order), `place_order`, `modify_order`, `cancel_order` (pending limit and stop orders), `close_position`, `modify_position`, `close_by`, `reverse_position`, `close_all`, `close_symbol`. That is 18 tools, read from the `server.tool` registrations in `src/index.ts` on 2027-01-01. The README and the docs.xbtfx.com MCP page still omit the three pending-order tools, which were added in the 2026-06-19 commit (package 1.2.0, the latest on npm).

## Safety / guardrails

- No server-side confirmation step in the source. Some tool descriptions (`trade`, `place_order`, `close_all`, `close_symbol`) ask the model to confirm with the user first, which nothing enforces; `close_all` and `reverse_position` are single calls.
- `get_auth_status` reports key permissions; the Trading API authentication page shows an example with `trade` and `read`. How to create a read-only key was not checked.
- Press coverage says the company advises testing read functions first and using limited exposure.

## Caveats

- Repo: 0 stars, last push 2026-09-25, MIT.
- Live key example in docs; start with small size.
- Press detail (no API fee, Skills Hub) comes from promotional releases, not opened here.

## Sources

Read directly on 2026-11-11: <https://github.com/xbtfx/xbtfx-mcp-server> (README and org metadata via the GitHub API)

Re-read 2027-01-01, no change: the same repo (README, `src/index.ts`), <https://docs.xbtfx.com/ai/mcp-server/>, <https://docs.xbtfx.com/trading-api/authentication/>, <https://registry.npmjs.org/@xbtfx/mcp-trading>.
