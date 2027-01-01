---
name: OKX
region: Global (OKX US is a separate entity)
status: official
trading: true
server_type: local
trading_via: official
paper_mode: available      # demo profile (demo = true), --demo or OKX_DEMO=1
confirm_step: client-only  # no confirm or elicitation in the MCP call handler
auth: api-key              # keys in ~/.okx/config.toml, signed locally
asset_classes: [crypto, futures, options, prediction-markets]   # spot, swap, futures, options, event contracts
bracket_orders: yes  # place_order takes attached take-profit and stop-loss triggers
oco_close: yes  # *_place_algo_order with type oco
cancel_replace: yes  # *_amend_order
close_position: partial  # swap and futures only
trailing_stop: partial  # swap and futures move-stop orders
extended_hours: unknown
order_tools: [spot_place_order, spot_amend_order, spot_cancel_order, spot_place_algo_order, swap_place_order, swap_cancel_order, swap_place_algo_order, swap_place_move_stop_order, swap_close_position, futures_place_order, futures_amend_order, futures_cancel_order, futures_close_position, option_place_order, option_amend_order, option_cancel_order]
has_safety: true
source_url: https://github.com/okx/agent-trade-kit
last_verified: 2027-01-01
confidence: high
---

# OKX

## Overview

OKX publishes the official Agent Trade Kit under the okx GitHub organization — an
MIT-licensed MCP server whose README claims 174 tools across 11 modules (latest version 1.5.3, 2026-12-17) covering the full trading lifecycle. It runs
as a local stdio process with no server or database required; API keys stay on the
user's machine and transactions are signed locally.

## How to connect

```bash
npm install -g @okx_ai/okx-trade-mcp @okx_ai/okx-trade-cli (API keys stored locally at ~/.okx/config.toml)
```

## Trading scope

Spot, swap, futures, options, and grid/DCA trading bots. The modules cover market data, orders, algo orders, account, earn, trading bots, event
contracts, news, and smart money signals. A --read-only flag restricts to queries, `--modules` filters which modules load (default
spot, swap, option, account, grid bot and skills), and `--modules all` includes everything.

Each market has its own tools: `spot_place_order`, `spot_amend_order`, `spot_cancel_order`, and the same pattern
for `swap_`, `futures_`, `option_` and `event_` (swap amends go through `swap_batch_amend`). Order placement accepts
attached take-profit and stop-loss triggers; `spot_place_algo_order` and its siblings send OCO pairs.
`swap_close_position` and `futures_close_position` flatten a position, and `swap_place_move_stop_order` and
`futures_place_move_stop_order` are trailing stops.

## Safety / guardrails

- **Demo trading exists.** A profile with `demo = true` (or `--demo`, or `OKX_DEMO=1`) uses OKX
  simulated trading with a separate demo API key. The `okx config init` wizard asks "Use demo
  trading? (Y/n)", but a hand-written config or profile without `demo` is live. Grid bot tools
  are not supported in demo mode.
- **No server-side confirmation.** The MCP server's call handler (`packages/mcp/src/server.ts`,
  read 2027-01-01) runs the tool directly. `--read-only` and `--modules` are the server-side
  limits; otherwise your client's approval prompt is the check.

## Caveats

- With a live profile, orders are real; pass `--read-only` to restrict to queries. The README's 174
  tools looks low: we counted 184 in the 1.5.3 source with every module on.
- Distinct from OKX's separate Web3/DEX 'Onchain OS' MCP server (web3.okx.com), which
  targets DEX aggregation rather than the CEX account.
- Community alternatives exist (mbarinov/okx-mcp, esshka/okx-mcp,
  badger3000/okx-mcp-server) — prefer the okx org repo.

## Related first-party repos

Re-read 2027-01-01; stars are from 2026-11 and 2026-12. All in the `okx` org, all MIT, none archived:

- [`okx/agent-skills`](https://github.com/okx/agent-skills): 10 `SKILL.md` skills that drive the CEX account through the `okx` CLI (`@okx_ai/okx-trade-cli`) instead of MCP (209 stars, last push 2026-12-17): auth, market data, spot/swap/futures/options/event-contract trading, portfolio, grid and DCA bots, earn, smart money. Order-capable once authed.
- [`okx/onchainos-skills`](https://github.com/okx/onchainos-skills): 8 `SKILL.md` skills (357 stars, v4.7.0, last push 2026-12-25) for the OnchainOS DEX and wallet API: token search, market data, swaps, wallet send, DeFi, x402 payments. Its `onchainos` CLI also runs as an MCP server (`claude mcp add --scope user onchainos-cli onchainos mcp`). On-chain, not the CEX account; see the Onchain OS caveat above.
- [`okx/plugin-store`](https://github.com/okx/plugin-store): a curated plugin and skill catalog (63 `SKILL.md` files, 12 stars, last push 2026-12-25) for DeFi, trading and Web3 on Claude Code, Cursor and OpenClaw. Team-curated, external submissions closed. Mostly on-chain; not broker-specific.

## Sources

Checked directly on 2027-01-01:

- <https://github.com/okx/agent-trade-kit> (README, CHANGELOG,
  `packages/mcp/src/server.ts`, tool sources and module defaults in `packages/core`)
- <https://registry.npmjs.org/@okx_ai/okx-trade-mcp/latest>
- <https://github.com/okx/agent-skills>, <https://github.com/okx/onchainos-skills>,
  <https://github.com/okx/plugin-store> (metadata and skill file counts)
