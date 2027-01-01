---
name: Bybit
region: Global (not available to US retail)
status: official
trading: true
server_type: local
trading_via: official
paper_mode: available    # BYBIT_TESTNET=true
confirm_step: tool-flow  # high-risk writes need an MCP form-elicitation approval; refused without it
auth: api-key            # HMAC secret or RSA private key
asset_classes: [crypto, futures, options]   # spot, linear, inverse and option categories
bracket_orders: yes  # createOrder takes takeProfit and stopLoss
oco_close: unknown
cancel_replace: yes  # amendOrder
close_position: unknown
trailing_stop: yes  # setTradingStop takes trailingStop on a position
extended_hours: unknown
order_tools: [createOrder, amendOrder, cancelOrder, cancelAllOrders, batchCreateOrders, batchAmendOrders, batchCancelOrders, setTradingStop]
has_safety: true
source_url: https://github.com/bybit-exchange/trading-mcp
last_verified: 2027-01-01
confidence: high
---

# Bybit

## Overview

Bybit publishes an official MCP server under the bybit-exchange GitHub organization,
providing 409 tools (README, and our count of the source; npm release 2.2.2, 2026-12-23) across
roughly 20+ categories: market data, trading, positions, account, asset, user, referral,
loans, earn, RFQ and spread trading, tax reports, copy trading, and real-time WebSocket
streams. Credentials: HMAC (`BYBIT_API_SECRET`) or RSA (`BYBIT_API_PRIVATE_KEY_PATH`);
`BYBIT_TESTNET=true` selects testnet. It runs as a local
stdio process launched by the AI client rather than manually.

## How to connect

```bash
npx -y bybit-official-trading-server@latest (configure in your MCP client; the client manages the stdio process)
```

## Trading scope

Spot, futures, options, and positions, plus loans, earn, RFQ and spread trading. The 'trade' tool category covers
`createOrder` (with optional `takeProfit` and `stopLoss`), `amendOrder`, `cancelOrder`, `cancelAllOrders`,
their batch versions (`batchCreateOrders`, `batchAmendOrders`, `batchCancelOrders`), order history, and
order pre-check. `setTradingStop` sets take-profit, stop-loss or a trailing stop on a position. Also exposes
account, asset, copy trading, and WebSocket/WS-trade streams.

## Safety / guardrails

- **Server-side approval on writes** (README and `src/utils/approval.ts`, read 2027-01-01). Tools
  flagged `requiresApproval` (order create/amend/cancel including batch, WebSocket and spread
  orders, strategies, bots, leverage and trading-stop changes) raise an MCP
  form elicitation showing the exact parameters, and run only if the user approves. A client
  without form elicitation gets an error, not an order. A `confirm: true` argument alone does not
  authorize. The source notes the server relies on the client's response, so use a trusted client.
  We did not exercise this. A scan of the source found no order tool without the flag.
- Mainnet is the default: `BYBIT_TESTNET` defaults to `false`.

## Caveats

- The official server exposes order placement by default: no scope gating comparable
  to Kraken's was observed. The approval form above is the server's gate.
- Several unrelated community Bybit MCP repos also exist (sammcj/bybit-mcp,
  dlwjdtn535/mcp-bybit-server, BCusack/bybit-py-mcp, ethancod1ng/bybit-mcp-server);
  the bybit-exchange org repo is the first-party one.
- Bybit does not serve US retail customers, which limits who can actually use this.
- The README's own safety advice is to create the API key with read-only permissions first;
  the 23 market-data tools need no key.

## Other first-party repos (bybit-exchange)

Stars as of 2026-11-11; `skills` and `trading-cli` re-read 2027-01-01. All under Bybit's own org.

| Repo | What it is | Stars | Last push | License |
|---|---|---|---|---|
| [`bybit-exchange/skills`](https://github.com/bybit-exchange/skills) | One root `SKILL.md` (v1.7.17, 2026-12-31) that teaches an agent to trade Bybit via signed REST calls, no install: market, spot, derivatives, earn, bots, copy trading, fiat. README safety table: CONFIRM-typed trade cards on mainnet, **mainnet by default** | 97 | 2026-12-31 | MIT |
| [`bybit-exchange/trading-cli`](https://github.com/bybit-exchange/trading-cli) | `bybit-official-trading-cli` (npm): V5 CLI for agents, about 435 commands, JSON I/O, auto-registers a bootstrap SKILL.md. Mainnet writes need `--yes`; per-order and hourly USD caps, kill-switch, restricted money-movement endpoints | 1 | 2026-07-20 | none listed |
| [`bybit-exchange/advanced-skills`](https://github.com/bybit-exchange/advanced-skills) | 4 strategy skills (options wheel, dual-asset buy-low, event-driven double win, and one more) shipping Python scripts; no root README | 1 | 2026-07-29 | none listed |
| [`bybit-exchange/bybit-skills-hub`](https://github.com/bybit-exchange/bybit-skills-hub) | **Archived** (2026-03-05). Earlier single-skill V5 REST hub, 274 endpoints; superseded by `skills` | 6 | 2026-03-05 | none listed |

Not Bybit: the other repos in the org (`kaas`, `svg-diagram`, `api-rsa-generator`) are unrelated to trading.

## Sources

Checked directly on 2027-01-01:

- <https://github.com/bybit-exchange/trading-mcp> (README, `src/utils/approval.ts`,
  all tool sources) and npm `bybit-official-trading-server`
- <https://github.com/bybit-exchange/skills> (`SKILL.md`, README safety table)

Checked 2026-11-11, not re-read:

- <https://www.tradingview.com/news/chainwire:3c517c0ef094b:0-bybit-ai-expands-to-infrastructure-layer-with-official-mcp-release-for-multi-agent-trading/>
