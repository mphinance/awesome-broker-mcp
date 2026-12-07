---
name: Bybit
region: Global (not available to US retail)
status: official
trading: true
server_type: local
source_url: https://github.com/bybit-exchange/trading-mcp
last_verified: 2026-12-07
confidence: high
---

# Bybit

## Overview

Bybit publishes an official MCP server under the bybit-exchange GitHub organization
(npm package `bybit-official-trading-server`, v2.2.0 released 2026-11-23). The server registers
403 tools across about 40 categories (up from 206 in July): market data, trading, positions,
account, asset, RFQ and spread trading, bots, strategy orders, loans, earn products, fiat
convert, P2P, Bybit Alpha (on-chain trading and prediction markets), tax reports, and
real-time WebSocket streams. It runs as a local stdio process launched by the AI client rather
than manually.

## How to connect

```bash
npx -y bybit-official-trading-server@latest (configure in your MCP client; the client manages the stdio process)
```

## Trading scope

Spot, linear/inverse derivatives, options, and spot margin (UTA); the README's createOrder
description also covers TradFi xStock tokens (spot) and equity/commodity perpetuals (linear).
The `trade` category covers create/amend/cancel orders, batch order operations, order history
and order pre-check; `wstrade` adds WebSocket order placement/amend/cancel. Beyond orders the
server can also create/close bots (grid, DCA, martingale, combo), run TWAP/Iceberg/POV/Chase
strategy orders, borrow and repay (crypto loans, UTA borrow/repay), stake/redeem earn products,
execute fiat/currency conversions and P2P ad/order actions, and bind copy-trading followers.
Withdrawal and transfer tools in the `asset` category are query-only: grepping `src/tools` at
v2.2.0 found no tool that creates a withdrawal or an internal/universal transfer, only
record, address and withdrawable-amount lookups.

## Caveats

- The official server exposes order placement by default; the README and source show no
  scope or module gating, no read-only flag and no confirmation step (no `--read-only`
  equivalent was found). Limits live in the API key: set minimum permissions, IP allowlist,
  and no withdrawal rights. Tool annotations (`readOnlyHint`, `destructiveHint`) are set per
  tool, so a client's own approval prompts can key off them. `BYBIT_TESTNET=true` switches
  to testnet.
- Auth: `BYBIT_API_KEY` plus either `BYBIT_API_SECRET` (HMAC) or
  `BYBIT_API_PRIVATE_KEY_PATH` (RSA). The 23 market-data tools work without a key.
- Surface growth is fast (206 to 403 tools in five months, releases roughly weekly); with
  this many write tools, an LLM with a live trading key has a very large blast radius.
  Repo: 47 stars, not archived, last push 2026-12-04.
- Several unrelated community Bybit MCP repos also exist (sammcj/bybit-mcp,
  dlwjdtn535/mcp-bybit-server, BCusack/bybit-py-mcp, ethancod1ng/bybit-mcp-server);
  the bybit-exchange org repo is the first-party one.
- Bybit does not serve US retail customers, which limits who can actually use this.
- Tool count: README says 403; a count of `name:` entries under `src/tools` also gave 403. No server was started.

## Sources

Checked directly on 2026-12-07:

- <https://github.com/bybit-exchange/trading-mcp> (README, shallow clone of `src/tools`,
  package.json 2.2.0, releases)
Previously (2026-07-16):
- <https://www.tradingview.com/news/chainwire:3c517c0ef094b:0-bybit-ai-expands-to-infrastructure-layer-with-official-mcp-release-for-multi-agent-trading/>
