---
name: TradeZero
region: US, Canada, International
status: official
trading: true
server_type: remote
source_url: https://developer.tradezero.com/docs/documentation/mcp
last_verified: 2026-12-07
confidence: high
---

# TradeZero

## Overview

TradeZero runs an **official hosted MCP server** at `https://webapi.tradezero.com/mcp`,
documented in its Developer Portal ("TradeZero MCP"). Its change log dates the launch to
**2026-08-08**, and says TradeZero Canada clients got the Trading API and MCP on
2026-09-29. It exposes **21 tools (14 read, 7 write)** covering accounts, positions, P&L,
equity/option/multi-leg orders, and the short-locate workflow. This entry previously said no
MCP existed (checked 2026-07-16, before the launch) and then listed TradeZero as reachable only
via [ConnectTrade](../aggregators/connecttrade.md) (2026-10-09, which missed this page); both
are superseded. ConnectTrade is still an alternative route.

## How to connect

Remote Streamable HTTP with OAuth 2.0 sign-in; you need a TradeZero login and an MCP client
that supports remote servers with OAuth. Do not put API keys in the client.

```bash
claude mcp add --scope user --transport http tradezero https://webapi.tradezero.com/mcp
```

Then run `/mcp`, select `tradezero` and complete OAuth. The guide also covers Claude
(custom connector), ChatGPT (Business/Enterprise/Edu on the web with Developer mode; Free, Plus
and Pro are not supported), Perplexity (paid), Grok (paid), Cursor and VS Code (Copilot Agent
mode). An unauthenticated POST `initialize` returns 401 with a `WWW-Authenticate` pointer to
OAuth protected-resource metadata, so the endpoint is live.

The separate REST + WebSocket API (`https://webapi.tradezero.com`, keys from the Portal) still
exists for DIY work and is not needed for the MCP.

## Trading scope

Tools per the guide (read 2026-12-07):

- **Read (14):** `list_accounts`, `get_account`, `get_account_pnl`, `get_positions`,
  `get_closed_positions`, `get_routes`, `get_todays_orders`, `get_order`,
  `get_historical_orders`, `get_historical_orders_paginated`, `is_easy_to_borrow`,
  `get_locate_inventory`, `get_locate_history`, `get_cash_transactions`.
- **Write (7):** `create_order`, `cancel_order`, `cancel_all_orders`, `locate_quote`,
  `accept_locate`, `cancel_locate`, `sell_locate`.

`create_order` takes securityType `Stock`, `Option` or `Mleg` (multi-leg via a JSON `legsJson`
array), with order types Market, Limit, Stop, StopLimit. Short locates (quote, accept, inventory,
sell-back) work on **live accounts only**. **No market data:** the hosted server does not return
quotes, option chains or charts, so the assistant must be given limit prices. Not listed:
transfers or withdrawals; the guide's "tools that can move money" table covers only orders and
locate fees.

## Safety / guardrails

- **Paper vs live is decided by the TradeZero login you complete in the assistant.** Call
  `list_accounts` and read `accountType` (Paper or Live) before any write. Orders approved
  through MCP on a live account are real.
- **No server-side confirm step is documented.** The guide's control is client-side: "keep
  write-approval prompts on". Unlike ConnectTrade or Trade It, there is no draft or
  confirmation-id handshake described, so a client that auto-approves tool calls can place an
  order. `accept_locate` charges a fee; `locate_quote` is a write but free until accepted.
- `cancel_all_orders` with `symbol: null` cancels everything working.
- OAuth means no API secret lives in the client config.

## Caveats

- Read from the Developer Portal guide, llms.txt and change log only. The server was not
  authenticated or exercised, so the tool list is TradeZero's documentation, not an enumerated
  `list_tools` response.
- Region is messy. The portal is branded "International" and its footer says TradeZero, Inc.
  (Bahamas) does not accept US, Canadian or Bahamian-citizen accounts, with TradeZero America
  and TradeZero Canada serving those. The docs say the API works for TradeZero America
  accounts (use the 2TZ-prefixed account number) and the change log says Canada is covered; what
  MCP availability looks like per entity beyond that was not confirmed.
- Short locates and "paper" are separate: locates are a live-account workflow.
- Not a market-data source; pair it with something else for prices.
- shner-elmo/tradezero-api (carried from the 2026-07-16 check, not re-opened) is a community Python package that automates the web platform,
  not an MCP server. `abigaillhiggins/tradezero-mcp` (created 2026-08-12, last push the same
  day, 0 stars, not archived) is a community read-only journaling MCP; it is not needed now that
  the official server exists.

## Sources

Checked directly on 2026-12-07:

- <https://developer.tradezero.com/docs/documentation/mcp>
- <https://developer.tradezero.com/llms.txt>
- <https://developer.tradezero.com/docs/changelog>
- <https://developer.tradezero.com/docs/documentation> (portal landing, footer)
- <https://webapi.tradezero.com/mcp> (POST initialize, 401 with OAuth metadata pointer)
- <https://connecttrade.com/llms-full.txt> (TradeZero matrix row: equities, options, paper)
- GitHub: `gh api repos/abigaillhiggins/tradezero-mcp`
