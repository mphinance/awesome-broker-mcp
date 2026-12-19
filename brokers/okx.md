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
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://github.com/okx/agent-trade-kit
last_verified: 2026-12-12
confidence: high
---

# OKX

## Overview

OKX publishes the official Agent Trade Kit under the okx GitHub organization — an
MIT-licensed MCP server exposing 174 tools across 11 modules (README read 2026-12-12; latest version 1.5.2, 2026-11-25) covering the full trading lifecycle. It runs
as a local stdio process with no server or database required; API keys stay on the
user's machine and transactions are signed locally.

## How to connect

```bash
npm install -g @okx_ai/okx-trade-mcp @okx_ai/okx-trade-cli (API keys stored locally at ~/.okx/config.toml)
```

## Trading scope

Spot, swap, futures, options, and grid/DCA trading bots. 174 tools across 11 modules (17
sub-modules) covering market data, orders, algo orders, account, earn, trading bots, event
contracts, news, and smart money signals. A --read-only flag restricts to queries, `--modules` filters which modules load (default
spot, swap, account), and `--modules all` includes everything.

## Safety / guardrails

- **Demo trading exists.** A profile with `demo = true` (or `--demo`, or `OKX_DEMO=1`) uses OKX
  simulated trading with a separate demo API key. The `okx config init` wizard asks "Use demo
  trading? (Y/n)", but a hand-written config or profile without `demo` is live. Grid bot tools
  are not supported in demo mode.
- **No server-side confirmation.** The MCP server's call handler (`packages/mcp/src/server.ts`,
  read 2026-12-12) runs the tool directly. `--read-only` and `--modules` are the server-side
  limits; otherwise your client's approval prompt is the check.

## Caveats

- With a live profile, orders are real; pass `--read-only` to restrict to queries. The 174
  figure is the README's; the changelog for 1.5.1 and 1.5.2 implies a higher count, and we did
  not count the tools ourselves.
- Distinct from OKX's separate Web3/DEX 'Onchain OS' MCP server (web3.okx.com), which
  targets DEX aggregation rather than the CEX account.
- Community alternatives exist (mbarinov/okx-mcp, esshka/okx-mcp,
  badger3000/okx-mcp-server) — prefer the okx org repo.
- npm `@okx_ai/okx-trade-mcp` latest was 1.5.2 on 2026-12-12.

## Related first-party repos

Read from the repo READMEs, 2026-11-11 (stars and last push as of that date). All in the `okx` org, all MIT, none archived:

- [`okx/agent-skills`](https://github.com/okx/agent-skills): 10 `SKILL.md` skills that drive the CEX account through the `okx` CLI (`@okx_ai/okx-trade-cli`) instead of MCP (209 stars, last push 2026-11-25): auth, market data, spot/swap/futures/options/event-contract trading, portfolio, grid and DCA bots, earn, smart money. Order-capable once authed.
- [`okx/onchainos-skills`](https://github.com/okx/onchainos-skills): 8 `SKILL.md` skills (357 stars, release v4.6.15 on 2026-12-11) for the OnchainOS DEX and wallet API: token search, market data, swaps, wallet send, DeFi, x402 payments. Its `onchainos` CLI also runs as an MCP server (`claude mcp add --scope user onchainos-cli onchainos mcp`). On-chain, not the CEX account; see the Onchain OS caveat above.
- [`okx/plugin-store`](https://github.com/okx/plugin-store): a curated plugin and skill catalog (63 `SKILL.md` files, 12 stars, last push 2026-11-24) for DeFi, trading and Web3 on Claude Code, Cursor and OpenClaw. Team-curated, external submissions closed. Mostly on-chain; not broker-specific.

## Sources

Checked directly on 2026-12-12:

- <https://github.com/okx/agent-trade-kit> (README, CHANGELOG, `docs/configuration.md`,
  `packages/mcp/src/server.ts`, `packages/core/src/config.ts`)
- <https://registry.npmjs.org/@okx_ai/okx-trade-mcp/latest>
- <https://github.com/okx/agent-skills>, <https://github.com/okx/onchainos-skills>,
  <https://github.com/okx/plugin-store> (metadata and skill file counts)
