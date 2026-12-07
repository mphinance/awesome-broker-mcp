---
name: OKX
region: Global (OKX US is a separate entity)
status: official
trading: true
server_type: local
source_url: https://github.com/okx/agent-trade-kit
last_verified: 2026-12-07
confidence: high
---

# OKX

## Overview

OKX publishes the official Agent Trade Kit under the okx GitHub organization — an
MIT-licensed MCP server exposing 174 tools across 11 modules (17 sub-modules) as of v1.5.2
(2026-11-25; was 164 in July). It runs as a local stdio process with no server or database
required; API keys stay on the user's machine and transactions are signed locally.

## How to connect

```bash
npm install -g @okx_ai/okx-trade-mcp @okx_ai/okx-trade-cli   # Node >= 18
okx config init                                  # interactive wizard; keys stored locally in ~/.okx/config.toml
okx-trade-mcp setup --client claude-code         # also: claude-desktop, cursor, vscode
```

## Trading scope

Spot, swap, futures, options, and trading bots (grid, DCA, Smart Portfolio). 174 tools across
11 modules: market (19), spot (13), swap (17), futures (18), option (10), account (14), event
contracts (9), earn (24, includes Simple Earn, on-chain staking, dual-currency deposits),
bot (30), news (7) and smartmoney (10, read-only analytics). v1.5.2 added four Smart
Portfolio write tools (manual pause/resume, add investment, edit portfolio). A `--read-only`
flag restricts to queries, and `--modules` selects modules.

## Caveats

- Write tools are available whenever the selected modules include them; pass `--read-only`
  to restrict to queries. With no `--modules` flag the README says the default is spot,
  swap and account (so earn, bots, futures, options and event contracts need `--modules`
  or `all`). Whether a demo/paper profile exists for MCP was not checked.
- Distinct from OKX's separate Web3/DEX 'Onchain OS' MCP server (web3.okx.com), which
  targets DEX aggregation rather than the CEX account.
- Community alternatives exist (mbarinov/okx-mcp, esshka/okx-mcp,
  badger3000/okx-mcp-server) — prefer the okx org repo.
- npm registry lists @okx_ai/okx-trade-mcp latest 1.5.2 (beta 1.5.2-beta.1), modified
  2026-11-25. Repo: 530 stars, MIT, not archived, last push 2026-11-25.
- Tool counts are from the README module table, not from a running server.

## Sources

Checked directly on 2026-12-07:

- <https://github.com/okx/agent-trade-kit> (README, CHANGELOG 1.5.2)
- <https://registry.npmjs.org/@okx_ai/okx-trade-mcp> (dist-tags)
