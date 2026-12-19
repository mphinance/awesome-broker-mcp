---
name: Longbridge
region: Asia (Hong Kong/Singapore) — US & HK markets
status: official
trading: true
server_type: remote  # hosted at mcp.longbridge.com
trading_via: official
paper_mode: available      # x-papertrading header or LONGBRIDGE_PAPERTRADING; live by default
confirm_step: tool-flow    # elicitation form or dry-run 3-digit confirmation_code (v0.18.0)
auth: oauth                # OAuth 2.1; Agent Auth Code fallback
asset_classes: [stocks, options, funds]   # US/HK equities, options/warrants, mutual funds
bracket_orders: unknown
oco_close: unknown
cancel_replace: yes  # order submission, cancellation and replacement
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [cancel_order]
has_safety: true
source_url: https://open.longbridge.com/docs/mcp
last_verified: 2026-12-12
confidence: high
---

# Longbridge

## Overview

Longbridge runs an official hosted MCP server at https://mcp.longbridge.com
(mcp.longbridge.cn for mainland China), with the source published at
github.com/longbridge/longbridge-mcp — a Rust implementation self-described as the
'Official MCP server for the Longbridge brokerage'. It is the most complete broker MCP
in this cluster: 203 tools per the repo README and the v0.19.0 release notes (read 2026-12-07; the 164 figure was a 20-category sum at v0.13.2 on 2026-10-12; latest release is v0.19.1, 2026-12-11, fixes only), including a Trade category with 16 tools covering order submission,
cancellation, replacement and multi-leg option orders. Auth is OAuth 2.1 via browser, no
manual key handling. It is also listed in the Claude and ChatGPT directories, but
those two connectors are read-only (see How to connect).

Official companions from the same `longbridge` GitHub org (found 2026-11-11, READMEs read):

- [`longbridge/skills`](https://github.com/longbridge/skills): 13 Agent Skills (foundation,
  market data, technical, derivatives, fundamentals, research, portfolio and account, quant,
  watchlist, content, intel, earnings, value investing) for HK, US, A-share and SG markets.
  MIT, 79 stars, last push 2026-12-10, not archived. The repo's `.mcp.json` points at the hosted
  server; the skills also use the Longbridge CLI. Upgrading from v1.x (127 skills) needs the
  repo's reinstall script, since `npx skills update` leaves the old ones behind.
- [`longbridge/longbridge-terminal`](https://github.com/longbridge/longbridge-terminal): the
  `longbridge` CLI plus TUI, "AI-native", covering quotes, portfolio and orders, with
  `--format json` and an agent skill doc (`longbridge agent --skill`). Apache-2.0, 1,076
  stars, latest release v0.34.0 (2026-12-05; v0.32.0 to v0.34.0 add risk-assessment and
  Hong Kong account commands, and refuse signals for HK accounts). Order buy/sell/cancel/replace and grid writes are dry runs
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
read-only** (Longbridge's trading guide, read 2026-12-12), so trading needs a client
connected directly to `https://mcp.longbridge.com`, such as Claude Code, Codex or Cursor.

## Trading scope

US and HK equities plus derivatives (options/warrants) — order submission,
cancellation and replacement, multi-leg option combination orders (CoveredCall,
vertical spreads, Collar, Straddle, Strangle, calendar spreads), positions, balance,
executions, margin. Since v0.13.0 there is also a mutual fund channel (28 tools:
catalog, positions, and fund order submit/cancel). Also DCA plans, grid trading, IPO
subscriptions, price alerts, screeners and portfolio analytics.

## Safety / guardrails

- **Confirmation on every money-moving write (v0.18.0, 2026-11-27, release notes read 2026-12-07).** Covered: orders, multi-leg orders, grid strategies, fund orders, DCA plans and price alerts. Clients on MCP `2026-07-28` that support form elicitation show the user a confirmation form, and `execute` is ignored. All other clients get a dry run with a three-digit `confirmation_code`, which expires 10 to 20 minutes after the preview. DCA, price-alert and multi-leg writes used to execute on the first call. `tasks/cancel` is refused; withdraw an order with `cancel_order`, which asks the user to confirm.
- **The code fallback is still a mistake guard, not human approval.** Per the repo source and LAUNCHGUIDE read 2026-10-12 (before v0.18.0; not re-read), the code is derived from the request, so a caller could compute it, and it only catches acting on an order nobody previewed or on a different order than the one previewed. Whether an elicitation-capable client in practice gives a human gate was not tested. A human approval step should still live in your client.
- **Paper trading.** Sending the header `x-papertrading: true` runs a request against the
  paper environment, and `LONGBRIDGE_PAPERTRADING=true` does it deployment-wide
  (self-hosted). Upstream rejects a paper request made with a real-money token, so the
  header can only narrow what a token may do. A paper trading account is listed as a
  prerequisite alternative in the docs. Paper accounts exist for HK and SG accounts only:
  Longbridge US accounts have no paper environment and are live "whether or not paper
  trading is requested" (trading guide, read 2026-12-12).
- OAuth scopes limit tools; Longbridge advises approving only the scopes you need and
  telling the AI to ask for confirmation before any order.

## Caveats

- Genuinely capable of live order placement — this is a real execution route, not a
  data-only connector. Gate accordingly.
- Tool counts vary across sources (the docs page said '190+ tools across six
  capability areas' on 2026-10-12; the repo README now says 203, matching the v0.19.0 release notes, up from 164 at v0.13.2 and 148 in July). Treat the exact number
  as approximate.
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
- Releases since v0.13.2 (GitHub, read 2026-11-11): v0.14.0 widened the dry-run
  confirmation code to cover every order field that changes what is traded (previously a
  code from a limit preview also placed other order types) and made unconfirmed writes
  non-retryable. The PR notes that `dca_create`, `dca_update` and `submit_multileg_order`
  still execute on the first call. v0.15.0 added Longbridge US account support for balance,
  positions, orders and executions, plus an `fx_rate` tool. v0.16.0 added `get_me`. v0.16.1
  to v0.16.4 are fixes (news source fields, path-id validation, auth, locales, a `signals`
  filter rename). We did not re-count tools in the README after v0.13.2.
- Releases since v0.16.4 (GitHub, read 2026-12-07): v0.17.0 added a `risk_assessment` tool; v0.18.0 (see Safety) also moved to rmcp 3.11, added order tracking as MCP tasks, new account tools and bundled Agent Skills; v0.19.0 (2026-12-05) added a login-free `/public` endpoint (87 read-only tools), hides `signals`/`signal_detail` from Hong Kong accounts, removed `industry_valuation_dist` and put the count at 203. The earlier note that multi-leg, DCA and alerts execute on the first call is superseded by v0.18.0.
- v0.13.0 moved quote data from WebSocket to HTTP REST (breaking, mostly relevant to
  self-hosters). v0.13.2 only fixes `limit`/`size` handling in news and topic search and
  rank lists.

## Sources

Checked directly on 2026-12-12: <https://open.longbridge.com/docs/mcp>,
<https://open.longbridge.com/docs/mcp/trading>, the longbridge-mcp README and v0.18.0 to
v0.19.1 release notes, longbridge-terminal v0.32.0 to v0.34.0 release notes, the OAuth
metadata endpoint (200). Earlier checks (2026-10-12, 2026-11-11, 2026-12-07):

- <https://open.longbridge.com/docs/mcp> (and the `.md` source)
- <https://github.com/longbridge/longbridge-mcp> (2026-11-11: releases v0.14.0 to v0.16.4, PR #171, `src/tools/trade.rs`)
- <https://github.com/longbridge/longbridge-mcp> (README, v0.13.0 to v0.13.2 releases,
  `src/tools/trade.rs`, `src/tools/support/dry_run.rs`, `LAUNCHGUIDE.md`)
- <https://mcp.longbridge.com/.well-known/oauth-protected-resource> (returns 200)
- <https://github.com/longbridge/skills>, <https://github.com/longbridge/longbridge-terminal>,
  <https://github.com/longbridge/extras-skills> (READMEs and licenses, 2026-11-11)
