---
name: Trading 212
region: UK / EU
status: community
trading: true
server_type: local
trading_via: community      # RohanAnandPandit and KyuRish servers
paper_mode: default         # code falls back to demo; KyuRish quickstart hardcodes live
confirm_step: client-only   # no server-side confirm on order tools
auth: api-key               # Trading 212 API key, Basic Auth
asset_classes: [stocks, etfs]
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: partial  # extended_hours flag on market orders
order_tools: [place_market_order, place_limit_order, place_stop_order, place_stop_limit_order, cancel_order]  # names from the two community servers read at source
has_safety: true
source_url: https://github.com/RohanAnandPandit/trading212-mcp-server
last_verified: 2027-01-01
confidence: high
---

# Trading 212

## Overview

No official server, but **several direct community MCP servers exist and they place
real orders** — built on Trading 212's official public beta API (Settings → API (Beta),
Basic Auth). This is a real API-backed path, not screen-scraping.

> An earlier version of this page said "none through any existing MCP server" and filed
> Trading 212 as `aggregator-only`, reachable only via SnapTrade. That was wrong.

Two servers were read at source (2026-10-12; both re-checked 2027-01-01):

1. [`RohanAnandPandit/trading212-mcp-server`](https://github.com/RohanAnandPandit/trading212-mcp-server)
   MIT, 71 stars (2026-12-12), last push 2027-01-01, not archived. Substantially
   rewritten since the July check (MCP Python SDK 2.x, package layout under
   `src/trading212_mcp/`, SQLite response cache, request validation); the changelog
   still says 0.2.0 "Unreleased." It is installed from a git checkout (or
   `pip install .`), or, since 2026-11-17, as a Claude Code plugin from the repo's own
   marketplace (`/plugin install trading212 --marketplace RohanAnandPandit/trading212-mcp-server`),
   which stores the key in the system credential store and defaults the environment to
   `demo`. The repo also adds a read-only portfolio analysis skill. 28 tools:
   `place_market_order`, `place_limit_order`, `place_stop_order`,
   `place_stop_limit_order`, `cancel_order`, pie CRUD, positions, history and
   instrument search. Tools carry MCP annotations (`read_only_hint` /
   `destructive_hint`). Quoted from its README: "Tool annotations describe effects; they
   do not implement permissions", so the real controls are your API key permissions, your
   MCP client's approval prompts and, since 2026-12-13, `TRADING212_READ_ONLY=true`, which hides
   and blocks every write tool (default `false`).
2. [`KyuRish/trading212-mcp-server`](https://github.com/KyuRish/trading212-mcp-server)
   On PyPI as `trading212-mcp-server`, latest release v0.4.0
   (2026-08-20, also last push), 10 stars. The README advertises "32 tools," but the
   source registers 28 (`@mcp.tool` count), including `place_market_order`,
   `place_limit_order`, `place_stop_order`, `place_stop_limit_order`, `cancel_order`
   and 4 analytics tools. Nice touch: it tags tools
   with MCP `ToolAnnotations` (`readOnlyHint` / `destructiveHint`) so clients can tell
   reads from order writes.

## How to connect

Deliberately not given as a copy-paste line. See the safety section — the published
quickstart configs are exactly the thing you should not paste.

## Trading scope

Equities and ETFs via Trading 212's API: market, limit, stop and stop-limit orders,
order cancellation, and pie management. Per Trading 212's API docs, the public API
works only for **Invest and Stocks ISA** accounts (no CFD), orders execute only in the
primary account currency, and it is still labelled beta. Demo is
`https://demo.trading212.com/api/v0`, live is `https://live.trading212.com/api/v0`
(the bare base paths return 403 to a plain GET, but `/equity/account/summary` on demo
returns 401 without credentials, so they are live API bases, not dead links).
No official Trading 212 MCP server was found in its API docs (`llms.txt`); the main
site is behind a Cloudflare challenge, so its marketing pages could not be read.

**SnapTrade alternative (changed):** [SnapTrade](../aggregators/snaptrade.md)'s docs (read
2027-01-01) describe two hosted MCP servers: a read-only **portfolio** server
(`https://agent.snaptrade.com/mcp/portfolio`, with `https://mcp.snaptrade.com/mcp` kept
as an alias) and a **trading** server (`https://agent.snaptrade.com/mcp/trading`) that
can preview, place and cancel orders, gated by per-account trading access and a
brokerage connection with trade access. Neither can move money. The MCP page I read does
not mention Trading 212, so whether Trading 212 connections can trade through it was
**not verified**.

## Safety / guardrails

> ### ⚠️ The code defaults to demo. One server's quickstart still wires you to live.
>
> Both facts are true and they point opposite ways, so state them separately.
>
> **In code**, both servers fall back to demo when the env var is unset:
> - Rohan: `src/trading212_mcp/settings.py`: `os.getenv("ENVIRONMENT", "demo")`
>   (typed `Literal["demo", "live"]`). Its README config examples now say
>   `"ENVIRONMENT": "demo"` and tell you to start there. Its setup text also says to
>   keep credentials out of MCP client config and chat.
> - KyuRish: `api/client.py`: `environment or os.getenv("ENVIRONMENT") or
>   os.getenv("T212_ENV", "demo")`, base URL `https://{environment}.trading212.com/api/v0`
>
> **In practice**, KyuRish's copy-paste Claude Desktop and Claude Code config blocks
> still **hardcode `"ENVIRONMENT": "live"`** (README lines 76 and 117 as of v0.4.0).
> Anyone following that quickstart is pointed at real money from the first tool call.
>
> So "defaults to demo" is true of the code and misleading about KyuRish's product.
> Do not write it unqualified. Rohan's server can turn off all writes with
> `TRADING212_READ_ONLY=true`; KyuRish's has no such switch, so limit it with API key
> permissions.

This is also why we read source instead of READMEs: a summary of these same READMEs
reported "live is the default," which is false in code. Both the summary and the naive
"defaults to demo" reading are wrong in different directions.

## Caveats

- No server-side confirmation step on order tools was found in either source; rely on your
  client's approval prompts.
- Both servers are unofficial. Trading 212 does not endorse them.
- The API is itself a **public beta** — Trading 212 may change or restrict it.
- If you use these, set the environment variable **explicitly**. Do not rely on the
  fallback, and do not trust the config block in the README.

## Other community servers (checked 2026-11-11)

READMEs read 2026-11-11; stars as of that date, last push re-checked 2027-01-01. None are endorsed by Trading 212, all use your Trading 212 API key (and secret), and none was read at source, so tool counts are the READMEs' claims. The tiny ones are unvetted code holding credentials that can place real orders.

- [`enderekici/trading212-mcp`](https://github.com/enderekici/trading212-mcp): Node/TypeScript with Docker and Compose options. Market, limit, stop and stop-limit orders, pies, portfolio. 2 stars, last push 2026-02-27, MIT. Defaults to `TRADING212_ENVIRONMENT=demo`. No confirmation layer documented.
- [`abaddon/trading212MCP`](https://github.com/abaddon/trading212MCP): published on npm as `@abaddon83/trading212-mcp`; exposes every REST endpoint in the official OpenAPI spec, including the four `place_*_order` tools. 0 stars, last push 2026-07-10, no license file. Quickstart uses `demo`; sells are a negative quantity.
- [`AjvoGod/trading212-mcp`](https://github.com/AjvoGod/trading212-mcp): **read-only by design**, no order tools (README states you cannot buy or sell). Portfolio analytics, dividends, FIFO holding periods. 0 stars, last push 2026-05-22, MIT. Its default environment is `live`.
- [`sheikhomer/T212MCP`](https://github.com/sheikhomer/T212MCP): one read-only `GetPortfolio` tool over HTTP. 0 stars, last push 2025-11-02, no license file. Stale.

## Sources

Re-checked 2027-01-01: Rohan repo (README, changelog, `settings.py`, read-only mode in `server.py`, 28 tool
registrations), KyuRish repo (28 registrations, README config blocks, last push still 2026-08-20) and PyPI
(0.4.0), Trading 212 API docs and SnapTrade's MCP docs. Earlier check 2026-11-11: Rohan repo metadata/README/commits via GitHub, `docs.trading212.com/api`
and `llms.txt` (unchanged substance), and SnapTrade's MCP docs. Earlier check 2026-10-12 (both repos cloned, client, settings and tool
registration read; Trading 212 API docs via `docs.trading212.com/llms.txt`, PyPI
metadata for KyuRish):

- <https://github.com/RohanAnandPandit/trading212-mcp-server>
- <https://github.com/KyuRish/trading212-mcp-server>
- <https://docs.snaptrade.com/docs/mcp-server> (re-read 2027-01-01)
- <https://docs.trading212.com/api>
