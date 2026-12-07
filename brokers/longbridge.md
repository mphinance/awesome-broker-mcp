---
name: Longbridge
region: Asia (Hong Kong/Singapore) — US & HK markets
status: official
trading: true
server_type: remote  # hosted
source_url: https://open.longbridge.com/docs/mcp
last_verified: 2026-12-07
confidence: high
---

# Longbridge

## Overview

Longbridge runs an official hosted MCP server at https://mcp.longbridge.com
(mcp.longbridge.cn for mainland China), with the source published at
github.com/longbridge/longbridge-mcp — a Rust implementation self-described as the
'Official MCP server for the Longbridge brokerage'. It is the most complete broker MCP
in this cluster: 203 tools across 25 categories per the repo README (v0.19.0, released
2026-12-05; the docs page says "190+"), including a Trade category with 16 tools covering
order submission, cancellation, replacement and multi-leg option orders. Auth is OAuth 2.1 via browser, no
manual key handling. It is also listed as an official connector in the Claude and ChatGPT
directories, but those two directory listings are read-only (see below).

## How to connect

```bash
claude mcp add --transport http longbridge https://mcp.longbridge.com — then authenticate via /mcp (OAuth 2.1, no API keys to paste). Mainland China endpoint: https://mcp.longbridge.cn
```

US accounts must use the global endpoint; per Longbridge's docs `.cn` has no route to the
US data center and serves AP (SG/HK) accounts only. For clients that cannot complete a
browser OAuth flow, the docs describe an Agent Auth Code: generate a one-time code at
open.longbridge.com/connect, connect to `https://mcp.longbridge.com/agent`, and redeem
it via the `authenticate` tool. Per the docs' trading guide (re-read 2026-12-07), **both the ChatGPT app and the Claude
directory connector exclude trading tools**; use them for research and account queries,
and connect Claude Code, Codex, Cursor, Zed or another client directly to
`https://mcp.longbridge.com` to place orders. (Our October note said only ChatGPT lacked
orders.)

## Trading scope

US and HK equities plus derivatives (options/warrants) — order submission,
cancellation and replacement, multi-leg option combination orders (CoveredCall,
vertical spreads, Collar, Straddle, Strangle, calendar spreads), positions, balance,
executions, margin. Docs now list limit and market orders, MIT/LIT, trailing stops (amount or percent),
attached take-profit/stop-loss (bracket), extended-hours and US overnight sessions, and HK
enhanced-limit, at-auction and odd-lot orders. Since v0.13.0 there is also a mutual fund
channel (28 tools: catalog, positions, and fund order submit/cancel). v0.18.0 added
read-style account tools (`bank_cards`, `edda_*`, `stock_transfers_in/out`, deposit and
withdrawal records, rewards and coupons); we saw no withdrawal-initiating tool in
`atm.rs`, but did not audit every tool. Also DCA plans, grid trading, IPO
subscriptions, price alerts, screeners and portfolio analytics.

## Safety / guardrails

- **Dry run by default on every money-moving write (v0.18.0, 2026-11-27).** Per the
  release notes and the docs' "How order confirmation works": orders, multi-leg orders,
  grid strategies, fund orders, DCA plans and price alerts preview first. Clients on MCP
  `2026-07-28` that support form elicitation show the user a confirmation form (and
  `execute` is ignored); all other clients get a dry run with a three-digit
  `confirmation_code` that must be passed back as `execute`, single-use, bound to that
  exact order, expiring in 10 to 20 minutes (docs say 10). The source has always said the
  code is **not a secret**: it is derived from the request, so a caller could compute
  it, and it only catches acting on an order nobody previewed or on a different order
  than the one previewed. For clients without elicitation, a human approval step still has
  to live in your client. We read `trade.rs` (`submit_multileg_order` now has an `execute`
  parameter; October's note that it had none is superseded) but did not call any tool.
- `tasks/cancel` is refused; withdrawing an order goes through `cancel_order`, which asks
  the user to confirm.
- **Paper trading.** Sending the header `x-papertrading: true` runs a request against the
  paper environment, and `LONGBRIDGE_PAPERTRADING=true` does it deployment-wide
  (self-hosted). Upstream rejects a paper request made with a real-money token, so the
  header can only narrow what a token may do. A paper trading account is listed as a
  prerequisite alternative in the docs.
- OAuth scopes limit tools; Longbridge advises approving only the scopes you need and
  telling the AI to ask for confirmation before any order.

## Caveats

- Genuinely capable of live order placement — this is a real execution route, not a
  data-only connector. Gate accordingly.
- Tool counts vary across sources (docs page: '190+ tools across six capability areas';
  repo README at v0.19.0: '203 tools' across 25 categories, which includes the 28 fund
  tools). The count has grown fast (148 in July, 164 in October). Treat the exact number as
  approximate. v0.19.0 also added a login-free `/public` endpoint serving 87 read-only
  market data, fundamentals, news and research tools for gateways; it has no account or
  order tools.
- **US accounts.** The docs' authorization page says "Longbridge US accounts currently have
  market data tools only", while v0.15.0 (Nov 2026) added US-account balance, positions,
  order and execution reads. Whether a US account can place orders over MCP is not
  confirmed. The README scopes the server to US and HK markets; account-side access depends
  on your entity.
- Docs do not explicitly enumerate market coverage; availability depends on 'your
  region, account level, and granted OAuth scopes'. The repo scopes it to US and HK
  markets.
- A separate community server (baranwang/longbridge) appears in search results but was
  NOT verified — prefer the official one.
- Requires a funded Longbridge account (or a paper trading account); region-gated (HK/SG
  entity vs mainland endpoint). We did not authenticate, so tool availability, scopes and
  the dry-run behavior were read from source and docs, not exercised on a live account.
- v0.13.0 moved quote data from WebSocket to HTTP REST (breaking, mostly relevant to
  self-hosters). Since then: v0.15.0 US-account support for account reads, v0.18.0 the
  confirmation gate on all writes, order tracking as MCP tasks and Agent Skills served over
  MCP, v0.19.0 the `/public` endpoint. Releases are landing roughly weekly.
- Paper trading still works as before (`x-papertrading: true` header or
  `LONGBRIDGE_PAPERTRADING=true`, README line 248); since v0.18.0 money-moving tools are
  refused for a real-money token while paper mode is on.

## Sources

Checked directly on 2026-10-12, re-opened 2026-12-07:

- <https://open.longbridge.com/docs/mcp> (and the `.md` source; the page was split into
  sub-pages: `/docs/mcp/trading`, `/authorization`, `/best-practices`, all read)
- <https://github.com/longbridge/longbridge-mcp> (README, releases v0.13.0 to v0.19.0,
  `src/tools/trade.rs`, `LAUNCHGUIDE.md`)
- <https://mcp.longbridge.com/.well-known/oauth-protected-resource> (returns 200)
