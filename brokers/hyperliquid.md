---
name: Hyperliquid
region: Global / onchain (decentralized perps DEX)
status: community
trading: true
server_type: local
trading_via: community    # Impa-Ventures/hyperliquid-mcp
paper_mode: none          # testnet: false is hard-coded; testnet flags exist only on other community repos
confirm_step: client-only  # the order handler sends directly, no confirm argument
auth: api-key             # wallet private key via env var
asset_classes: [crypto, futures]  # spot and perpetuals
bracket_orders: partial  # only some other community repos; Impa-Ventures places one trigger order at a time
oco_close: unknown
cancel_replace: partial  # modify_order on other community repos; not on Impa-Ventures
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [order, cancel_order]  # Impa-Ventures; the other repos use place_order
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://github.com/Impa-Ventures/hyperliquid-mcp
last_verified: 2027-01-01
confidence: medium
---

# Hyperliquid

## Overview

Hyperliquid has no first-party MCP server — a search of the official hyperliquid-dex
GitHub organization for 'mcp' returns zero repositories. Multiple community servers
exist. Impa-Ventures/hyperliquid-mcp is confirmed live (TypeScript, wraps the
Hyperliquid SDK) and can place and cancel real orders.

## How to connect

```bash
pnpm install -g hyperliquid-mcp (or via npx in Claude Desktop config; Node 22+)
```

## Trading scope

Perpetuals and spot on the Hyperliquid DEX. Impa-Ventures/hyperliquid-mcp registers 12 tools: 3 writes,
`order` (limit, or a take-profit/stop-loss trigger), `cancel_order` and `transfer_spot_perp`, plus 9 reads such as
`get_l2_book` and `get_candle_snapshot`. The source also defines `market_close`, `close_all_positions`
and `spot_transfer`, but does not register them. It connects to mainnet only (`testnet: false` in the code).

## Other community repos (source or README read 2027-01-01; stars from 2026-11-11)

None of these is first-party. The three servers sign onchain transactions with a wallet private key
passed by environment variable. We did not run `list_tools`.

- [`caiovicentino/hyperliquid-mcp-server`](https://github.com/caiovicentino/hyperliquid-mcp-server):
  Python, Portuguese README, 27 tools in the source incl. place/batch/cancel/modify
  orders, TWAP and leverage. MIT, 36 stars, last push 2025-11-10.
- [`edkdev/hyperliquid-mcp`](https://github.com/edkdev/hyperliquid-mcp): Python on the official
  SDK, PyPI `mcp-hyperliquid`, 23 tools incl. bracket orders, `modify_order`, vaults, testnet flag. MIT,
  24 stars, last push 2025-10-27.
- [`GigabrainGG/hyperliquid-mcp`](https://github.com/GigabrainGG/hyperliquid-mcp): FastMCP and
  Poetry, 23 tools incl. market/limit/bracket orders, `modify_order`, TP/SL, spot-perp transfers, testnet
  flag. No license file, 20 stars.
- [`dwellir-public/hyperliquid-skills`](https://github.com/dwellir-public/hyperliquid-skills): an
  agent skill (not an MCP server) from node vendor Dwellir, not Hyperliquid. Covers HyperEVM
  RPC, Info API and gRPC streaming through Dwellir endpoints; its `hyperliquid-data` variant
  excludes trade execution. MIT, 6 stars, last push 2026-10-20, not archived.

## Caveats

- No official Hyperliquid MCP server: verified via
  https://github.com/orgs/hyperliquid-dex/repositories?q=mcp returning 0 repositories.
- The verified community repo had only 3 stars and 4 forks on 2026-11-11, and no commit since 2025-03-25: a very low adoption signal
  for something that signs onchain transactions.
- At least six competing community repos exist (edkdev, 6rz6, midodimori, moner124,
  caiovicentino, mektigboy); only the ones described above were read.
- Unlike a CEX API key, Hyperliquid trading requires exposing a wallet/agent private
  key to third-party code. This is a materially higher risk profile than the CEX
  entries and should be flagged prominently to users.
- An npm package @hyperliquid-ai/mcp-server appeared in search results; the
  'hyperliquid-ai' npm scope was NOT verified as affiliated with Hyperliquid and
  should not be assumed official.

## Sources

Checked directly on 2027-01-01 (not run):

- <https://github.com/Impa-Ventures/hyperliquid-mcp> (README, `src/index.ts`, wallet tools)
- The four repos under "Other community repos"

Not re-checked since 2026-11-11 (GitHub search was unreachable from our network):

- <https://github.com/orgs/hyperliquid-dex/repositories?q=mcp>
- `gh repo list hyperliquid-dex` shows SDKs and node code only, no MCP or skills repo
