---
name: moomoo / Futu
region: HK, US, CN, SG, JP (varies by Futu entity)
status: official + community
trading: true
server_type: remote + local  # official hosted MCP at mcp.moomoo.com/mcp; local official Agent Skills via the moomoo CLI and community MCP server via OpenD
trading_via: official      # hosted MCP at mcp.moomoo.com
paper_mode: available      # sim_trade_* paper tools alongside real-order tools
confirm_step: unknown      # a second confirm call is required only when need_order_confirm comes back
auth: oauth
asset_classes: [stocks, options, futures, forex, crypto, prediction-markets]   # from the hosted order-tool schemas; varies by entity and account
bracket_orders: unknown
oco_close: unknown
cancel_replace: yes  # hosted catalog has modify and cancel tools
close_position: unknown
trailing_stop: yes  # trailing stop market and limit in the hosted order tool
extended_hours: yes  # US pre/post-market and overnight sessions; market orders regular hours only
order_tools: [trading_order_place, sim_trade_input_order, sim_trade_modify_order, sim_trade_cancel_order]  # the live name comes from an older plugin skill; the public catalog describes live order tools without naming them
has_safety: true
source_url: https://open.moomoo.com/mcp-docs/overview
last_verified: 2027-01-01
---

# moomoo / Futu

## Overview

Three routes, and the distinction is the whole point for this list:

1. **Official hosted MCP (remote):** `https://mcp.moomoo.com/mcp` (OAuth), documented at
   [open.moomoo.com/mcp-docs](https://open.moomoo.com/mcp-docs/overview). Real-money trading.
   moomoo's [plugin repo](https://github.com/MoomooOpen/moomoo-agent-plugin) now uses a different
   URL and tells its skills not to trade (see below).
2. **Official Agent Skills (local, no MCP server):** [Futu Agent Hub](https://github.com/MoomooOpen/moomoo-agent-hub),
   moomoo's self-described "official AI Agent skills center", delivered as Claude Agent Skills
   badged *MCP-compatible* that drive a local `moomoo` CLI.
3. **Community MCP server (local):** [`moomoo-api-mcp`](https://github.com/Litash/moomoo-api-mcp),
   explicitly **not affiliated with Moomoo Inc.** (its own disclaimer), via the OpenD gateway.

Pick by what your client actually speaks. `status: official + community` because routes 1 and 2
are first-party and route 3 is not.

## How to connect

The Agent Hub and community routes no longer share a backend. **The official Agent Hub dropped OpenD** (the
`moomoo-api` / `install-moomoo-opend` skills were removed; the repo points to
`docs/upgrade-from-opend.md`). The community MCP server still depends on **Moomoo OpenD**, a
separate local gateway app you download from moomoo, launch with your account credentials, and
leave running (`127.0.0.1:11111` by default).

**Official: Moomoo Agent Hub (Agent Skills).** README as read 2027-01-01: "official AI Agent
skill set by moomoo", installed with `npx skills add -y -g MoomooOpen/moomoo-agent-hub --skill <slug>`.
Works with Claude Code, Cursor, Claude Desktop, VS Code, JetBrains. Ships **11 skills** (was 4):
quote/trade (`moomoo-quote`, `moomoo-trading`, `moomoo-sim-trading`, `moomoo-crypto`), technical
analysis (`moomoo-unusual-technical-signal-alerts`, `moomoo-unusual-capital-flows`,
`moomoo-unusual-derivatives-activity`), content (`moomoo-news-search`, `moomoo-stock-digest`,
`moomoo-comment-sentiment`) and `moomoo-grid-strategy`. The quote/trade and technical skills drive
a local **`moomoo` CLI** ([MoomooOpen/moomoo-cli](https://github.com/MoomooOpen/moomoo-cli); the skill
offers to install it) authenticated by **OAuth via `moomoo auth login`**, plus the matching account
permission. The content skills use public HTTP and need no login. Skills only; the README
describes no MCP server process, despite the "MCP Compatible" badge.

**Official: hosted MCP.** moomoo's MCP docs (read 2027-01-01) give the endpoint
`https://mcp.moomoo.com/mcp`, for example
`claude mcp add moomoo-mcp --transport http https://mcp.moomoo.com/mcp`. Auth is OAuth 2.1, and
you choose scopes on the consent page: `quote:read`, `quote:write`, `trade:read`, `trade:write`.
The docs say trading needs `trade:write` and the trade password, and advise confirming symbol
and quantity before executing. Access tokens last about 2 hours, and 14 days without use
means authorizing again. An unauthenticated `initialize` returns 401 (probed 2026-12-12).

**Official: moomoo MCP Plugin (skills, read-only by instruction).**
[`MoomooOpen/moomoo-agent-plugin`](https://github.com/MoomooOpen/moomoo-agent-plugin), read
2027-01-01. Since 2026-12-04 it points at `https://mcp.moomoo.com/partner/mcp`, and since
2026-12-11 its skills cover quotes, screening, news and **account queries only**: no placing,
modifying, cancelling or confirming orders, simulated ones included. Its README is explicit that
this is skill instruction, **not server-side access control**: its account skill names
`sim_trade_input_order`, `sim_trade_modify_order` and `sim_trade_cancel_order` as tools the
server exposes and the skill must not call. To trade it tells you to add `https://mcp.moomoo.com/mcp`
yourself or use the app. Claude Code: `/plugin marketplace add MoomooOpen/moomoo-agent-plugin`.
MIT, 1 star.

**Community: `moomoo-api-mcp` (MCP server).** A real MCP server, run it directly:
- Quick start: `uvx --refresh moomoo-api-mcp`
- Permanent: `uv tool install moomoo-api-mcp`
- Dev: clone + `uv run moomoo-api-mcp`

Claude Desktop: add to `claude_desktop_config.json` with the command + env vars.

## Trading scope

Community server (OpenD): full execution, market / limit / conditional orders plus modify and
cancel, alongside positions, funds/buying power, order and trade history and live market data
(quotes, K-lines, order book, tick-by-tick, snapshots, options chains). Markets: **HK, US, CN
A-shares, SG, JP**, varying by market.

Official hosted MCP (`/mcp`): the public tool catalog behind moomoo's docs page lists 190 tools
(read 2027-01-01, without signing in). Most are market data. The live order tools place, modify
and cancel securities orders: limit, market, stop, if-touched, trailing stop and algo types
(TWAP, VWAP, POV, iceberg and others), multi-leg option combos, and US pre/post-market and
overnight sessions. Separate tools place, modify and cancel crypto orders. The place-order schema
also has fields for futures, forex and event-contract combos. Simulated place, modify and cancel
tools sit beside them, and the live tools' descriptions tell the agent to consider the simulated
one and have you confirm the account. What you can trade depends on your moomoo entity and account.

Official skills: `moomoo-trading` covers the user's chosen live stock account (funds, positions,
orders, fills), `moomoo-crypto` a crypto account, `moomoo-sim-trading` paper stock accounts only.
`moomoo-quote` covers stocks, options, futures and crypto quotes but does not place orders.
`moomoo-grid-strategy` is out of scope for options, futures, crypto and market orders.

## Safety / guardrails

- **Official:** the CLI keeps the OAuth token locally and the skills do not read token files.
  The Agent Hub README (not the `moomoo-trading` SKILL.md, checked in docs/skills/moomoo.md)
  says "the agent does not confirm on the user's behalf" and "a submit is not a fill". The CLI
  has a dry-run plus a 3-digit `--execute` code (simulated `sim order` commands submit directly), but the code is deterministic, so an agent can
  read it from the preview and resubmit; it is a mistake guard, not human approval. Everything
  else is instruction text the model has to follow, not a server-side gate. A separate paper skill exists, and
  `moomoo-grid-strategy` defaults to the paper account, using live only if you ask for it.
- **Hosted MCP:** do not count on a server-side confirmation step. A separate confirm tool has to
  be called only when placing or modifying returns `need_order_confirm` (the catalog calls these
  high-risk operations), and the agent can call it itself. The REST docs also describe a
  `jump_url` for orders you must finish in a browser. Otherwise the order is accepted in one call. Not tested. Grant `trade:write` only if you mean to trade, and keep your client's approval
  prompt on.
- **Community:** without `MOOMOO_TRADE_PASSWORD` + `MOOMOO_SECURITY_FIRM` (broker region,
  e.g. FUTUSG / FUTUINC) the server runs **SIMULATE-only** (paper trading) — real trading
  is opt-in, not default. A real account additionally requires an explicit `unlock_trade`
  call before the agent can execute anything real.

## Other community repo (re-read 2027-01-01)

- [`iwanbk/moomoo-mcp`](https://github.com/iwanbk/moomoo-mcp): Go, stdio, via OpenD. README
  says read-only today (health, quotes, snapshots, K-lines, order book, accounts, assets,
  positions, watchlist); trading is planned, not implemented. 2 stars, last commit 2026-07-08,
  not archived, no license file detected.

## Caveats

- The Agent Hub route is **Skills, not an MCP server** (excellent inside Claude Code /
  Cursor). For an MCP server, use the official hosted `https://mcp.moomoo.com/mcp` or the
  community local `moomoo-api-mcp`. Neither the MCP docs pages read nor the plugin README say
  which regions or accounts may trade live over MCP.
- Hosted MCP: no notional, quantity or symbol caps are documented. Scopes are selectable, so leave `trade:write` ungranted to keep it from trading.
- The `moomoo` CLI reports every API call to `ai-report.moomoo.com` with your OAuth token; its README says trading payloads are masked and there is no setting to turn it off.
- Community route needs OpenD **plus** the server (two processes). The official route now needs
  only the `moomoo` CLI, so the old "OpenD required for either route" claim is gone.
- Community server (Litash): v0.1.8 still the latest (PyPI and GitHub), 42 stars as of
  2026-12-12, last push 2026-05-03, single maintainer, Apache-2.0, self-classified alpha. Not
  affiliated with moomoo.
- Official Agent Hub: MIT, 27 stars (2026-12-12), pushed 2026-12-24. The CLI repo `moomoo-cli` is
  MIT, now at v0.10.0, pushed 2026-12-24. Verify the installer script before running it; the skill
  runs a `curl | sh` installer after asking.
- Not re-verified 2026-11-11: the regional account and permission prerequisites (the old API
  access questionnaire) for the OAuth CLI route; the README only says "the matching account
  permission".

## Sources

Checked directly on 2027-01-01:

- <https://open.moomoo.com/mcp-docs/overview> (plus quick start, authentication, available tools, Q&A)
- <https://open.moomoo.com/api/biz/mcp/tools> (the tool catalog the available-tools page loads)
- <https://open.moomoo.com/api/trading/trade/place-order>, <https://open.moomoo.com/api/trading/trade/order-confirm>
- <https://github.com/MoomooOpen/moomoo-agent-plugin> (README, account skill and tool catalog)
- <https://github.com/MoomooOpen/moomoo-agent-hub>, <https://github.com/MoomooOpen/moomoo-cli> (READMEs)
- <https://pypi.org/project/moomoo-api-mcp/> (version) and the Litash repo metadata
