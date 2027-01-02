---
name: Polymarket
region: Global
status: community
trading: true
server_type: local
trading_via: community     # BrainDAO/mcp-polymarket
paper_mode: unknown
confirm_step: client-only  # no confirm step; optional spend caps are on main, not yet on npm
auth: api-key              # wallet private key in POLYMARKET_PRIVATE_KEY
asset_classes: [prediction-markets]
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [place_order, place_market_order, cancel_order, cancel_all_orders]
has_safety: true
source_url: https://github.com/BrainDAO/mcp-polymarket
last_verified: 2026-12-20
confidence: medium
---

# Polymarket

## Overview

No first-party Polymarket MCP server was found. The community field is large but
fragmented, with at least six independent implementations of varying quality.
BrainDAO/mcp-polymarket (formerly IQAIcom; 22 stars, published as @iqai/mcp-polymarket on npm,
latest release v0.1.0 on 2026-08-10, which migrated to Polymarket's V2 exchange and pUSD collateral) is trading-capable via an optional
POLYMARKET_PRIVATE_KEY. Read-only alternatives exist for data-only use.

## How to connect

```bash
# The package pulls one hard dependency from JSR, so plain `npx` 404s. Set the scope first:
npm config set @jsr:registry https://npm.jsr.io

# Read-only: 7 tools, no key, no wallet.
npx -y @iqai/mcp-polymarket

# Trading tools load only when a key is present. Not tested here.
POLYMARKET_PRIVATE_KEY=… npx -y @iqai/mcp-polymarket
```

## What the server actually does (ran 2026-12-20)

Installed v0.1.0 and drove it over stdio. With no key it prints
`Read-only mode: Set POLYMARKET_PRIVATE_KEY environment variable to enable trading features`
and registers exactly 7 tools: `get_market_by_slug`, `get_event_by_slug`,
`list_active_markets`, `search_markets`, `get_markets_by_tag`, `get_all_tags`,
`get_order_book`. No order, portfolio or PnL tool is exposed in that mode.

- `list_active_markets` returns whole market objects — yes/no prices, volume, liquidity,
  `clobTokenIds`, nested `events`. `get_order_book` returns live bids/asks (checked on
  `xi-jinping-out-before-2027`: best bid 0.002, best ask 0.999).
- Two traps for an agent driving it: the output is large (3 markets = 22.7k characters, a
  single `search_markets` call = 307k), so go by slug and keep `limit` small; and
  `clobTokenIds` harvested from search results can belong to a closed market, where
  `get_order_book` answers `404 Not Found`. Take tokens from `get_market_by_slug` on a live slug.
- Without a key the server is discovery and order books only. The source also defines positions, open
  orders, trade history, balance, allowance, redeem, order and cancel tools, which need the key.

## Trading scope

Polymarket outcome tokens: market and limit orders, open-order management,
portfolio/position tracking. Trading tools only activate when a wallet private key is
supplied; without it the server is read-only market data.

## Safety / guardrails

There is no confirm step: `place_order` and `place_market_order` sign and send. On 2026-11-12 the
repo merged server-side spend limits
([PR #65](https://github.com/BrainDAO/mcp-polymarket/pull/65): `POLYMARKET_MAX_ORDER_USD`,
`POLYMARKET_MAX_SESSION_USD`, unset by default) and `destructiveHint` annotations. **The published
npm package is still 0.1.0 (2026-08-10), which predates them**, so the npm install does
not enforce these limits yet. Build from source if you need them, and keep the wallet balance small.

## Caveats

- `npx @iqai/mcp-polymarket` fails out of the box: the registry answers
  `404 '@jsr/hk__polymarket@^0.2.1' is not in this registry`. That dependency is published on
  JSR, not npm, so the `@jsr:registry` line above is required, not optional. Verified 2026-12-20.
- `guangxiangdebizi/PolyMarket-MCP` (Apache-2.0, 14 stars) was created and last pushed the same
  day, 2025-07-29, and wraps the Data API v1 — which now answers
  `HTTP 410 "Data API v1 has been retired"` and redirects builders to `/v2/`. Dead as published;
  do not install it.
- NOT official — IQAI/BrainDAO is a third party, not Polymarket. The IQAIcom URL
  redirects to BrainDAO/mcp-polymarket, so the org appears to have been renamed; the
  npm package name @iqai/mcp-polymarket is the stable identifier.
- Trading requires handing a wallet private key to a third-party hobby server that
  signs on-chain orders. This is a materially higher risk posture than an API-key
  broker integration — key compromise means direct loss of wallet funds, with no
  exchange-side revocation.
- For read-only use, aryankeluskar/polymarket-mcp is confirmed and claims high usage
  (self-reported '#6 on Smithery, 50k+ tool calls/month'); it needs no Polymarket
  auth. That usage claim is self-reported and unverified.
- Repos claiming very large tool counts (demwick/polymarket-agent-mcp '48 tools',
  caiovicentino/polymarket-mcp-server '45 tools' with 'enterprise-grade safety')
  appeared in search results but I did NOT fetch them — do not list their specifics
  without verification.
- Region marked Global; I did not verify Polymarket's current US retail availability
  or regulatory status, so do not present a US-eligibility claim from this entry.
- Confidence medium, not high: the negative on an official server rests on search
  absence, and I verified only two of the six community repos.

## First-party repos (not MCP)

Under the `Polymarket` org. README read 2026-11-11; stars and last push as of that date. Polymarket still has no first-party MCP server, but it does ship these agent-facing pieces:

- [`Polymarket/agent-skills`](https://github.com/Polymarket/agent-skills): 1 `SKILL.md` (199 stars, last push 2026-02-19, no license file) plus reference files for auth, orders, market data, WebSocket, CTF operations, bridge and gasless relayer. Teaches an agent to build against the API; not an executor.
- [`Polymarket/polymarket-cli`](https://github.com/Polymarket/polymarket-cli): Rust CLI, JSON output for scripts and agents (2,907 stars, last push 2026-05-26, no license file). Browse markets without a wallet; trading needs a private key. The README warns it is early, experimental software and not for large funds.
- [`Polymarket/polymarket-us-python`](https://github.com/Polymarket/polymarket-us-python) and [`polymarket-us-typescript`](https://github.com/Polymarket/polymarket-us-typescript): official SDKs for Polymarket US (MIT, pushed 2026-12-02). SDKs only, no MCP or skills.
- [`Polymarket/agents`](https://github.com/Polymarket/agents): ARCHIVED, last push 2024-11-05 (3,817 stars, MIT). LLM trading-agent framework; read-only archive, do not build on it.

## Sources

Run 2026-12-20: the published v0.1.0 package over stdio, without a key. Tool names in the source and the
missing npm dependency re-checked 2027-01-02.

Re-checked 2026-12-12: the BrainDAO README, PR #65, releases and the npm registry record;
`docs.polymarket.com/llms.txt` (no MCP mention) and the `Polymarket` GitHub org repo names (no MCP
repo). Other community repos were not re-read.

Checked directly on 2026-07-16; repo, v0.1.0 release notes and README re-read 2026-11-11:

- <https://github.com/BrainDAO/mcp-polymarket>
- <https://github.com/aryankeluskar/polymarket-mcp>
