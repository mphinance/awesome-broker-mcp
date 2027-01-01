---
name: Binance
region: Global (Binance.com; Binance.US is a separate entity)
status: official + community
trading: true
server_type: remote + local  # official hosted remote; community local
trading_via: official
paper_mode: unknown
confirm_step: client-only  # the agent is instructed to restate and wait for yes; no server-side gate documented
auth: oauth              # OAuth authorization code with PKCE, per the endpoint's metadata
asset_classes: [crypto, futures]   # spot, margin, convert, USDS-M and COIN-M futures
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://developers.binance.com/en/docs/agent-native/mcp-server/agentic
last_verified: 2027-01-01
confidence: high
---

# Binance

## Overview

Binance has an **official, hosted MCP server that can trade**, announced as part of "Binance
Agent OS" in a Binance press release (PR Newswire page dated 2026-09-02). Earlier versions of
this page said Binance shipped no MCP server; that is out of date. A search of the `binance`
GitHub organization for repositories named 'mcp' still returns none, because the server is
hosted rather than published as a repo. Community servers also exist (below).

## How to connect

Official remote server, Streamable HTTP:

```
https://agent.binance.com/mcp/agentic
```

```bash
claude mcp add binance-mcp-server --transport http https://agent.binance.com/mcp/agentic
```

Then authorize in the browser and choose which scopes to grant. No API keys are stored on your
device. Binance says the feature is built for desktop, not mobile. See the
[setup guide](https://developers.binance.com/en/docs/agent-native/mcp-server/agentic).

Probed 2026-12-12 (the host was not reachable for the 2027-01-01 check): an unauthenticated `initialize` returns `401` with OAuth resource
metadata; the authorization server is `agent.binance.com` (authorization code with PKCE
S256, client ID metadata documents supported).

Community (local), TermiX-official/binance-mcp:

```bash
git clone https://github.com/TermiX-official/binance-mcp && npm install && npm run build && npm start (requires Binance API key/secret, Node 16+)
```

## Trading scope

- **Official:** spot, margin, convert, USDⓈ-M and COIN-M futures, inside a dedicated Agentic
  sub-account, plus account data.
- **Community:** TermiX-official/binance-mcp (TypeScript) covers spot market orders plus TWAP
  and VP algo orders for spot and futures. Not pushed to since 2025-04-16.

## Safety / guardrails

- **Separate sub-account.** It starts empty, and the agent cannot move funds into it from your
  main account.
- **No withdrawal scope.** The docs say the agent can never move funds out of the sub-account to an
  external address.
- **Confirmation is a behaviour, not a documented gate.** The docs say the agent "restates the order"
  and "waits for your yes" for every order, cancel and transfer, and a page tile says "Confirmed by
  you first". Nothing says the server enforces
  it, so treat your MCP client's approval prompt as the real control.
- An emergency stop disconnects agents and cancels positions and orders in the Agentic account.

## Caveats

- The official claims come from Binance's developer docs and the endpoint itself. We did not
  authenticate or list tools.
- At least eight competing community repos exist (ethancod1ng, AnalyticAce, nirholas,
  snjyor, berlinbra, py7hagoras, pawneetdev, node2flow-th). Quality, maintenance, and
  trading coverage were not individually verified.
- Handing live Binance API keys with trade permissions to an unaudited third-party
  repo is a material risk; none of these are vetted by Binance. Prefer the official route.
- Binance.US is a legally separate exchange; a community repo
  (nirholas/Binance-US-MCP) was seen in search results but was not fetched or
  verified.

## First-party agent skills and CLI (binance org)

Separately from the hosted MCP server, Binance's own org publishes agent skills. File trees
and last push read 2027-01-01; stars are from 2026-12-12.

| Repo | What it is | Stars | Last push | License |
|---|---|---|---|---|
| [`binance/binance-skills-hub`](https://github.com/binance/binance-skills-hub) | "Built by Binance" skills marketplace: 21 `SKILL.md` files, 14 under `skills/binance-web3/` (wallet tracker, token audit, trading signal, memes, prediction markets and others) and 7 under `skills/binance/` (the main `binance` skill, fiat, P2P, payment, onchain-pay, Square posting, Academy). Install with `npx skills add`; some endpoints need API credentials, and the README recommends scoped keys with IP whitelisting | 1,243 | 2026-12-30 | none listed by GitHub (README template shows MIT) |
| [`binance/binance-cli`](https://github.com/binance/binance-cli) | Plain Binance API CLI (v2.x, profiles for prod, demo, testnet, signed requests). Not agent-specific and no MCP or skills content in the README | 75 | 2026-11-18 | none listed |

Neither is archived. Skills are instructions your agent follows with your keys, not a vetted
tool boundary like a registered MCP tool, so the key-scoping advice above still applies.

## Sources

Checked directly on 2027-01-01:

- <https://developers.binance.com/en/docs/agent-native/mcp-server/agentic.md> (Markdown export of
  the setup guide: endpoint, scopes, no withdrawal scope, confirmation wording)
- <https://github.com/TermiX-official/binance-mcp>
- <https://github.com/binance/binance-skills-hub>, <https://github.com/binance/binance-cli>

Checked 2026-12-12, not re-read:

- <https://www.prnewswire.com/apac/news-releases/binance-introduces-agent-os-to-connect-ai-applications-to-financial-infrastructure-302865254.html>
- <https://agent.binance.com/mcp/agentic> (401 probe) and
  <https://agent.binance.com/.well-known/oauth-authorization-server>
