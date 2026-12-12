---
name: Binance
region: Global (Binance.com; Binance.US is a separate entity)
status: community
trading: true
server_type: local
trading_via: community   # TermiX-official/binance-mcp
paper_mode: unknown
confirm_step: unknown
auth: api-key            # Binance API key/secret
asset_classes: [crypto, futures]   # spot market orders; TWAP/VP algo orders for spot and futures
source_url: https://github.com/TermiX-official/binance-mcp
last_verified: 2026-11-11
confidence: medium
---

# Binance

## Overview

Binance has no first-party MCP server (it does publish first-party agent skills, see below). A search of the official Binance GitHub
organization for 'mcp' still returns zero repositories (re-checked 2026-11-11). Numerous community implementations
exist, of which TermiX-official/binance-mcp (97 stars, TypeScript) is confirmed live
and supports placing spot market orders via Claude Desktop; its source also has TWAP and
VP algo-order tools for spot and futures. The repo has not been pushed to since 2025-04-16.

## How to connect

```bash
git clone https://github.com/TermiX-official/binance-mcp && npm install && npm run build && npm start (requires Binance API key/secret, Node 16+)
```

## Trading scope

Varies by repo. TermiX-official/binance-mcp covers spot market orders plus TWAP
algorithmic execution. Other community repos claim broader coverage (spot, wallets,
staking, convert, algo trading), unverified.

## Caveats

- No official Binance MCP server: verified via
  https://github.com/orgs/binance/repositories?q=mcp returning 0 repositories.
- At least eight competing community repos exist (ethancod1ng, AnalyticAce, nirholas,
  snjyor, berlinbra, py7hagoras, pawneetdev, node2flow-th). Quality, maintenance, and
  trading coverage were not individually verified — only TermiX-official was fetched.
- Handing live Binance API keys with trade permissions to an unaudited third-party
  repo is the material risk here; none of these are vetted by Binance.
- Binance.US is a legally separate exchange; a community repo
  (nirholas/Binance-US-MCP) was seen in search results but was not fetched or
  verified.

## First-party agent skills and CLI (binance org)

Binance still ships no MCP server, but its own org does publish agent skills. README and
file tree read 2026-11-11; stars and last push as of that date.

| Repo | What it is | Stars | Last push | License |
|---|---|---|---|---|
| [`binance/binance-skills-hub`](https://github.com/binance/binance-skills-hub) | "Built by Binance" skills marketplace: 21 `SKILL.md` files, 14 under `skills/binance-web3/` (wallet tracker, token audit, trading signal, memes, prediction markets and others) and 7 under `skills/binance/` (the main `binance` skill, fiat, P2P, payment, onchain-pay, Square posting, Academy). Install with `npx skills add`; some endpoints need API credentials, and the README recommends scoped keys with IP whitelisting | 1,164 | 2026-10-26 | none listed by GitHub (README template shows MIT) |
| [`binance/binance-cli`](https://github.com/binance/binance-cli) | Plain Binance API CLI (v2.x, profiles for prod, demo, testnet, signed requests). Not agent-specific and no MCP or skills content in the README | 75 | 2026-11-06 | none listed |

Neither is archived. Skills are instructions your agent follows with your keys, not a vetted
tool boundary like a registered MCP tool, so the key-scoping advice above still applies.

## Sources

Checked directly on 2026-11-11:

- <https://github.com/TermiX-official/binance-mcp>
- <https://github.com/orgs/binance/repositories?q=mcp>
