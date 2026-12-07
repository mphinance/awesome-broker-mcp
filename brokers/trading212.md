---
name: Trading 212
region: UK / EU
status: community
trading: true
server_type: local
source_url: https://github.com/RohanAnandPandit/trading212-mcp-server
last_verified: 2026-12-07
confidence: high
---

# Trading 212

## Overview

No official server, but **several direct community MCP servers exist and they place
real orders** — built on Trading 212's official public beta API (Settings → API (Beta),
Basic Auth). This is a real API-backed path, not screen-scraping.

> An earlier version of this page said "none through any existing MCP server" and filed
> Trading 212 as `aggregator-only`, reachable only via SnapTrade. That was wrong.

Two servers were read at source (re-read 2026-10-12; Rohan's re-checked 2026-12-07, KyuRish
re-checked for state only, no new commits):

1. [`RohanAnandPandit/trading212-mcp-server`](https://github.com/RohanAnandPandit/trading212-mcp-server)
   MIT, 71 stars (63 in October), last push 2026-12-05, last commit seen 2026-11-29, not
   archived. Since October it gained a Claude Code plugin packaging (2026-11-17, bundles the
   MCP server and a portfolio-analysis skill), tolerance for new upstream enum values, history
   tools that follow `nextPagePath`, and dependency and CI bumps; the tool surface is still the
   same 28 `@mcp.tool` registrations and the demo default in `settings.py` is unchanged.
   Substantially rewritten since the July check (MCP Python SDK 2.x, package layout under
   `src/trading212_mcp/`, SQLite response cache, request validation); the changelog
   still says 0.2.0 "Unreleased," so it is installed from a git checkout (or
   `pip install .`), not from a published release. 28 tools:
   `place_market_order`, `place_limit_order`, `place_stop_order`,
   `place_stop_limit_order`, `cancel_order`, pie CRUD, positions, history and
   instrument search. Tools carry MCP annotations (`read_only_hint` /
   `destructive_hint`). Quoted from its README: "Tool annotations describe effects; they
   do not implement permissions", so the real controls are your API key permissions and
   your MCP client's approval prompts.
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
primary account currency, and it is still labelled beta. Per the docs
(`docs.trading212.com/api`, re-read 2026-12-07) the environments are Paper Trading (demo)
`https://demo.trading212.com/api/v0` and live `https://live.trading212.com/api/v0`, authenticated
with an API key and secret as HTTP Basic credentials. Note these are API base paths, not
pages: opening the bare base URL in a browser or with curl gives 403/404 (the upstream checker
flagged them as dead on 2026-12-07), while an unauthenticated call to an endpoint such as
`/api/v0/equity/account/info` returns 401, which is a live API.
No official Trading 212 MCP server was found in its API docs (`llms.txt`); the main
site is behind a Cloudflare challenge, so its marketing pages could not be read.

**Hosted alternative:** [SnapTrade](../aggregators/snaptrade.md)'s hosted MCP is reported to
cover Trading 212 (the broker list does not trace to its MCP page). Its portfolio server is
read-only; as of Dec 2026 SnapTrade also documents a separate trading server, but whether
Trading 212 accounts are tradable through it was not verified (SnapTrade's per-broker support
guide could not be read).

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
> Do not write it unqualified. No server-side switch to disable order
> placement; limit it with API key permissions.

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

## Sources

Checked directly on 2026-10-12 (both repos cloned, client, settings and tool
registration read; Trading 212 API docs via `docs.trading212.com/llms.txt`, PyPI
metadata for KyuRish):

- <https://github.com/RohanAnandPandit/trading212-mcp-server>
- <https://github.com/KyuRish/trading212-mcp-server>
- <https://docs.snaptrade.com/docs/mcp-server> (re-read 2026-12-07 for the SnapTrade note above)
- <https://docs.trading212.com/api>

Re-checked directly on 2026-12-07: <https://docs.trading212.com/llms.txt> (API environments
and auth unchanged, still no MCP mention), the two API base hosts (curl, 401 on endpoints),
and Rohan's repo (shallow clone: git log, `@mcp.tool` count, `ENVIRONMENT` default). KyuRish:
`gh api` and release list only (v0.4.0, last push 2026-08-20), README ENVIRONMENT lines
re-grepped, still `"live"` at lines 76 and 117.
