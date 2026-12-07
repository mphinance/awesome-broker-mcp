---
name: Crypto.com
region: Global
status: official
trading: true
server_type: remote + local
source_url: https://mcp.crypto.com/docs/getting-started
last_verified: 2026-12-07
confidence: high
---

# Crypto.com

## Overview

Crypto.com has **two MCP surfaces**, and the earlier version of this page only found the first.

1. **Hosted market-data server** (remote, read-only): `https://mcp.crypto.com/market-data/mcp`
   ("Crypto Market Data by Crypto.com", launched 31 Oct 2025). Free, no API key. A live JSON-RPC
   `initialize` on 2026-12-07 returned 200 as "Crypto.com Exchange MCP" v0.1.0 with four documented
   tools: `get_widget`, `get_market_orderbook`, `get_market_trades`, `get_market_candles`.
   It cannot place orders or touch an account.
2. **`cdcx` CLI with a built-in MCP server** (local, can trade): repo `crypto-com/cdcx-cli`
   (the Crypto.com GitHub org), npm `@cryptocom/cdcx-cli` (npm maintainer `npm@crypto.com`).
   "A CLI, MCP server, and terminal dashboard for the Crypto.com Exchange API"; 95 MCP tools
   generated from the Exchange OpenAPI spec; Apache-2.0 (LICENSE files are Apache and MIT).
   The README does not use the word "official"; first-party status is inferred from the org
   and the npm account, so check that it matches your trust model.

## How to connect

Hosted market data, no credentials: add the remote endpoint
`https://mcp.crypto.com/market-data/mcp` as a custom connector / remote MCP server.

`cdcx` (can trade, needs Exchange API credentials in `~/.config/cdcx/config.toml`):

```bash
curl -sSfL https://raw.githubusercontent.com/crypto-com/cdcx-cli/main/install.sh | sh
cdcx mcp config --enable trade,account        # choose service groups; default is market only
claude plugin marketplace add crypto-com/cdcx-cli && claude plugin install cdcx-cli@cdcx-cli
# or any client: command "npx", args ["-y", "@cryptocom/cdcx-cli@latest", "mcp"]
```

Select a config profile with `CDCX_PROFILE` in the MCP client's env (the README example uses
`uat` and `prod`).

## Trading scope

Hosted server: none, market data only (order book, trades, candles, widgets).

`cdcx`: service groups `market`, `account`, `trade`, `advanced`, `margin`, `staking`,
`funding`, `fiat`, `otc`, `bot`, `stream`. Spot orders, advanced/conditional orders and
order groups (OCO/OTO/OTOCO), margin, staking, bots, and wallet deposit/withdrawal endpoints
are all reachable once the matching group is enabled. Paper trading is CLI-only and has no
MCP tools.

## Safety / guardrails

- `cdcx` default MCP config is `market` only (`cdcx mcp config --reset` restores it). Trading,
  funding and the rest must be enabled explicitly.
- Four tiers: read and sensitive_read need no confirmation; mutate (`trade order`,
  `bot create`) requires `acknowledged: true` set by the calling model, which is a speed bump
  and not human approval; dangerous (`trade cancel-all`, `bot terminate`, `wallet withdraw`)
  additionally requires `allow_dangerous` enabled on the server (`--allow-dangerous`, default
  off). The server-side source (`safety.rs`) matches that description.
- Real limits belong on the Exchange API key (permissions, no withdrawal rights).

## Caveats

- Which one are you on? `mcp.crypto.com/market-data/mcp` is read-only market data;
  `cdcx mcp` can place orders and, with `--allow-dangerous`, withdraw funds.
- `cdcx` maintenance: repo created 2026-04-07, 28 stars, not archived, last push 2026-07-28,
  latest GitHub release v1.2.6 (2026-06-18). The npm registry's `latest` tag read 1.2.3
  (modified 2026-05-19) when checked, behind the GitHub release, so `npx ...@latest` may
  not match the repo head. Tool count (95) is from the README, no server was started.
- Separate from MCP: `crypto-com/crypto-agent-trading` is a SKILL.md pack (Crypto.com App
  and Exchange; weekly trading limit, no-withdrawal key, kill switch), not an MCP server.
- Crypto.com's docs state the hosted server accesses only public market data, not user
  conversations, personal information, or local machine data.
- A third-party MCP search was not repeated; community Crypto.com trading servers may exist.

## Sources

Checked directly on 2026-12-07:

- <https://mcp.crypto.com/docs/getting-started>
- `POST https://mcp.crypto.com/market-data/mcp` initialize (no tool call)
- <https://github.com/crypto-com/cdcx-cli> (README, `crates/cdcx-core/src/safety.rs`,
  `config.rs`, releases) and <https://registry.npmjs.org/@cryptocom/cdcx-cli>
- <https://github.com/crypto-com/crypto-agent-trading> (README)
- Earlier (2026-07-16): <https://crypto.com/en/company-news/cryptocom-debuts-first-ai-llm-integrated-mcp>
