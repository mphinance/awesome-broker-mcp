---
name: Hyperliquid
region: Global / onchain (decentralized perps DEX)
status: community
trading: true
server_type: local
source_url: https://github.com/Impa-Ventures/hyperliquid-mcp
last_verified: 2026-12-07
confidence: medium
---

# Hyperliquid

## Overview

Hyperliquid has no first-party trading MCP server. The official hyperliquid-dex GitHub
organization lists 11 repos (SDKs, node, order_book_server and similar) and a code search for
"mcp" there returns one hit, with no MCP server repo. Hyperliquid's GitBook docs do expose a
documentation MCP server (`https://hyperliquid.gitbook.io/hyperliquid-docs/~gitbook/mcp`,
named "Hyperliquid Docs MCP Server", answered an initialize with 200 on 2026-12-07) that lets
an agent search and read the docs; it is GitBook's generic docs feature, has no account or
trading access, and `llms.txt` advertises it. Multiple community trading servers exist.
Impa-Ventures/hyperliquid-mcp (TypeScript, wraps the Hyperliquid SDK) can place and cancel
real orders, but its last push was 2025-03-25 (3 stars), so it looks abandoned.

## How to connect

```bash
pnpm install -g hyperliquid-mcp (or via npx in Claude Desktop config; Node 22+)
```

## Trading scope

Perpetuals and spot on the Hyperliquid DEX. Impa-Ventures/hyperliquid-mcp exposes
place_order (limit, market, conditional), cancel_order, and transfer_spot_perp, plus
market data tools (get_l2_book, get_candle_snapshot) — 13+ tools total.

## Caveats

- No official Hyperliquid trading MCP server: the org repo list has none (checked via the
  GitHub API 2026-12-07). The GitBook docs MCP is read-only documentation search.
- The verified community repo has only 3 stars and was last pushed 2025-03-25: low adoption
  and stale for something that signs onchain transactions. By stars, the more active
  community repos in a name search were caiovicentino/hyperliquid-mcp-server (38 stars, last
  push 2025-11-10), kukapay/hyperliquid-info-mcp (30, 2025-05, info only), edkdev/hyperliquid-mcp
  (25, 2025-10) and GigabrainGG/hyperliquid-mcp (20, 2026-05). Only star and push metadata
  was read for those; trading capability was not verified.
- At least six competing community repos exist (edkdev, 6rz6, midodimori, moner124,
  caiovicentino, mektigboy); only Impa-Ventures was fetched and verified.
- Unlike a CEX API key, Hyperliquid trading requires exposing a wallet/agent private
  key to third-party code. This is a materially higher risk profile than the CEX
  entries and should be flagged prominently to users.
- An npm package @hyperliquid-ai/mcp-server appeared in search results; the
  'hyperliquid-ai' npm scope was NOT verified as affiliated with Hyperliquid and
  should not be assumed official.

## Sources

Checked directly on 2026-12-07:

- <https://github.com/Impa-Ventures/hyperliquid-mcp> (README tool list and repo metadata)
- <https://github.com/hyperliquid-dex> (org repo list via GitHub API)
- <https://hyperliquid.gitbook.io/hyperliquid-docs/llms.txt> and the docs MCP endpoint (initialize only)
