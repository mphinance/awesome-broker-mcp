---
name: Lightspeed
region: US
status: aggregator-only
trading: true
server_type: n/a
source_url: https://lightspeed.com/trading/api-trading
last_verified: 2026-12-07
confidence: medium
---

# Lightspeed

## Overview

No MCP server exists for Lightspeed Trading (the US broker at lightspeed.com). A
GitHub search for 'lightspeed trading mcp' returns 0 results, and Lightspeed's own API
Trading page makes no mention of MCP, AI agents or Claude. Lightspeed does offer
'Lightspeed Connect', an API trading product that can place and execute orders on US
exchanges with multiple routing options and a certification environment for paper
trading — a DIY-wrapper candidate, but not an MCP server.

## Update 2026-10-09: reachable through ConnectTrade

ConnectTrade's own capability matrix (<https://connecttrade.com/llms-full.txt>) lists
Lightspeed with equities and options trading. ConnectTrade has a [documented, production MCP
server](../aggregators/connecttrade.md) with a mandatory two-step trade confirmation, but it
needs ConnectTrade platform credentials and is aimed at fintech platforms, not individuals.
So there is still no MCP from Lightspeed itself; the only MCP route is via that aggregator.
This was read from ConnectTrade's docs, not tested with credentials.

Re-checked 2026-12-07: the API Trading page now describes Lightspeed Connect as an
event-driven WebSocket API (JSON over a persistent connection; U.S. equities and options,
including multi-leg up to four legs, locate API, paper trading, a browser API console) and
links an "AI-Ready Documentation" page (Markdown docs, llms.txt, llms-full.txt, "Open in
Claude/ChatGPT" buttons). That is docs for AI coding assistants, not an MCP server; neither
page mentions MCP, and a GitHub repo search for 'lightspeed trading mcp' still returns 0.
ConnectTrade's matrix still lists Lightspeed with equities and options trading (no futures,
no transactions feed), unchanged.

## How to connect

No broker-run MCP exists. The only route is the ConnectTrade aggregator (see the update above).

## Trading scope

None directly. Via ConnectTrade only: equities and options per its capability matrix.

## Caveats

- CRITICAL NAME COLLISION — the single biggest false-positive risk in this cluster.
  Searching 'Lightspeed MCP server' surfaces real, working MCP servers that have
  NOTHING to do with the broker: Apideck's 'Lightspeed MCP Server' and viasocket's
  'MCP Server for Lightspeed Retail POS (X-Series)' are for Lightspeed Commerce
  (retail/eCommerce POS), and 'Red Hat Lightspeed' is Red Hat's RHEL management
  product. None of these connect to the broker.
- Confidence is medium rather than high precisely because the name collision degrades
  search quality — a broker-specific repo under an unexpected name could plausibly be
  missed. The first-party page's silence on MCP is the strongest evidence.
- REST/API only — Lightspeed Connect is a DIY-wrapper candidate. The page does not
  specify whether it is REST, FIX or another protocol.
- No first-party mention of MCP on the API Trading page or the AI-documentation page. The
  actual Connect API docs sit behind the API console login, so their llms.txt was not read.

## Sources

Re-checked directly on 2026-12-07:

- <https://lightspeed.com/trading/api-trading>
- <https://lightspeed.com/trading/api-trading/ai-documentation>
- <https://connecttrade.com/llms-full.txt> (capability matrix)
- GitHub repository search for 'lightspeed trading mcp' (0 results)

Checked directly on 2026-07-16:

- <https://github.com/search?q=lightspeed+trading+mcp&type=repositories>
