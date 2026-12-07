---
name: Binance
region: Global (Binance.com; Binance.US is a separate entity)
status: community
trading: true
server_type: local
source_url: https://github.com/TermiX-official/binance-mcp
last_verified: 2026-12-07
confidence: medium
---

# Binance

## Overview

Binance has no first-party MCP server. A search of the official `binance` GitHub
organization for "mcp" returns zero repositories (re-checked 2026-12-07, 49 repos listed, none
MCP). Binance does ship first-party agent tooling that is not MCP: `binance/binance-cli`
(Spot, USD-S Futures and Convert) and the `binance/binance-skills-hub` skill marketplace
(Spot/Futures/Convert via binance-cli, plus a web3 "agentic wallet" skill with its own CLI);
these are shell tools driven by agent skills. Numerous community MCP implementations
exist, of which TermiX-official/binance-mcp (97 stars, TypeScript) supports placing spot
and TWAP orders via Claude Desktop, but its last push was 2025-04-16, so treat it as
unmaintained.

## How to connect

```bash
git clone https://github.com/TermiX-official/binance-mcp && npm install && npm run build && npm start (requires Binance API key/secret, Node 16+)
```

## Trading scope

Varies by repo. TermiX-official/binance-mcp covers spot market orders plus TWAP
algorithmic execution. Other community repos claim broader coverage (spot, wallets,
staking, convert, algo trading), unverified.

## Caveats

- No official Binance MCP server: verified via the GitHub org repo list and a repo search
  (`mcp org:binance`) returning 0 repositories. The official route for agents is
  `binance-cli` plus Binance Skills Hub skills, which the agent runs through a shell, so
  there are no MCP tool boundaries or annotations. Not reviewed in depth here.
- At least eight competing community repos exist (ethancod1ng, AnalyticAce, nirholas,
  snjyor, berlinbra, py7hagoras, pawneetdev, node2flow-th). Quality, maintenance, and
  trading coverage were not individually verified — only TermiX-official was fetched.
- Handing live Binance API keys with trade permissions to an unaudited third-party
  repo is the material risk here; none of these are vetted by Binance.
- Binance.US is a legally separate exchange; a community repo
  (nirholas/Binance-US-MCP) was seen in search results but was not fetched or
  verified.

## Sources

Checked directly on 2026-12-07:

- <https://github.com/TermiX-official/binance-mcp> (repo metadata only: 97 stars, not
  archived, last push 2025-04-16; code not re-read this round)
- <https://github.com/orgs/binance/repositories?q=mcp> (via the GitHub API org repo list)
- <https://github.com/binance/binance-cli> and <https://github.com/binance/binance-skills-hub>
  (READMEs and SKILL.md files; not MCP)
