---
name: Alpaca
region: US
status: official
trading: true
server_type: remote + local  # official hosted OAuth MCP; local via uvx alpaca-mcp-server
trading_via: official
paper_mode: default        # local server; hosted picks live or paper by endpoint
confirm_step: client-only  # no per-order confirmation documented
auth: api-key              # local server; hosted uses oauth
asset_classes: [stocks, etfs, options, crypto]
bracket_orders: partial  # stocks/ETFs only; crypto takes no brackets
oco_close: partial  # stocks/ETFs only: place_stock_order takes order_class "oco"
cancel_replace: yes  # replace_order_by_id
close_position: yes  # close_position (full or partial) and close_all_positions
trailing_stop: partial  # stocks/ETFs only
extended_hours: partial  # stocks/ETFs only: extended_hours flag on limit orders
order_tools: [place_stock_order, place_crypto_order, place_option_order, replace_order_by_id, cancel_order_by_id, cancel_all_orders, close_position, close_all_positions, exercise_options_position]  # local server
has_safety: true
source_url: https://alpaca.markets/mcp-server
context7_id: /websites/alpaca_markets_us  # official Alpaca docs; resolved 2026-12-09
last_verified: 2027-01-01
---

# Alpaca

## Overview

**Official, first-party.** Alpaca ships this themselves — it has a product page on
[alpaca.markets](https://alpaca.markets/mcp-server) under their Trading API products,
and the repo's own README opens with "Alpaca's **official** MCP Server." It lives in
Alpaca's own GitHub org, [`alpacahq`](https://github.com/alpacahq/alpaca-mcp-server).

Two official routes. The `alpaca-mcp-server` package is **local**: you run the process
yourself (official and local are independent axes). Its README says Claude Mobile and ChatGPT need a
remote MCP server and that the package "does not configure remote MCP authentication", so
you must not expose it to the public internet with your Alpaca keys. The second route is
**remote**, below.

**Alpaca also runs hosted, OAuth-protected MCP endpoints.** The first-party
[`alpacahq/agentic`](https://github.com/alpacahq/agentic) repo (README read 2027-01-01)
lists `https://api.alpaca.markets/mcp` (Trading and Market Data, live),
`https://paper-api.alpaca.markets/mcp` (paper), plus Broker API endpoints at
`broker-api.alpaca.markets/mcp` and `broker-api.sandbox.alpaca.markets/mcp` for broker
partners. Setup is via Cursor, Claude Code or Codex plugins (`alpaca-trading`,
`alpaca-broker`) or a manual config. Per the README, hosted access currently supports
those three clients (plus VS Code for Broker MCP). Both Trading endpoints expose Market Data
tools alongside trading tools. We read the README and probed `api.alpaca.markets/mcp`
(unauthenticated `initialize` POST returned 401 on both, last probed 2026-12-12); we did not
authenticate or enumerate tools.

> Earlier versions of this page filed Alpaca under *community*. That was wrong. The
> `alpacahq` org is Alpaca's own, and the server is first-party. Kept visible here
> because the correction is the useful part: **check whether the GitHub org belongs to
> the broker** before calling a server third-party.

## How to connect

**Hosted (remote, OAuth, no API keys):** install the `alpaca-trading` plugin in Claude Code
(`claude plugin marketplace add alpacahq/agentic`, then `/plugin`, install, `/reload-plugins`,
`/mcp` to run the OAuth flow) or add the URLs manually (`"type": "http"` in Claude Code).
Since 2026-12-11 the repo calls the two products
**Trading API MCP** and **Broker API MCP**. Live and paper are **two separate endpoints** (`api.alpaca.markets/mcp` and
`paper-api.alpaca.markets/mcp`), each its own server entry.

**Local:**

```bash
uvx alpaca-mcp-server
```

Or as a Claude MCP entry: `"command": "uvx", "args": ["alpaca-mcp-server"]`. A Docker
build (clone the repo, `docker build`) is also documented; Docker defaults to stdio.
Requires Python 3.10+ and `uv`. Current release is v2.4.1 (2026-11-04: certificate trust-store fix, spec syncs, dependency bumps; no tool changes noted in the release notes).

Auth is API keys from the Alpaca dashboard — two env vars, `ALPACA_API_KEY` and
`ALPACA_SECRET_KEY`. No `.env` file or extra init required.

## Trading scope

Equities and ETFs, crypto, and options (single-leg and multi-leg spreads). Order types
per the README's tool list: stocks/ETFs take market, limit, stop, stop-limit,
trailing-stop, bracket, OCO and OTO (`order_class`), and limit orders accept an
`extended_hours` flag; crypto takes market, limit and stop-limit; options take
single- or multi-leg orders, and since v2.4.0 single-leg options also accept `stop` and
`stop_limit` with a `stop_price` and `gtc` time-in-force (multi-leg stays market/limit).
Also account, positions (close, liquidate, exercise options), watchlists, real-time and
historical data, corporate actions, news, and short-sale locate requests (not available
in paper trading). Fixed income is a quotes-only data toolset (by ISIN), not a trading
route. Index data tools were dropped in the August 2026 spec sync, so "indices" no longer
applies.

## Safety / guardrails

**Paper trading is the default for the local server only.** The hosted plugin has no
`ALPACA_PAPER_TRADE` switch: `alpaca-trading` bundles both a live and a paper server, so
paper vs live is whichever endpoint you connect to, and `api.alpaca.markets/mcp` is the live
one. The agentic README describes no confirmation step, toolset filter or spend cap for the
hosted servers. For the local server, `ALPACA_PAPER_TRADE` defaults to `true`; you set it
to `false` to trade live. A free paper account is enough to exercise a workflow
before any of it is real.

For the local server, `ALPACA_TOOLSETS` restricts which tool groups are exposed, and the filtering happens
server-side rather than merely being hidden in the client. Eleven toolsets are
available (`account`, `trading`, `watchlists`, `assets`, `stock-data`, `crypto-data`,
`options-data`, `corporate-actions`, `news`, `fixed-income-data`, `locates`), so if
you only want analysis, you can leave `trading` off entirely and the tool simply isn't
there. (`index-data` from our earlier check is gone; `locates` is new.)

Other things the README and repo document: tool outputs are wrapped in a trust-boundary
envelope that separates server metadata from untrusted API data, as a mitigation for
prompt injection (news text is flagged as the riskiest); Streamable HTTP mode binds to
localhost by default and validates `Host` and `Origin` headers (DNS-rebinding
protection); and there is no MCP OAuth, so binding to `0.0.0.0` gives you no
authentication. The README's own security notice: the server "can place real trades."
We found no per-order confirmation step in the docs, and the `trading` toolset includes
`cancel_all_orders` and `close_all_positions`.

For the local server, that combination (paper by default, server-side toolset filtering) is
among the better safety postures in this list. The hosted live endpoint has neither.

## Caveats

- **First-party pages disagree on hosted client support.** The `agentic` README says hosted access
  supports Cursor, Claude Code and Codex (plus VS Code for Broker). The
  [product page](https://alpaca.markets/mcp-server) says you can use "Cursor, Claude, and ChatGPT,
  with our hosted MCP", and the [Trading API MCP docs](https://docs.alpaca.markets/us/docs/trading-api-mcp)
  list Claude Desktop, Claude Code, VS Code, PyCharm, Gemini CLI and Grok Build (formerly Cursor)
  as "Local or Remote" (both read 2027-01-01).
  We did not try any of them. The same docs page counts 65 tools (its tables
  omit the four `locates` tools that `toolsets.py` registers) and says "Orders execute directly
  against Alpaca's Trading API"; it describes no server-side confirmation.
- **This is v2, a complete rewrite.** "None of the V1 tools exist in V2 — tool names,
  parameters, and schemas have changed." An old v1 tutorial will not match current
  behavior.
- For the local server, live trading needs `ALPACA_PAPER_TRADE=false` and live API keys (repo
  and docs). Verify your own config. An older "switch to live by updating your API keys" line
  we quoted from the product page was not found there on 2026-12-12.
- The `alpaca-mcp-server` package is local-only. Self-hosting it remotely for mobile/ChatGPT
  means running a trading-capable server on a cloud box, your operational problem. Alpaca's
  hosted endpoints are the supported remote route, but currently only for Cursor, Claude Code
  and Codex per the README (read 2027-01-01); see the conflicting product page above.
- The earlier "no hosted endpoint" finding on this page is superseded by `alpacahq/agentic`.
- Distributed via PyPI/uvx and, since the repo moved to publishing from GitHub Releases,
  tagged releases exist (v2.3.2 on 2026-09-15, v2.4.0 on 2026-10-12, v2.4.1 on 2026-11-04). Earlier text here
  said no releases were published; that is out of date. 1,174 stars, last push 2026-11-24
  (2026-12-12).
- The server sends a versioned `APCA-MCP-TRADING/<version>` User-Agent; set
  `ALPACA_MCP_USER_AGENT` to an empty string to opt out.
- Not checked first-hand: live-trading behavior. We read docs and source, we did not place
  orders.

## Other first-party repos (alpacahq)

Read from each README on 2027-01-01; star counts as of 2026-12-12.

| Repo | What it is | Stars | Last push | License |
|---|---|---|---|---|
| [`alpacahq/agentic`](https://github.com/alpacahq/agentic) | Plugin marketplace (Cursor, Claude Code, Codex) bundling the hosted Trading and Broker MCP endpoints; also documents local Trading MCP and the CLI | 11 | 2026-12-11 | MIT |
| [`alpacahq/alpaca-skills`](https://github.com/alpacahq/alpaca-skills) | Open agent skills (`SKILL.md`): 6 Trading API (backtest, three paper-trading, and since 2026-12-22 options trading via CLI and via MCP) and 10 Broker API skills (onboarding/KYC, funding, journals, orders, SSE, reconciliation and others) | 179 | 2026-12-28 | Apache-2.0 |
| [`alpacahq/cli`](https://github.com/alpacahq/cli) | Alpaca Trading CLI built for agents. README flags it as **alpha preview**, with no confirmation prompts; `position close-all` and `order cancel-all` execute immediately. Paper is the default, live is opt-in. Latest v0.0.16 (2026-12-03: adds international stock data, removes forex data commands) | 220 | 2026-12-03 | Apache-2.0 |

None of these are archived. The CLI warning matters: unlike the MCP server's toolset
filtering, the CLI has no guardrails beyond paper-by-default.

## Sources

Re-checked 2027-01-01: the `agentic` and `alpaca-skills` repos, the `alpaca-mcp-server` source
(`toolsets.py`, `overrides.py`), PyPI (2.4.1 still latest), the product page (`/mcp-server` now redirects to
`/agentic`) and the Trading API MCP docs page. The hosted endpoints were last probed 2026-12-12.

Earlier checks on 2026-10-12 (`alpacahq/agentic` README and an unauthenticated probe of `api.alpaca.markets/mcp` on 2026-11-11; release notes re-read for v2.4.1 on 2026-11-11):

- <https://github.com/alpacahq/alpaca-mcp-server> (README, v2.3.2 and v2.4.0 release
  notes, PRs #90, #109, #126, #131 for the trust-boundary envelope, index-tool removal
  and option stop orders)
- <https://alpaca.markets/mcp-server>
- <https://pypi.org/project/alpaca-mcp-server/>
