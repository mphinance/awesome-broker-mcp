---
name: Deriv
region: Global (ex-US) — Malta / Cyprus
status: none
trading: false
server_type: n/a
source_url: https://tradersview.deriv.com/
last_verified: 2026-12-07
confidence: medium
---

# Deriv

## Overview

Deriv has no official MCP server, and as of 2026-12-07 no working community one either. Trade
press lumps Deriv into the broker-MCP wave because of its TradersView product, but
tradersview.deriv.com is a login-free web market-analysis dashboard (its `llms.txt` and home page
re-read 2026-12-07: no mention of MCP or Model Context Protocol, no trading). It is not an MCP
route. The only MCP option found in October, a two-tool read-only personal project
(`raju-deriv/mcp-deriv-api-server`), now returns 404 on GitHub (the GitHub API no longer lists it
under that user; a 0-star mirror survives at `mcp-research/raju-deriv__mcp-deriv-api-server`).
Status therefore moves from community to none.

## How to connect

Nothing to connect to. Deriv's own API docs (`developers.deriv.com/llms.txt`, a new Deriv API with
OAuth2 or PAT bearer auth and WebSocket options trading) contain no MCP mention.

## Trading scope

none. No MCP server to trade through.

## Caveats

- Correcting a common error: LeapRate and similar coverage frame Deriv's TradersView as its MCP
  play. It is not. No MCP endpoint, no Model Context Protocol mention, no order placement.
- No official Deriv MCP server found in web docs, `developers.deriv.com/llms.txt`,
  `api.deriv.com/llms.txt`, `tradersview.deriv.com/llms.txt`, the `deriv-com` GitHub org (a repo
  search for "mcp" there returns 0), or an npm search for "deriv mcp" (no Deriv-published MCP
  package). `mcp.deriv.com` does not resolve; `api.deriv.com/mcp` returns a 301 redirect that was
  not followed.
- The old community repo was minimal and already stale (0 stars, 4 commits, last push
  2025-01-07, 2 read-only tools: `get_active_symbols`, `get_account_balance`) before it vanished.
  The `raju-deriv` handle suggested a Deriv employee, but it was a personal account, never an
  org; aggregator sites that labelled it "the official implementation" were wrong. Whether it was
  deleted or made private could not be determined.
- DIY-wrapper candidate: Deriv's WebSocket API is public and documented.

## Sources

Checked directly on 2026-12-07:

- <https://tradersview.deriv.com/> and its `llms.txt`
- <https://developers.deriv.com/llms.txt>, <https://api.deriv.com/llms.txt>
- GitHub API: `raju-deriv/mcp-deriv-api-server` (404), user repo list, `deriv-com` org search
- npm registry search "deriv mcp"

Earlier (2026-10-12): the LeapRate and FXNewsGroup articles (third-party; not re-read).
