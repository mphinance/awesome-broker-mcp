---
name: eToro
region: International (not available to US retail)
status: official + community
trading: true
server_type: remote + local  # official hosted remote; community local
trading_via: official
paper_mode: available    # account real or demo, no default; demo vs real scopes
confirm_step: tool-flow  # prepare-trade/prepare-close signed token required for place-*
auth: oauth              # or x-user-key plus x-api-key header pair
asset_classes: []        # not stated in entry
bracket_orders: yes  # stop loss and take profit on open, per the skill file
oco_close: unknown
cancel_replace: unknown
close_position: yes
trailing_stop: yes  # stopLossType "trailing" on prepare-trade, per the skill file
extended_hours: unknown
order_tools: [prepare-trade, place-trade, prepare-close, place-close, execute-write]
has_safety: true
source_url: https://mcp.public-api.etoro.com/skill
last_verified: 2027-01-01
confidence: medium
---

# eToro

## Overview

eToro has an **official, hosted MCP server that can now trade**, plus a separate
agent-portfolio product that is REST. Our July 2026 version of this page said the official
server was docs-only with two tools and could not place a trade. **That is no longer true.**

> ### Correction history
>
> - Earlier still, this entry asserted an eToro-run trading MCP that did not exist, and
>   mistook Agent Portfolios (an OpenAPI 3.0.1 REST product over `public-api.etoro.com`)
>   for MCP. That part stands: Agent Portfolios is REST.
> - In July we then found the official MCP server and described it as docs-only
>   (`get-all-routes` and `get-route-spec`). On 2026-10-12 the server's own skill file
>   (`https://mcp.public-api.etoro.com/skill`, version 1.23.17 on 2027-01-01) documented **seventeen tools**,
>   including real-account order placement. The server's own landing page
>   (`https://mcp.public-api.etoro.com`) lists the same seventeen. We could not
>   authenticate to confirm them with a live `tools/list`.

## The official MCP server (hosted, can trade)

A hosted streamable HTTP server at `https://mcp.public-api.etoro.com`; opened in a browser,
the same address is a page that documents the tools. For Claude Code the skill file gives
`claude mcp add --transport http etoro-public-api https://mcp.public-api.etoro.com`. It refreshes eToro's OpenAPI document every few minutes and exposes:

- **Discovery:** `get-tags`, `get-all-routes`, `get-route-spec`.
- **Generic execution:** `execute-read` (GET routes and a small set of read-semantics POSTs)
  and `execute-write` (POST/PUT/PATCH/DELETE on any route in the catalog).
- **Account reads:** `get-my-profile-and-scopes`, `get-my-portfolio-summary`,
  `get-my-balances`, `get-my-watchlists`, `get-my-positions-and-orders`,
  `get-my-trading-history`, `get-instruments-overview`, `get-trader-profile-summary`
  (public popular-investor stats).
- **Trading pairs:** `prepare-trade` then `place-trade` to open a position, and
  `prepare-close` then `place-close` to close one.

**Auth.** Either an API key pair on the connection headers (`x-user-key`, the user's
personal key, which is secret, plus `x-api-key`, an application identifier) or an OAuth
Bearer token set by the client; the two must not be mixed. Credentials ride on the
connection, not in tool arguments. An unauthenticated `initialize` call to the endpoint
returned `401` with a protected-resource metadata pointer (authorization server
`www.etoro.com`), so expect to authenticate before connecting.

## Agent Portfolios (REST, not MCP)

A dedicated agent portfolio you create through the API and connect to your own agent with
scoped user tokens. $200 minimum per eToro's
[launch post](https://www.etoro.com/news-and-analysis/etoro-updates/agent-portfolios-let-your-ai-agent-trade-for-you/),
which has you install eToro's own
[agent-portfolio skill](https://www.etoro.com/wp-content/uploads/agent-portfolios/SKILL.md).
That skill describes `investmentAmountInUsd` as real money deducted from **your**
account balance to copy-trade the agent portfolio, with positions mirrored proportionally
to the portfolio's own $10,000 virtual balance. It also tells the agent not to mention the
virtual balance to you, so ask in percentages and check the real amounts in eToro. So it is a copy-trading construct, not a
standalone funded account. It is not an MCP integration. Its routes live in the same
OpenAPI document the MCP server reads, so the generic `execute-*` tools may reach them;
we did not verify that.

## The community server (local, trades)

[`gabrielcerutti/etoro-mcp-server`](https://github.com/gabrielcerutti/etoro-mcp-server)
— 35 tools against your own account, positions and orders. Local, via `npx`. Third-party
and not endorsed by eToro. `ETORO_TRADING_MODE` defaults to `demo`; set `real` for live.
Its own docs call real-money AI trading "risky". Latest release v1.1.4, last push
2026-04-29, so it has been quiet for months. With an official trading MCP now available,
there is less reason to run this one.

## Trading scope

- **Official MCP server:** open and close positions on a real or demo account (market,
  `mit`, and `limitIOC` order types, leverage, fixed or trailing stop loss, take profit per the skill file),
  plus read tools. `execute-write` reaches other write routes in the catalog; the skill
  file lists transfers and withdrawals as money-moving routes it must gate, so assume they
  are reachable if your credentials carry the scope.
- **Agent Portfolios:** real trading, via REST.
- **Community server:** positions and orders on your own account.

## Safety / guardrails

- **Server-enforced for opens and closes.** `prepare-trade` and `prepare-close` validate
  against live data (eligibility, quote, costs, balance) and return a signed token valid
  for about two minutes, bound to your connection credentials; `place-trade` and
  `place-close` accept only that token. Opens and closes cannot be placed without the
  prepare step, and tokens are not interchangeable between open and close. This is a
  two-call flow, not a human approval: the skill instructs the agent to show you the
  confirmation block and get an explicit yes, but that part is a prompt rule.
- **`account` has no default** on the prepare tools (`real` or `demo`), and the skill tells
  the agent to ask and recommend demo for first tries. Scopes separate demo from real
  (`etoro-public:demo:write` vs `etoro-public:real:write` / `trade.real:write`), so a
  demo-only key cannot place real orders. Balance reads need a separate
  `money.balance:read` grant.
- **`execute-write` confirmation is skill-level.** The skill file calls for showing the
  exact request and getting a yes before any money-moving write. We found no statement that
  the server itself blocks `execute-write` without one, so treat that path as ungated and
  restrict scopes or the client's tool permissions instead.
- Agent Portfolios ring-fences risk by construction: the agent trades a dedicated portfolio
  with its own token scopes.
- The community server defaults to demo mode.

## Caveats

- **Don't reuse our old summary.** "eToro's official MCP server is docs-only" is out of
  date. Equally, "the official server trades" comes with the gating notes above.
- **`builders.etoro.com` is not answering.** eToro's builders site (MCP page, OpenAPI
  document, Agent Portfolios page) timed out or returned Cloudflare 522 on 2027-01-01. We
  found no statement that it was retired. The MCP server did not move. API docs, including an OpenAPI file, Agent Portfolios endpoints and Claude Code and Cursor guides, are now indexed at <https://api-portal.etoro.com/llms.txt>; we read that index, not every page under it. When last readable (2026-11-11), the builders MCP page still said "two tools"; do not
  rely on a copy of it.
- We could not authenticate, so the 17-tool list, the scope behavior and the token gate
  come from the skill file, not a live `tools/list` or order. The skill file also embeds
  an application `x-api-key` that eToro labels an identifier, not a secret; we do not
  reproduce it here.
- `execute-write` coverage of Agent Portfolio and transfer routes is inferred from the
  skill text and OpenAPI document, not tested.
- Not available to US retail.

- Other first-party repo: [`etoro/etoro-mcp-plugin`](https://github.com/etoro/etoro-mcp-plugin),
  a Cursor marketplace plugin (`.mcp.json` only, no code) pointing at the same
  `https://mcp.public-api.etoro.com` endpoint; README read 2026-11-11. 1 star, last push
  2026-10-01, no license listed, not archived. The README distinguishes it from the
  separate "eToro API integration for Cursor" docs plugin. No new tools; just a client
  wrapper.

## Other community repos (not eToro's)

Stars as of 2026-11-11; repos cloned 2027-01-01, no pushes since to the first two. Third-party
code that touches eToro keys; the first-party hosted server above is the safer default.

| Repo | What it is | Stars | Last push | License |
|---|---|---|---|---|
| [`orkblutt/etoro-mcp`](https://github.com/orkblutt/etoro-mcp) | Wraps the public API, 34 tools registered, README shows placing limit orders | 10 | 2026-02-13 | none listed |
| [`florinel-chis/etoro-mcp`](https://github.com/florinel-chis/etoro-mcp) | Toolset-selectable server: 62 read tools; 5 trading tools behind `ETORO_MCP_ENABLE_TRADING` and 38 other write tools behind `ETORO_MCP_ENABLE_WRITES`; demo environment by default | 1 | 2026-07-17 | MIT |
| [`n-kostadinov/etoro-trading-mcp`](https://github.com/n-kostadinov/etoro-trading-mcp) | npm `etoro-trading-mcp` 1.9.0. README: 151 tools, one per REST operation, in 24 toolsets that are all off by default; real-money writes also need `ETORO_ALLOW_REAL_MONEY=true`. Source not read | not checked | 2027-01-01 | MIT |

## Sources

Read on 2027-01-01:

- <https://mcp.public-api.etoro.com/skill> (v1.23.17: seventeen tools, auth, scopes, prepare then place with a token of about two minutes)
- <https://mcp.public-api.etoro.com> (landing page with the same tool list; an unauthenticated
  `initialize` returned 401 plus OAuth metadata at `/.well-known/oauth-protected-resource`)
- <https://www.etoro.com/news-and-analysis/etoro-updates/agent-portfolios-let-your-ai-agent-trade-for-you/> (2026-03-26, "as little as $200")
- <https://www.etoro.com/wp-content/uploads/agent-portfolios/SKILL.md>
- <https://github.com/etoro/etoro-mcp-plugin> (no change since 2026-10-01)
- <https://github.com/gabrielcerutti/etoro-mcp-server> (35 tools registered), plus the repos in the table above

Not readable on 2027-01-01, last read 2026-11-11: `builders.etoro.com` (MCP page, OpenAPI
document v1.400.0 with 148 paths, Agent Portfolios page).
