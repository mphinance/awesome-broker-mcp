---
name: LuxAlgo Broker SDK
region: Global (22 brokers + CSV import; availability depends on each broker)
status: community
trading: false
server_type: local
trading_via: none
paper_mode: available      # simulated paper_* tools, off by default
confirm_step: n/a
auth: api-key              # varies per broker; some bring-your-own OAuth app
asset_classes: []          # read-only, 22 brokers, classes not enumerated
bracket_orders: no  # the MCP broker tools have no trading endpoints; paper_* tools simulate only
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: true
source_url: https://github.com/LuxAlgo/broker-sdk
last_verified: 2027-01-01
---

# LuxAlgo Broker SDK

## Overview

An MIT-licensed TypeScript library, `@luxalgo/broker-sdk`, from LuxAlgo Global, LLC, that
reads accounts, positions and trades from 22 brokers through one interface, plus a
companion MCP server (`luxalgo-mcp-server`, npm `@luxalgo/mcp`). It is **community** under
this directory's definition: a third-party vendor project, not a first-party route from any
of the brokers it covers. You are trusting LuxAlgo's code, not the broker's, with your keys.

The README says it "runs where your code runs: no hosted service, no telemetry", and "There
is no LuxAlgo server in the path." The MCP server's **broker tools** (`broker_*`) are
read-only by construction, which is why this entry is `trading: false`. The SDK also ships
a separate experimental orders module; see Trading scope.

## How to connect

The MCP server ships two ways:

- Hosted: `claude mcp add --transport http luxalgo https://mcp.luxalgo.com/mcp` (streamable HTTP).
  For a Claude custom connector the README gives `https://claude.mcp.luxalgo.com/mcp`.
- Local: `npx -y @luxalgo/mcp` (stdio), "keys stay on your machine".

**The broker tools are local-stdio only.** The hosted endpoint does not give you the broker
tools. That is why the frontmatter says `server_type: local` even though a hosted endpoint
exists (frontmatter allows one value; the readme's Type cell reads "Remote + local"). The
hosted endpoint is LuxAlgo's charting and backtesting server: no API key, with a LuxAlgo
sign-in for your own data.

Keys are supplied as env vars named `BROKERS_<BROKER>_<FIELD>` in your MCP client config.
Per the README they "are read only by the stdio server on your machine, and are sent
nowhere but your broker." Tools: `broker_setup`, `broker_accounts`, `broker_positions`,
`broker_trades`, `broker_stats`, `broker_refresh`.

As a library: `npm install @luxalgo/broker-sdk`, then
`connect({ broker: "kraken", credentials: { apiKey, apiSecret } })` and `fetchSnapshot()`.
Zero runtime dependencies; Node 18.17 or later.

Auth varies by broker, as documented:

- **API key + secret:** Alpaca (live and paper), Binance (read-only), Bybit (read-only),
  Crypto.com Exchange (read-only), Gemini (auditor role), Kraken ("Query Funds"), KuCoin
  and OKX (read + passphrase), Public.com, Trading212.
- **Your own OAuth app (bring-your-own-app):** Schwab, TradeStation, E\*TRADE, Coinbase.
  Schwab approval "takes a few days"; TradeStation needs approval; E\*TRADE sandbox is
  immediate and production a short review; Coinbase uses an OAuth2 app from
  portal.cdp.coinbase.com.
- **Other:** Hyperliquid (wallet address only), Interactive Brokers (Flex token + query
  ID), Questrade (refresh token), Robinhood Crypto (Ed25519 private key), tastytrade
  (rotating remember token), Topstep/ProjectX (username + API key), Tradier (access
  token), Webull OpenAPI (app key + secret).
- Any broker via **CSV statement import** (no API).

LuxAlgo states it uses sanctioned APIs only: "no scraping, no reverse-engineered private
APIs, ever."

## Trading scope

**MCP server: none.** The `broker_*` tools have no trading endpoints. Optional `paper_*`
tools trade LuxAlgo's own simulator only and are off unless `LUXALGO_PAPER_TOOLS=on`: a
propose, close or cancel call returns a one-time confirmation token that `paper_place_order`
must present.

**The SDK is a different matter.** It has a separate, experimental orders module under the
heading "Place orders (experimental)", imported as
`import { connectTrading } from "@luxalgo/broker-sdk/orders"`. The README: "The write
layer lives in a deliberately separate module. Importing the SDK never gives code trading
capability by accident." Brokers shown: Alpaca, Tradier, Binance Spot Testnet. Tradier and
Binance are pinned to sandbox/testnet hosts ("live orders impossible by construction").
Alpaca paper keys connect
directly; a live Alpaca key connects only if the code passes `acknowledgeLiveTrading` with an
exact sentence. This module is not exposed through the MCP server's broker tools.

## Safety / guardrails

- Read-only by construction on the MCP broker surface; the orders code is a separate
  import, so a read-only install cannot trade by accident.
- Recommended credential hygiene follows from the auth table: use read-only or
  "query" scoped keys where the broker offers them (Binance, Bybit, Crypto.com, Gemini
  auditor role, Kraken Query Funds, KuCoin, OKX).
- Keys live in your MCP client config and go only to your broker.
- Sync daemon (`npx -p @luxalgo/broker-sdk broker-sync`) emits events such as `trade_executed`,
  `balance_changed`, `position_opened`, `position_closed`, `position_changed`,
  `broker_error`, `sync_completed`. Webhooks are signed `X-BrokerSync-Signature`
  (HMAC-SHA256); state is persisted to a local JSON file.
- A React connect kit (`@luxalgo/broker-sdk/connect`, headless core at `/connect/core`)
  gives a broker picker and credential entry; "credentials go only to your `onComplete`
  callback, never to LuxAlgo."

## Caveats

- `docs/recipes.md` still says of Alpaca "Paper keys only — live keys are rejected with no
  override." That is outdated: the source (`src/orders/alpaca.ts`) accepts live keys with the
  acknowledgement sentence. It only affects the SDK orders module, not the MCP server.
- **Classification calls:** `trading: false` reflects the MCP broker tools; the SDK's orders
  module exists and is separate. `server_type: local` reflects where the broker path runs;
  a hosted endpoint also exists but does not carry the broker tools.
- Plan gating: some LuxAlgo-account features are plan-gated (e.g. backtest loops on the
  Ultimate and Ultra plans). The broker tools are not
  described as plan-gated.
- Maintenance signals: broker-sdk 37 stars and MCP server repo 124 stars (2026-11-27), both
  created August 2026. Last commits 2026-12-30 (broker-sdk, only API-watch updates since
  0.7.0) and 2026-12-26 (MCP server). npm: `@luxalgo/broker-sdk` 0.7.0 (2026-11-05) and
  `@luxalgo/mcp` 2.1.0 (2026-10-25), so `npx` runs older code than the repo's main branch.
  Young, commercial vendor maintained.
- License: MIT, but the names "Broker SDK" and "LuxAlgo" and the logo are trademarks not
  covered by MIT (TRADEMARKS.md). You may fork and use commercially, but must pick your own
  name for a fork and not imply endorsement.
- Not verified: the per-broker auth details beyond what the READMEs state. Nothing was run.

## Sources

Read on 2027-01-01: <https://github.com/LuxAlgo/broker-sdk> (README, `docs/recipes.md`, orders
source); <https://github.com/LuxAlgo/luxalgo-mcp-server> (README, `docs/tools.md` and tool
registration: six `broker_*` tools, all marked read-only, in a module served only over stdio);
npm entries for both packages.
