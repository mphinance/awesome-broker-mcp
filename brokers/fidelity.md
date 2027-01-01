---
name: Fidelity
region: US
status: community
trading: true
server_type: local
trading_via: community     # tylerflar/claude-fidelity-mcp (original deleted, copy survives), Playwright
paper_mode: unknown       # dry_run preview is a per-call flag, not a paper account
confirm_step: tool-flow   # dry_run defaults true on order tools; model can pass false
auth: password            # drives your Fidelity web login and 2FA
asset_classes: [stocks, etfs]   # per the order tool description
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: no  # market and limit only
extended_hours: partial  # follows the web ticket; forces a limit order
order_tools: [fidelity_place_order, fidelity_batch_orders]
has_safety: true
source_url: https://github.com/naelmohammad/claude-fidelity-mcp
last_verified: 2027-01-01
confidence: medium
---

# Fidelity

## Overview

There is **no official** Fidelity MCP server, and no public retail API to build one on.
Truthifi confirms as of June 12, 2026 that "Fidelity hasn't published an official MCP,
and it has no public retail API."

But a direct **community** server does exist, and it places orders —
[`tylerflar/claude-fidelity-mcp`](https://github.com/tylerflar/claude-fidelity-mcp). It
gets around the missing API by **driving Fidelity's website with Playwright/Firefox**.

> An earlier version of this page said "no direct MCP server, official or community,
> found for Fidelity" and filed it as `aggregator-only`. That was wrong.

## How to connect

Not given here deliberately — read the Caveats first. This server logs into your
Fidelity account by automating a browser, which is a materially different risk posture
from an API-backed server.

## Trading scope

13 tools registered via `server.tool(...)` in `src/index.ts` (full list in Caveats), including
`fidelity_login`, `fidelity_submit_2fa`, `fidelity_get_accounts`,
`fidelity_get_positions`, `fidelity_get_quote`, and — the part that matters —
`fidelity_place_order` and `fidelity_batch_orders`. Orders are for stocks and ETFs, market or limit
only; penny stocks and extended-hours orders are switched to limit automatically.

**Read-only alternative:** [SnapTrade](../aggregators/snaptrade.md) or
[Truthifi](../aggregators/truthifi.md). SnapTrade's own Fidelity page states: "No,
SnapTrade's integration with Fidelity does not offer the ability to place trades."
Truthifi is "read-only by architecture." (SnapTrade's page moved; on 2026-12-12
<https://snaptrade.com/brokerage-integrations/fidelity-api> reads "SnapTrade lists Fidelity as
Read only: account data is available, but placing trades through SnapTrade isn't." The quote
above is from the old URL, which now returns 404.) If you only need visibility, take one of these
instead — they don't need your password.

## Safety / guardrails

`dry_run` defaults to `true` on both order tools —
`dry_run: z.boolean().optional().default(true)`, documented as "If true (default),
preview the order without placing it. Set to false to actually execute."

**But understand what kind of default that is.** It's a *per-call argument the model
supplies*, not an install-level guard like Alpaca's `ALPACA_PAPER_TRADE` env var. One
`dry_run: false` in a single tool call places a live order. There is no configuration
you can set once that prevents it.

## Caveats

- **Original repo gone as of 2026-10-09.** `github.com/tylerflar/claude-fidelity-mcp` returns
  404 and the Wayback Machine has no snapshot. A **copy of the full history** survives at
  `github.com/naelmohammad/claude-fidelity-mcp` (not a GitHub fork; 12 commits, all authored
  by TylerFlar, 2026-03-31 to 2026-04-13, head `d45a68e`; MIT licence). The tool list was
  re-read from a clone of it on 2027-01-01. The package inside is
  named `@tasque/fidelity-mcp` and a commit message mentions a monorepo move, so it was
  probably folded into another project of the author's; that is a guess, not confirmed.
  Treat the server as unmaintained and unavailable from its original home.
- **`fidelity_transfer` moves cash between two Fidelity accounts and has no `dry_run`
  and no confirmation step.** It validates the balance and submits. The `dry_run` default
  above covers only `fidelity_place_order` and `fidelity_batch_orders`. The full tool list
  (13): `fidelity_login`, `fidelity_submit_2fa`, `fidelity_get_accounts`,
  `fidelity_get_positions`, `fidelity_get_quote`, `fidelity_place_order`,
  `fidelity_batch_orders`, `fidelity_transfer`, `fidelity_status`, `fidelity_logout`,
  `fidelity_save_session`, `fidelity_screenshot`, `fidelity_page_content`. Its README warns
  that automating the web interface "may violate their Terms of Service."
  `FIDELITY_TOTP_SECRET` can be set so the agent completes 2FA by itself.
- **It drives a real browser session as you.** You are handing your Fidelity
  credentials and 2FA to a third-party script that logs in on your behalf. This is not
  an API integration with scoped tokens; it is automation of your logged-in account.
- **Browser automation against a broker may violate Fidelity's terms**, and it breaks
  whenever they change their front-end. Treat it as fragile by construction.
- Small and young: MIT, TypeScript, created 2026-04-01, last push 2026-04-13, 4 stars,
  12 commits at the time of the copy (pre-deletion figures). Not battle-tested.
- **Other community servers appeared (found 2026-10-12, not audited):**
  `jaketuring999/fidelity-mcp` (created 2026-10-07, 1 star, last push 2026-12-04) is explicitly read-only: seven
  tools for accounts, balances, positions, tax lots, performance, balance history and monthly funding via your signed-in Chrome
  session (the Chrome-extension transport was removed 2026-10-14 in favor of Chrome debugging); its README says it cannot place orders or make transfers. `koreyboone/fidelity-mcp`
  (0 stars, created 2026-04-21) drives the Fidelity Trader+ desktop app over WebView2 CDP
  and has chart order tools (`fidelity_chart_place_order`, `fidelity_trade_from_chart`); its
  README says `fidelity_trade_from_chart` only opens the native order panel for manual
  confirmation, but `fidelity_chart_place_order` passes the
  model's order object straight to the chart's `placeOrder()` with no confirmation in the tool (source read
  2027-01-01; whether the app then asks is untested). Neither is official.
- The dry-run default is genuinely thoughtful design. It is still one boolean away from
  a live order.

## Other community repos

README read 2026-11-11, no clone. Fidelity has no public API, so these automate the website.

| Repo | What it is | Stars | Last push | License |
|---|---|---|---|---|
| [`jiaweitang22/claude-fidelity-mcp`](https://github.com/jiaweitang22/claude-fidelity-mcp) | Playwright (Firefox) browser automation; you log in yourself, session saved locally; lists `fidelity_place_order`, `fidelity_stage_order` and batch tools, with orders and transfers defaulting to `dry_run: true`. README warns it may violate Fidelity's ToS | 1 | 2026-10-23 | MIT |

## Sources

Checked directly on 2026-07-16 (repo cloned, `src/index.ts` read); re-checked 2027-01-01 (original repo still gone; naelmohammad copy, jaketuring999 and koreyboone source re-read; none of the repos below has a newer commit). SnapTrade's page was last read 2026-12-12:

- <https://github.com/naelmohammad/claude-fidelity-mcp> (copy of the deleted `tylerflar/claude-fidelity-mcp`)
- <https://snaptrade.com/brokerage-integrations/fidelity-api> (2026-12-12; replaces `/brokerages/fidelity`, now 404)
- <https://github.com/jaketuring999/fidelity-mcp>
- <https://github.com/koreyboone/fidelity-mcp>
