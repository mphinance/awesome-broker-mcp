---
name: Questrade
region: Canada
status: community
trading: false
server_type: local
source_url: https://github.com/zachmelin/QuestradeMCP
last_verified: 2026-12-07
confidence: high
---

# Questrade

## Overview

No official Questrade MCP server exists, but several independent community servers do,
and all of them are read-only. The most prominent is zachmelin/QuestradeMCP (published
to npm as questrade-mcp-server), exposing get_accounts, get_positions, get_balances,
get_orders, search_symbols, get_symbol, get_quotes, get_candles and refresh_token over
Questrade's OAuth2 REST API. Notably, Questrade's own REST API does support order
placement (POST /v1/accounts/:id/orders), so an execution-capable server is buildable
— but no shipping server enables it.

## How to connect

```bash
npx questrade-mcp-server (or npm install -g questrade-mcp-server)
```

## Trading scope

none — every verified server is read-only

## Caveats

- Unofficial. The zachmelin README carries an explicit disclaimer: not affiliated
  with, endorsed by, or supported by Questrade Inc.
- Read-only. Mathuran/questrade-mcp (Deno/TypeScript) contains place_order and
  cancel_order tools in the codebase but they are DISABLED — do not describe it as
  trading-capable.
- At least five community repos exist (zachmelin/QuestradeMCP, Mathuran/questrade-mcp,
  DrWheelicus/questrade-mcp-server, e88z4/questrade-mcp, harinivenkat02/QuestradeMCP),
  varying widely in maturity. Re-checked 2026-12-07: zachmelin (npm `questrade-mcp-server`
  0.0.13, last push 2026-06-10, 6 stars, README still lists `get_orders` and no placement
  tool, still carries the unofficial disclaimer); `agustinsacco/questrade-mcp` (new, pushed
  2026-11-08) and `DrWheelicus/questrade-mcp-server` (pushed 2026-11-13) both state
  read-only in their READMEs. `BertPlank` and `IIReDeeMeRII` repos are near-empty JSON
  stubs. Mathuran last pushed 2026-03-24. We read READMEs for the newer ones, not source.
- One new community README (agustinsacco) says Questrade's "personal apps" cannot trade
  through the API. We did not verify that against Questrade; it would contradict the
  "order placement endpoint exists" claim above for personal-use keys, so treat order
  placement as partner-only until confirmed.
- Questrade refresh tokens are single-use; token persistence to
  ~/.questrade-mcp/tokens.json is a known operational friction point, and a token
  consumed by another process forces manual regeneration.
- questrade.com/api (and `llms.txt`) still return HTTP 403 to automated fetch (re-tried 2026-12-07), so the absence of an
  official Questrade MCP offering is inferred from search results plus the community
  repos' own 'unofficial' disclaimers, not from a directly fetched first-party page.
- Strong DIY-wrapper candidate: the official OAuth REST API covers order placement, so
  a first-party-grade execution server is achievable.

## Sources

Checked directly on 2026-07-16; zachmelin and other community READMEs, npm and push dates re-opened 2026-12-07:

- <https://github.com/zachmelin/QuestradeMCP>
- <https://github.com/mathuran/questrade-mcp>
- <https://www.pulsemcp.com/servers/gh-mathuran-questrade>
