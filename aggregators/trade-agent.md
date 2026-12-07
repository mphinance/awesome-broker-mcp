---
name: Trade It (formerly Trade Agent)
region: US (broker coverage) + crypto
status: official
trading: true
server_type: remote
source_url: https://docs.tradeit.app/mcp
last_verified: 2026-12-07
confidence: high
---

# Trade It (formerly Trade Agent)

## Overview

Hosted, first-party, trading-capable multi-broker aggregator. One of only two in this
directory that can actually place trades across brokers — the other is
[ConnectTrade](connecttrade.md).

**The name is a rebrand, not a discrepancy.** Trade Agent → **Trade It**;
`thetradeagent.ai` → `tradeit.app`. Confirmed by a GitHub redirect: the old
`github.com/Trade-Agent/trade-agent-mcp` now resolves to
`github.com/trade-it-inc/trade-it-mcp` — the org renamed `Trade-Agent` → `trade-it-inc`
and the repo `trade-agent-mcp` → `trade-it-mcp`.

> An earlier version of this page flagged the domain mismatch as unresolved and warned
> "verify before connecting anything to this." That warning is withdrawn — the mismatch
> was just an old brand name. The `trade-it-inc` org is the company itself, so this is
> first-party regardless of how aggregator listings describe it.

## How to connect

Hosted endpoint: `https://mcp.tradeit.app/mcp` (Streamable HTTP). The README now says the
old HTTP+SSE transport "is no longer supported" and `/sse` is only a legacy URL alias for the
same handler, not an SSE endpoint (this entry used to list SSE as a transport).

Create an account at tradeit.app, connect your brokerage, then point your MCP client at the URL
above. Auth is browser-based OAuth when the client hits a 401, or a user-created API key as a
bearer header if your client supports headers. The repo is also packaged as a plugin
(Claude Code: `/plugin marketplace add trade-it-inc/skills`, then
`/plugin install trade-it@trade-it`; also Codex, Cursor, VS Code) that bundles the hosted MCP
connection with a workflow skill.

## Trading scope

**Brokers (per the Supported Brokerages guide, 2026-12-07):** Charles Schwab, E\*TRADE,
Moomoo, Public, Robinhood, tastytrade, TradeStation (plus TradeStation Paper for simulated
fills) and Webull, with Coinbase and Kraken for crypto.

**Assets:** stocks and options at most of them, crypto at Coinbase, Kraken and Public, and
**futures** (new since the 2026-07-16 check) at Robinhood, tastytrade, TradeStation and
TradeStation Paper, with futures options at tastytrade. Stock/crypto/futures buy/sell,
limit/stop orders, options spreads and multi-leg strategies; brackets and OCO exist only at
some brokers (see the guide's table).

**Tools (11 listed in the repo README, Dec 2026):** `hello`, `get_accounts`, `get_holdings`,
`get_trades`, `search_assets`, `get_future_contracts`, `create_trade`, `create_options_trade`,
`execute_trade`, `cancel_trade`, `create_trade_link`. The README says the authenticated
server's tool list is authoritative and "some clients offer account data and Trade Links
without trading tools". The docs' own MCP tools index (llms.txt) lists 9 and omits `hello`
and `get_future_contracts`, so counts differ by source.

## Safety / guardrails

**Draft-first, and the instruction to the model is explicit** — this is the strongest
claim on the page and it checks out verbatim against the repo README:

> *"Call `execute_trade` only when the user explicitly asks to execute, confirm, or
> place the trade. Do not call `execute_trade` automatically or immediately after
> creating a draft."*

So `create_trade` / `create_options_trade` build a draft; the agent must show the order
details and get explicit confirmation before `execute_trade`. Same shape as the official
[IBKR](../brokers/interactive-brokers.md) connector.

Trade It *"cannot withdraw funds, transfer assets, or take custody — it can only place
trades."* Ambiguous order parameters trigger a clarification request rather than a
best-guess fill.

Worth being precise about the limit: this is a **prompt-level** guardrail, not an
architectural one. It instructs the model not to auto-execute; it doesn't make execution
impossible the way IBKR's design does. Good practice, not a hard gate.

**New in the Dec 2026 docs: account auto-execution settings can bypass the draft.** The API
docs say "an account configured for automatic execution may return an already submitted trade
from a create call. Check the `status`", and the README warns that "account auto-execution
settings can cause creation itself to submit an order". Futures have a separate "Always
Confirm Futures" setting; the docs advise keeping it on for a draft-first flow, and creation
can submit immediately when futures auto-execution is enabled. So draft-first holds only if
those account settings are on confirm.

## Caveats

- The 2026-07-16 claim "requires a Pro plan (free trial)" was not re-verified. The docs now
  only tie a Pro plan to real-time data refresh on the read tools (1-minute per-account
  cooldown); whether MCP trading itself needs Pro was not confirmed.
- Repo `trade-it-inc/trade-it-mcp`: not archived, 62 stars, last push 2026-11-25 (README and
  icon edits for Glama badge, futures note and the supported-brokerages list; no releases).
- Not authenticated or exercised; tool list is from the README and docs.
- Listings under the old "Trade Agent" name still circulate; they point at the same
  product.

## Sources

Re-checked directly on 2026-12-07:

- <https://docs.tradeit.app/mcp>, <https://docs.tradeit.app/llms.txt>, <https://docs.tradeit.app/llms-full.txt>
- <https://docs.tradeit.app/brokerages>
- <https://github.com/trade-it-inc/trade-it-mcp> (README, commit log, `gh api` repo state)

Checked directly on 2026-07-16:

- <https://docs.tradeit.app/mcp>
