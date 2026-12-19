---
name: Tiger Brokers
region: Asia (Singapore/HK/China) — multi-market
status: official
trading: true
server_type: remote + local  # hosted server is read-only; local stdio (uvx) trades
trading_via: official       # tigermcp
paper_mode: unknown         # OpenAPI has paper accounts; MCP support unconfirmed
confirm_step: client-only   # preview_order exists but nothing forces it
auth: api-key               # Tiger ID + RSA private key + account in env vars
asset_classes: [stocks, options, futures]
bracket_orders: unknown
oco_close: unknown
cancel_replace: no  # no modify/replace-order tool
close_position: unknown
trailing_stop: yes  # TRAIL order type handled in code
extended_hours: yes  # outside-RTH flag on orders
order_tools: [preview_order, place_order, cancel_order]
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://docs.itigerup.com/docs/mcp
last_verified: 2026-12-12
confidence: high
---

# Tiger Brokers

## Overview

Tiger Brokers ships an official MCP server called tigermcp, documented on Tiger's own docs
site ([docs.itigerup.com/docs/mcp](https://docs.itigerup.com/docs/mcp), markdown source `updatedAt` 2026-08-11, page footer "Updated 2 months ago")
and in their first-party openapi-python-sdk repo, and published to PyPI under TigerBrokers
authorship (openapi@itiger.com). It runs locally via uvx tigermcp and supports trading
operations against Tiger Open API, with an opt-in read-only mode via
TIGERMCP_READONLY=true. Integrates with Claude Code, Cursor and Trae.

Tiger also documents a **hosted remote MCP** at `https://mcp.tigerfintech.com/mcp`
([docs](https://docs.itigerup.com/docs/remote-mcp), page updated 2026-11-03): OAuth 2.1, individual
users only, **read-only today** (27 tools for quotes, news, account and order/trade queries; the
docs say trading is coming later). On the consent screen you pick live and/or paper accounts and
scopes (all `:read`, none checked by default). A grant lasts at most 15 days.

## How to connect

```bash
uvx tigermcp — with env vars TIGEROPEN_TIGER_ID, TIGEROPEN_PRIVATE_KEY, TIGEROPEN_ACCOUNT. Set TIGERMCP_READONLY=true to disable order placement.
```

Read-only, hosted: `claude mcp add --transport http tiger-mcp https://mcp.tigerfintech.com/mcp`

## Trading scope

Stocks, options and futures across US, HK, CN and SG markets via Tiger Open API.

Tool surface (read from `server.py` on the SDK repo's main branch, 2026-10-12): about 23
registered tools. Market data (quotes, depth, ticks, K-lines, intraday, capital flow,
option expirations/chains, market status), account (positions, assets, asset analysis),
contract lookup, and order tools: `preview_order`, `place_order`, `cancel_order`,
get orders, get order detail, get transactions. Order types handled in code: MKT, LMT,
STP, STP_LMT, TRAIL, TWAP, VWAP, with optional time-in-force and outside-RTH flags.
There is **no modify/replace-order tool**. The repo is ahead of the PyPI release in
time (main last pushed 2026-09-17, PyPI still 0.1.7), so the published package may differ
slightly from the source read here.

## Caveats

- The trading route is the local stdio server: you run it yourself and it holds your
  Tiger private key. The hosted endpoint needs no key but cannot trade.
- Auth is a Tiger ID + RSA private key + account number in env vars, not OAuth. Key
  material sits on the host machine.
- PyPI package is at v0.1.7 (released 2026-03-03) — early version numbering despite
  official authorship; expect API churn.
- Officiality is stated on Tiger's own docs site and the package is authored by
  TigerBrokers (openapi@itiger.com). The server code lives inside the SDK package; there
  is no dedicated MCP repo in the `tigerfintech` org.
- **Guardrails are thin.** The only control is `TIGERMCP_READONLY=true` (also accepts `1`
  or `yes`), which disables `place_order` and `cancel_order`; confirmed in source, where
  those two are the only functions that check the flag and return an error. It defaults to
  off, so trading is enabled unless you set it. Tiger's example config ships it set to `true`, but with
  it unset or `false` there is no draft or confirm step (`preview_order` exists, nothing
  forces it) and no per-order limits are documented.
- **Paper account support for the MCP: unconfirmed.** Tiger OpenAPI has paper accounts, but
  no MCP page says you can point `TIGEROPEN_ACCOUNT` at one.
- HK (TBHK) clients also need a 2FA token (`TIGEROPEN_TOKEN`). Real-time quotes need a
  separately purchased API quote permission. Docs run it as
  `uvx --python 3.13 tigermcp`.
- Institutional accounts additionally need TIGEROPEN_SECRET_KEY and TIGEROPEN_TOKEN.
- Do not confuse with 'Tiger MCP' from Tiger Data / TigerData (the TimescaleDB
  company) — unrelated product, appears in the same searches. Also distinct from the
  community repo luxiaolei/tiger-mcp.

## Related first-party repos

Both under the `tigerfintech` org, not archived, no license file. READMEs read 2026-11-11. These are Agent Skills (`SKILL.md`) that teach a coding agent to write Tiger Open API SDK code. They are not MCP servers and do not execute orders themselves.

- [`tigerfintech/tigeropen-skill`](https://github.com/tigerfintech/tigeropen-skill): 7 `SKILL.md` skills, one per SDK language (Python, Java, TypeScript, Go, Rust, C++, C#). 17 stars, last push 2026-10-22. Install with `npx skills add tigerfintech/tigeropen-skill`. Ships a `DISCLAIMER.md` risk notice.
- [`tigerfintech/tigeropen-skill-us`](https://github.com/tigerfintech/tigeropen-skill-us): 2 `SKILL.md` skills (Python, Java) for the TradeUP (US market) variant of the API: US stocks, ETFs and options. 0 stars, last push 2026-08-04.

## Other community repos (checked 2026-11-11)

The `tigerfintech` org (35 repos) holds SDKs, the two skills repos above and vendored third-party libraries; it has no separate MCP, agent or CLI repo. READMEs read 2026-11-11; stars and last push as of that date. Neither community repo is endorsed by Tiger. We read READMEs, not source.

- [`yogyrahmawan/tiger-mcp`](https://github.com/yogyrahmawan/tiger-mcp): Go server for the Tiger Open API, **read-only**: the README says it never places, modifies or cancels orders (market data, depth, positions, assets, order history). You still hand it your Tiger credentials via environment variables. 1 star, last push 2026-07-04, MIT. Unvetted.
- [`teratron/tigertrade-mcp`](https://github.com/teratron/tigertrade-mcp): **not Tiger Brokers.** It bridges the Tiger.com "Tiger Trade" desktop trading terminal, a different product. Write tools are only registered with `--enable-trading`, default `dry_run: true`, and require a confirm text. Trading features are still marked pending in its roadmap. 0 stars, last push 2026-05-19, no license file.
- Name collisions: TigerGraph and Timescale "Tiger MCP" repos are databases, not brokers. `luxiaolei/tiger-mcp` (already noted above) was not re-read.

## Sources

Re-checked 2026-12-12: <https://docs.itigerup.com/docs/mcp>,
<https://docs.itigerup.com/docs/remote-mcp>, its protected-resource metadata, `server.py` read-only
gating and PyPI (`tigermcp` still 0.1.7). SDK releases through v3.9.5 (2026-12-06) exist.

Re-checked 2026-11-11: the MCP docs page `.md` is unchanged in substance (updatedAt still 2026-08-11; same uvx config, `TIGERMCP_READONLY`, personal vs institutional env vars). The SDK repo has newer releases (v3.8.1 2026-11-04, v3.9.0 2026-11-05) but the MCP example directory's last commit is 2026-03-03 and PyPI `tigermcp` is still 0.1.7, so the SDK releases do not change the MCP server. The llms.txt byte change is not MCP-related.

Checked directly on 2026-10-12:

- <https://docs.itigerup.com/docs/mcp> and its `.md` export (config JSON, TIGERMCP_READONLY wording, env vars)
- `tigeropen/examples/ai/mcp_server/tigermcp/server.py` in <https://github.com/tigerfintech/openapi-python-sdk> (tool list, read-only gating, order types)
- <https://pypi.org/pypi/tigermcp/json> (still 0.1.7, 2026-03-03)

Checked directly on 2026-10-09:

- <https://docs.itigerup.com/docs/mcp>

Checked directly on 2026-07-16:

- <https://github.com/tigerfintech/openapi-python-sdk>
- <https://pypi.org/project/tigermcp/>
