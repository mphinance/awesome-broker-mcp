---
name: E*TRADE
region: US
status: community
trading: true
server_type: local
trading_via: community   # sblattj/etrade-mcp with ETRADE_ALLOW_ORDERS=1
paper_mode: available    # ETRADE_ENV=sandbox; default is prod
confirm_step: tool-flow  # preview then place with previewId and confirm: true; the model can call both
auth: oauth              # E*TRADE OAuth 1.0a
asset_classes: [stocks, options]
bracket_orders: unknown
oco_close: unknown
cancel_replace: partial  # only one community repo (kerryjiang/OpenEtradeMcp) lists modify
close_position: unknown
trailing_stop: no  # market, limit, stop, stop-limit only (sblattj)
extended_hours: partial  # limit orders only, not for option spreads (sblattj)
order_tools: [etrade_preview_order, etrade_preview_spread, etrade_place_order, etrade_cancel_order]  # sblattj
has_safety: true
source_url: https://github.com/sblattj/etrade-mcp
last_verified: 2027-01-01
confidence: medium
---

# E*TRADE

## Overview

No E*TRADE-run MCP server is listed here. Community servers differ sharply on whether they
can trade, so check which one you are installing:

- **[`sblattj/etrade-mcp`](https://github.com/sblattj/etrade-mcp) can place real orders**, only
  when `ETRADE_ALLOW_ORDERS=1`. Checked in source on 2027-01-01: it registers 7 read tools, and 4 order
  tools only behind that flag.
- **[`davdunc/mcp_etrade`](https://github.com/davdunc/mcp_etrade) cannot place orders**,
  despite widespread claims to the contrary.

## The order-capable server: `sblattj/etrade-mcp`

MIT, 1 star, created 2026-07-20, last commit 2026-12-28, npm version 1.0.3.

```bash
ETRADE_ENV=sandbox ETRADE_SANDBOX_API_KEY=<key> ETRADE_SANDBOX_API_KEY_SECRET=<secret> \
  npx -y --package=etrade-mcp etrade-mcp-auth   # one-time OAuth login; the MCP server is `etrade-mcp`
```

- Read-only unless `ETRADE_ALLOW_ORDERS=1`.
- Order tools: `etrade_preview_order`, `etrade_preview_spread`, `etrade_place_order`,
  `etrade_cancel_order` (also needs `confirm: true`). No modify and no cancel-all.
- `etrade_place_order` accepts only a `previewId` from a recent preview plus `confirm: true`.
  Previews are single-use and expire after about three minutes. The model can call both steps,
  so this is not human approval.
- **The default environment is production** (`src/env.ts`); set `ETRADE_ENV=sandbox` to test.
- Equities and options, including multi-leg spreads; market, limit, stop and stop-limit.
  Extended-hours orders must be limit orders; option spreads trade the regular session only.
- A near-zero-star, single-author project. We read its source for tool registration; we did
  not run it.

## The read-only server: `davdunc/mcp_etrade`

> ### This entry was once wrong about it, and the correction is instructive
>
> We previously listed this server with "order placement with integrated risk
> validation." That describes the **Python client library**, not the **MCP tool
> surface**, and those are not the same thing.
>
> `list_tools()` in `mcp_etrade/server.py` registers **24 tools** — 5 OAuth, 4 account,
> 3 alerts, 4 market data, 4 watchlist, 4 risk. **None of them place, preview, or cancel
> an order.** `place_order`, `preview_order` and `cancel_order` exist only as methods on
> `ETradeClient` in `etrade_client.py`, exercised by `tests/test_orders_api.py`. They are
> never exposed over MCP.
>
> The Glama listing we previously cited as our source actively asserts the server
> "supports order placement." The repo contradicts it. **The repo wins.**

## How to connect `davdunc/mcp_etrade`

```bash
uvx --from git+https://github.com/davdunc/mcp_etrade.git mcp_etrade
```

Or run locally: `python -m mcp_etrade.server`

**Auth:** full E\*TRADE OAuth 1.0a flow — `get_request_token` → `get_authorization_url`
→ `get_access_token`, with token refresh/revocation.

## Trading scope

**None over MCP** for `davdunc/mcp_etrade`. Account management, portfolio viewing, real-time
quotes, option chains, and watchlist management are available. Order placement is not.

## Safety / guardrails (`davdunc/mcp_etrade`)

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

## Caveats (`davdunc/mcp_etrade`)

- **One commit, ever.** "Initial release", 2025-09-08, never touched since. 8 stars at
  2026-11-11 (up from 6); still no commits since.
- `pyproject.toml` declares GPL-3.0 but there is **no LICENSE file**, so GitHub reports
  `license: null`. If licensing matters to you, this is unresolved.
- Glama rates maintenance **D** and warns it "cannot currently be installed... due to
  quality assessment concerns." That warning is real and accurately quoted.
- Maintainer *is* identified (David Duncan / davdunc) — an earlier version of this page
  said otherwise. The concern isn't anonymity, it's that the project has never been
  updated.

## Other community repos

READMEs read 2027-01-01; stars as of 2026-12-12. Except for `sblattj/etrade-mcp` above, safety claims are README
claims and tool registration was not verified (check the registered tools before believing an
order claim).

| Repo | What it is | Stars | Last push | License |
|---|---|---|---|---|
| [`kerryjiang/OpenEtradeMcp`](https://github.com/kerryjiang/OpenEtradeMcp) | .NET global tool; tools auto-generated from E*TRADE's OpenAPI spec; optional MCP-elicitation confirmation for order placement, cancel and modify (`ETRADE_EnableOrderConfirmation=true`); sandbox support | 5 | 2026-10-03 | Apache-2.0 |
| [`sblattj/etrade-mcp`](https://github.com/sblattj/etrade-mcp) | npm package; reads always on, order placement opt-in behind a code-enforced preview then place handshake, including multi-leg; OAuth 1.0a with VIP-TOTP renewal | 1 | 2026-12-28 | MIT |
| [`chrisguidry/etrade-mcp`](https://github.com/chrisguidry/etrade-mcp) | **Archived** (December 2026). Read-only: 7 tools (accounts, balances, portfolio, transactions, quotes); README says none can place, change or cancel orders | 2 | 2026-12-17 | none listed |
| [`ohenak/etrade-mcp`](https://github.com/ohenak/etrade-mcp) | Market data only: stock quotes, batch quotes, option chains and option quotes | not checked | 2026-12-25 | none listed |

## Sources

Checked directly on 2027-01-01: `sblattj/etrade-mcp` (README, source, npm), the
`davdunc/mcp_etrade` tool names in `server.py` (24, none place orders), and the `kerryjiang`,
`chrisguidry` and `ohenak` READMEs.

Checked directly on 2026-07-16 (repo cloned and tool surface enumerated):

- <https://github.com/davdunc/mcp_etrade>
- <https://glama.ai/mcp/servers/@davdunc/mcp_etrade>
