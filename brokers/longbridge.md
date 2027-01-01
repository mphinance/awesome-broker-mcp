---
name: Longbridge
region: Asia (Hong Kong/Singapore) — US & HK markets
status: official
trading: true
server_type: remote  # hosted at mcp.longbridge.com
trading_via: official
paper_mode: available      # x-papertrading header or LONGBRIDGE_PAPERTRADING; live by default
confirm_step: tool-flow    # elicitation form or dry-run 3-digit confirmation_code
auth: oauth                # OAuth 2.1; Agent Auth Code fallback
asset_classes: [stocks, etfs, options, funds]   # US/HK equities and ETFs, options/warrants, mutual funds
bracket_orders: yes  # take-profit, stop-loss or both attached to an order
oco_close: unknown
cancel_replace: yes  # order submission, cancellation and replacement
close_position: unknown
trailing_stop: yes  # by amount or percent
extended_hours: yes  # pre-market, after-hours and overnight (US)
order_tools: [submit_order, submit_multileg_order, replace_order, cancel_order, fund_submit_order, fund_cancel_order, dca_create, grid_submit]
has_safety: true
source_url: https://open.longbridge.com/docs/mcp
last_verified: 2027-01-01
confidence: high
---

# Longbridge

## Overview

Longbridge runs an official hosted MCP server at https://mcp.longbridge.com
(mcp.longbridge.cn for mainland China), with the source published at
github.com/longbridge/longbridge-mcp — a Rust implementation self-described as the
'Official MCP server for the Longbridge brokerage'. It is the most complete broker MCP
in this cluster: 205 tools at v0.23.2 (2026-12-29), per the repo README and a count of the
registrations in source, including a Trade category with 16 tools covering order submission,
cancellation, replacement and multi-leg option orders. Auth is OAuth 2.1 via browser, no
manual key handling. It is also listed in the Claude and ChatGPT directories, but
those two connectors are read-only (see How to connect).

Official companions from the same `longbridge` GitHub org (re-read 2027-01-01, stars as of 2026-12-12):

- [`longbridge/skills`](https://github.com/longbridge/skills): 13 Agent Skills (foundation,
  market data, technical, derivatives, fundamentals, research, portfolio and account, quant,
  watchlist, content, intel, earnings, value investing) for HK, US, A-share and SG markets.
  MIT, 79 stars, last push 2026-12-23. The repo's `.mcp.json` points at the hosted
  server; the skills also use the Longbridge CLI. Upgrading from v1.x (127 skills) needs the
  repo's reinstall script, since `npx skills update` leaves the old ones behind.
- [`longbridge/longbridge-terminal`](https://github.com/longbridge/longbridge-terminal): the
  `longbridge` CLI plus TUI, "AI-native", covering quotes, portfolio and orders, with
  `--format json` and an agent skill doc (`longbridge agent --skill`). Apache-2.0, 1,076
  stars, latest release v0.35.1 (2026-12-23). Order buy/sell/cancel/replace and grid writes are dry runs
  that print a three-digit confirmation code for `--execute`; the README tells agents to show
  the preview and only run the printed command after the user confirms.
- [`longbridge/extras-skills`](https://github.com/longbridge/extras-skills): one prompt-only,
  non-trading skill (`longbridge-lbti`), MIT, 1 star. No broker access, listed for completeness.

## How to connect

```bash
claude mcp add --transport http longbridge https://mcp.longbridge.com — then authenticate via /mcp (OAuth 2.1, no API keys to paste). Mainland China endpoint: https://mcp.longbridge.cn
```

US accounts must use the global endpoint; per Longbridge's docs `.cn` has no route to the
US data center and serves AP (SG/HK) accounts only. For clients that cannot complete a
browser OAuth flow, the docs describe an Agent Auth Code: generate a one-time code at
open.longbridge.com/connect, connect to `https://mcp.longbridge.com/agent`, and redeem
it via the `authenticate` tool. **The Claude directory connector and the ChatGPT app are
read-only** (Longbridge's trading guide, read 2027-01-01), so trading needs a client
connected directly to `https://mcp.longbridge.com`, such as Claude Code, Codex or Cursor.

## Trading scope

US and HK equities and ETFs plus derivatives (options/warrants) — order submission,
cancellation and replacement, attached take-profit and stop-loss, trailing stops, US
extended-hours and overnight sessions, orders delayed to a set time (`delayed_until`, up to
90 days ahead), multi-leg option combination orders (CoveredCall,
vertical spreads, Collar, Straddle, Strangle, calendar spreads), positions, balance,
executions, margin. There is also a mutual fund channel (28 tools:
catalog, positions, and fund order submit/cancel). Also DCA plans, grid trading, IPO
subscriptions, price alerts, screeners and portfolio analytics.

## Safety / guardrails

- **Confirmation on every money-moving write (since v0.18.0; source re-read 2027-01-01 at v0.23.2).** Covered: orders, multi-leg orders, grid strategies, fund orders, DCA plans and price alerts. Clients on MCP `2026-07-28` that support form elicitation show the user a confirmation form, and `execute` is ignored. All other clients get a dry run with a three-digit `confirmation_code`, which expires 10 to 20 minutes after the preview. Self-hosted builds older than v0.18.0 run DCA, price-alert and multi-leg writes on the first call. `tasks/cancel` is refused; withdraw an order with `cancel_order`, which asks the user to confirm.
- **The code fallback is still a mistake guard, not human approval.** Per the source, the code is derived from the request and the time window, so a caller could compute it, and the server keeps no record of use (the docs page calls it single-use). It only catches acting on an order nobody previewed or on a different order than the one previewed. Whether an elicitation-capable client in practice gives a human gate was not tested. A human approval step should still live in your client.
- **Paper trading.** Sending the header `x-papertrading: true` runs a request against the
  paper environment, and `LONGBRIDGE_PAPERTRADING=true` does it deployment-wide
  (self-hosted). Upstream rejects a paper request made with a real-money token, so the
  header can only narrow what a token may do. A paper trading account is listed as a
  prerequisite alternative in the docs. Paper accounts exist for HK and SG accounts only:
  Longbridge US accounts have no paper environment and are live "whether or not paper
  trading is requested" (trading guide, read 2027-01-01).
- OAuth scopes limit tools; Longbridge advises approving only the scopes you need and
  telling the AI to ask for confirmation before any order.

## Caveats

- Genuinely capable of live order placement — this is a real execution route, not a
  data-only connector. Gate accordingly.
- Tool counts vary across sources (the docs page says '190+ tools across six capability
  areas', the repo 205) and move with most releases. Treat the exact number as approximate.
- Docs do not explicitly enumerate market coverage; availability depends on 'your
  region, account level, and granted OAuth scopes'. The repo scopes it to US and HK
  markets.
- The org also hosts `openapi` (SDK, 470 stars) and `financial-services` and
  `financial-services-plugins` (copies of Anthropic's finance plugins, not Longbridge
  product); not listed.
- A separate community server (baranwang/longbridge) appears in search results but was
  NOT verified — prefer the official one.
- Requires a funded Longbridge account (or a paper trading account); region-gated (HK/SG
  entity vs mainland endpoint). We did not authenticate, so tool availability, scopes and
  the dry-run behavior were read from source and docs, not exercised on a live account.
- Real-time Singapore quotes are not available over MCP, and `signals`/`signal_detail` are
  hidden from Hong Kong accounts, paper ones included.
- A login-free `/public` endpoint (87 read-only tools at v0.19.0) exists for market data only.

## Sources

Checked directly on 2027-01-01:

- <https://open.longbridge.com/docs/mcp>, <https://open.longbridge.com/docs/mcp/trading>
- <https://github.com/longbridge/longbridge-mcp> (README, release notes to v0.23.2,
  `LAUNCHGUIDE.md`, `src/tools/mod.rs`, `src/tools/trade.rs`, `src/tools/support/dry_run.rs`,
  `src/tools/support/confirm.rs`)
- <https://github.com/longbridge/skills>, <https://github.com/longbridge/longbridge-terminal>,
  <https://github.com/longbridge/extras-skills>

Earlier: OAuth metadata at <https://mcp.longbridge.com/.well-known/oauth-protected-resource>
(200 on 2026-12-12).
