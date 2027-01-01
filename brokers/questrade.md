---
name: Questrade
region: Canada
status: community
trading: false
server_type: local
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: api-key              # Questrade OAuth2 refresh token held by the server
asset_classes: []          # quotes, positions, balances exposed; asset classes not stated
bracket_orders: no  # every verified community server is read-only
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://github.com/zachmelin/QuestradeMCP
last_verified: 2026-12-12
confidence: low  # official server reported but not opened; community details are solid
---

# Questrade

## Overview

> ⚠️ **Questrade has reportedly launched its own official hosted MCP server.** Its site blocks our
> automated checks, so we have not opened the pages. Search excerpts of its
> own help pages say: a remote server for Claude and ChatGPT, read-only access can be granted on its
> own, and an agent can draft an order but a person must approve it by push notification in the Questrade app
> before it is placed, changed or cancelled. Start with "Questrade MCP Technical Reference" on questrade.com.
> The fields above still describe the community servers.

Everything below covers the
independent community servers, and all of the verified ones are read-only. The most prominent is zachmelin/QuestradeMCP (published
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

- zachmelin/QuestradeMCP: 6 stars, latest release v0.0.13 (2026-06-10), no pushes since.
- Unofficial. The zachmelin README carries an explicit disclaimer: not affiliated
  with, endorsed by, or supported by Questrade Inc.
- Read-only. Mathuran/questrade-mcp (Deno/TypeScript) contains place_order and
  cancel_order tools in the codebase but they are DISABLED — do not describe it as
  trading-capable.
- At least five community repos exist (zachmelin/QuestradeMCP, Mathuran/questrade-mcp,
  DrWheelicus/questrade-mcp-server, e88z4/questrade-mcp, harinivenkat02/QuestradeMCP),
  varying widely in maturity. The first two were inspected in July; the others were README-read on 2026-11-11 (see below).
- Questrade refresh tokens are single-use; token persistence to
  ~/.questrade-mcp/tokens.json is a known operational friction point, and a token
  consumed by another process forces manual regeneration.
- Check Questrade's own help pages for its official server before choosing a community one.

## More community repos (checked 2026-11-11)

READMEs read 2026-11-11; stars and last push as of that date. All hold a Questrade refresh token. Tiny, unvetted; we read READMEs, not source.

- [`agustinsacco/questrade-mcp`](https://github.com/agustinsacco/questrade-mcp): TypeScript, **read-only by design** ("no tool places, changes or cancels orders"). 19 tools covering balances, positions, activities, executions, orders, option chains with Greeks, candles, plus technical analysis and portfolio reports. Ships 1 `SKILL.md`. 0 stars, last push 2026-11-08, MIT.
- [`DrWheelicus/questrade-mcp-server`](https://github.com/DrWheelicus/questrade-mcp-server): Node 22+, 8 tools (portfolio, positions, balances, quotes, price history, order history, account activity). No order-placement tool is listed. 1 star, latest v0.3.3, last push 2026-12-23, proprietary license (not open source).
- [`agrigoryan/questrade-cli`](https://github.com/agrigoryan/questrade-cli): JSON-first CLI claiming "full Questrade v1 API coverage (accounts, markets, symbols, orders)" built on its own `questrade-api` package. The README documents `orders create`, `update` and `cancel` commands, so this CLI can trade; no guardrails documented. 1 star, last push 2026-02-12, MIT.
- [`harinivenkat02/QuestradeMCP`](https://github.com/harinivenkat02/QuestradeMCP): README is a copy of `zachmelin/QuestradeMCP` (its badges still point there); treat as a duplicate. 0 stars, MIT.
- [`m-turnergane/qte-mcp-trading-engine`](https://github.com/m-turnergane/qte-mcp-trading-engine): "Questrade MCP Trading Engine", a Python trading-engine monorepo, not a plain MCP server. Broker adapter disabled by default (`BROKER_DISABLED=true`), no live orders in its current milestone, and its later work pivoted to IBKR shadow trading. 0 stars, last push 2026-09-09, no license file.
- Not a server: `ParthrajVeluri/questrade_agent` is a voice-command LangGraph prototype that submits only paper orders (0 stars, MIT). `Faraz9877/questrader-oauth`, `IIReDeeMeRII/questrade-mcp`, `BertPlank/questrade-mcp` and `e88z4/questrade-mcp` are empty or near-empty.


## Sources

Re-checked 2027-01-01: zachmelin (still v0.0.13), Mathuran, DrWheelicus and agustinsacco source, and the agrigoryan README. questrade.com could not be opened, so `last_verified` was left alone.

Re-checked 2026-12-12: zachmelin, Mathuran and DrWheelicus READMEs (all still read-only; DrWheelicus lists the same 8 tools).

Checked directly on 2026-11-11: READMEs and repo metadata of the repos in the section above via the GitHub API, plus `gh search repos` for "questrade" with mcp, skills, agent and cli.

Checked directly on 2026-07-16:

- <https://github.com/zachmelin/QuestradeMCP>
- <https://github.com/mathuran/questrade-mcp>
- <https://www.pulsemcp.com/servers/gh-mathuran-questrade>
