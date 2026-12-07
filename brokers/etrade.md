---
name: E*TRADE
region: US
status: community
trading: true
server_type: local
source_url: https://github.com/davdunc/mcp_etrade
last_verified: 2026-12-07
confidence: high
---

# E*TRADE

## Overview

`davdunc/mcp_etrade` — a community server. **It cannot place orders**, despite
widespread claims to the contrary.

> **Update 2026-12-07: that is true of this repo only, not of E\*TRADE MCP in general.**
> Several newer community servers do expose order tools; see "Other community servers"
> below. E\*TRADE still has no official MCP server that we found (GitHub search and the
> upstream diff; Morgan Stanley's own site was not searched in depth). The frontmatter
> says `trading: true` because at least one listed community server registers order tools
> (`sblattj/etrade-mcp`, checked in source); the `davdunc` server itself still cannot trade.

> ### This entry was wrong, and the correction is instructive
>
> We previously listed `trading: true` with "order placement with integrated risk
> validation." That describes the **Python client library**, not the **MCP tool
> surface**, and those are not the same thing.
>
> `list_tools()` in `mcp_etrade/server.py` registers **24 tools** — 5 OAuth, 4 account,
> 3 alerts, 4 market data, 4 watchlist, 4 risk. **None of them place, preview, or cancel
> an order.** `place_order`, `preview_order` and `cancel_order` exist only as methods on
> `ETradeClient` in `etrade_client.py`, exercised by `tests/test_orders_api.py`. They are
> never exposed over MCP. An LLM connected to this server has no way to trade.
>
> The Glama listing we previously cited as our source actively asserts the server
> "supports order placement." The repo contradicts it. **The repo wins.**

## How to connect

```bash
uvx --from git+https://github.com/davdunc/mcp_etrade.git mcp_etrade
```

Or run locally: `python -m mcp_etrade.server`

**Auth:** full E\*TRADE OAuth 1.0a flow — `get_request_token` → `get_authorization_url`
→ `get_access_token`, with token refresh/revocation.

## Trading scope

**None over MCP.** Account management, portfolio viewing, real-time quotes, option
chains, and watchlist management are all available. Order placement is not.

## Safety / guardrails

The risk features are **advisory only** — weaker than our earlier description implied,
which is the dangerous direction to be wrong in.

The numbers are real code: `risk_guardrails.py` caps position size at 50% of account
value (`if order_value > account_balance * 0.5`) and enforces a daily limit
(`account_balance * (risk_percentage / 100)`, default `1.0`). But `RiskGuardrails` is a
pure in-memory calculator the model must **voluntarily call** via `validate_order_risk`.

Nothing is automatic and nothing is capped:

- There is no order path for it to gate — the server can't place orders anyway.
- State is per-process and lost on restart.

Read it as a calculator the model may consult, not a control.

## Caveats

- **One commit, ever.** "Initial release", 2025-09-08, never touched since (re-confirmed
  2026-12-07: last push still 2025-09-08, so the 24-tool enumeration stands). GitHub now
  shows 8 stars.
- `pyproject.toml` declares GPL-3.0 but there is **no LICENSE file**, so GitHub reports
  `license: null`. If licensing matters to you, this is unresolved.
- Glama rates maintenance **D** and warns it "cannot currently be installed... due to
  quality assessment concerns." That warning is real and accurately quoted.
- Maintainer *is* identified (David Duncan / davdunc) — an earlier version of this page
  said otherwise. The concern isn't anonymity, it's that the project has never been
  updated.

## Other community servers (found 2026-12-07; READMEs read, source spot-checked, not run)

A GitHub search for "etrade mcp" now returns a crowd. The ones with order capability:

- **`sblattj/etrade-mcp`** (TypeScript, MIT, created 2026-07-20, last push 2026-11-29, 1
  star). Read tools always on. `etrade_preview_order`, `etrade_preview_spread`,
  `etrade_place_order` and `etrade_cancel_order` are **only registered when
  `ETRADE_ALLOW_ORDERS=1`**. `etrade_place_order` accepts only a `previewId` plus
  `confirm: true` from a recent preview; sandbox and prod previews cannot cross; unanswered
  placements report UNKNOWN and are never retried; no cancel-all. Sandbox is supported.
  The safest design of the group, from the README and `src/mcp.ts` comments. (`confirm:
  true` is something the model supplies, so it is not human approval.)
- **`kerryjiang/OpenEtradeMcp`** (C#/.NET tool, Apache-2.0, 5 stars, last push 2026-10-03).
  Tools auto-generated from E\*TRADE's OpenAPI spec, so `placeOrder`, `cancelOrder` and
  `placeChangeOrder` are exposed. An **optional** confirmation gate (MCP elicitation dialog,
  token fallback) is **off by default** (`ETRADE_EnableOrderConfirmation=false`). Sandbox
  via `ETRADE_UseSandbox`.
- **`kevinrider/etrade-mcp`** (Python, Apache-2.0, 0 stars, created 2026-10-18, last push
  2026-12-07). 34 tools by default (13 reads, 20 new/change **previews**, status); order
  execution and alert deletion are disabled unless explicitly enabled, which brings it to 38
  tools. README says the host must obtain human approval bound to the exact preview before
  calling an execution tool.

Read-only or preview-only: `sachinsaner86/sachin-labs-etrade-mcp` (one `preview_order`
tool that never places), `chrisguidry/etrade-mcp` (a grep of the clone found no order-function names; last push
2026-12-03; otherwise not examined), plus several 0 to 2 star repos (`jjmerri`, `ohenak`, `Vantid`, `shahid11885`)
not examined. None is endorsed by E\*TRADE, and all are one-person, days-to-months-old
projects. Picking one means handing it your E\*TRADE API keys and OAuth session.

## Sources

Checked directly on 2026-12-07: `gh search repos "etrade mcp"`; clones and READMEs of
`sblattj/etrade-mcp`, `kerryjiang/OpenEtradeMcp`, `kevinrider/etrade-mcp`,
`sachinsaner86/sachin-labs-etrade-mcp`; `davdunc/mcp_etrade` via `gh api` only (unchanged
since 2025-09-08).

Checked directly on 2026-07-16 (repo cloned and tool surface enumerated):

- <https://github.com/davdunc/mcp_etrade>
- <https://glama.ai/mcp/servers/@davdunc/mcp_etrade>
