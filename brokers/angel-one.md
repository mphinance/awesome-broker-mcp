---
name: Angel One (SmartAPI)
region: India
status: community
trading: true
server_type: local  # stdio, self-run Python
trading_via: community   # bhavesh0009/angel-one-mcp-server
paper_mode: available    # DRY_RUN_MODE, false in code, true in .env.example; simulates nothing beyond echoing the order
confirm_step: client-only  # only a docstring tells the model to confirm
auth: password           # API key plus client code, password and TOTP secret
asset_classes: [stocks, futures, options]   # Indian equities and F&O
bracket_orders: partial  # ROBO variety with square-off and stop-loss values in place_order; not tested
oco_close: unknown
cancel_replace: yes
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [place_order, modify_order, cancel_order, create_gtt_rule]
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://github.com/bhavesh0009/angel-one-mcp-server
last_verified: 2027-01-01
confidence: medium
---

# Angel One (SmartAPI)

## Overview

Angel One has no official MCP server. It offers SmartAPI (a plain REST/WebSocket API)
and several unofficial third-party projects wrap it as an MCP server. The one directly
verified, bhavesh0009/angel-one-mcp-server, is a small community project (7 stars, 6
commits) that can place, modify and cancel market, limit and stop-loss orders, create GTT
rules and convert positions, plus read portfolio, market data and history.

## How to connect

```bash
git clone https://github.com/bhavesh0009/angel-one-mcp-server && pip install -r requirements.txt && pip install -e . — then set ANGEL_ONE_API_KEY, client code, password and TOTP secret in .env (PyPI package listed as 'Coming Soon', so no uvx/pip one-liner exists yet)
```

## Trading scope

Indian equities and F&O via SmartAPI (market, limit, stop-loss orders) — community
wrappers only, no official server

## Caveats

- No official Angel One MCP server exists — no first-party announcement found. This is
  a DIY-wrapper situation on top of SmartAPI.
- The verified community repo is very immature (7 stars, 6 commits) and is not
  audited. It handles live order placement with your real credentials — treat as
  unvetted.
- **Guardrails are thin.** `DRY_RUN_MODE` covers every order write but defaults to `false` in code
  and in the README example; the shipped `.env.example` sets it to `true`. `MAX_ORDER_QUANTITY`
  (default 10000) is checked only in `place_order`, not in `modify_order` or `create_gtt_rule`.
  Nothing in code asks for confirmation.
- Requires handing the server your Angel One API key, client code, password AND TOTP
  secret — a full account credential set, not a scoped OAuth token. This is a
  materially worse security posture than Zerodha/Upstox/Longbridge OAuth.
- Major blocker: per Angel One, effective 2026-04-01, SmartAPI order execution is only
  accepted from your registered primary static IP (NSE retail algo rules). This breaks
  hosted/cloud/roaming MCP setups for order placement. Angel One's FAQ narrows the
  mandate to "tech-savvy" clients placing orders through self-coded algos whose logic
  runs at the client's end, which is what a self-run MCP server is.
- The same page says market orders and IOC orders are now prohibited for algorithmic
  trading and sets an order-per-second threshold (10 OPS). The community server
  advertises market orders, so expect those to be rejected for API-originated flow.
  Whether the wrapper itself handles this was not tested.
- Other community repos were referenced in search results (ameernoufil, RohanDoshi21,
  deepjyotk) but were NOT individually verified — do not treat those as confirmed to
  exist.
- No PyPI package published yet; source install only.

## Sources

Re-read 2027-01-01: the repo README, `.env.example` and `server.py` (no commits since 2025-07-26). The SmartAPI notice was not re-read that day.

Re-read 2026-12-12: the repo README (7 stars, last push still 2025-07-26, PyPI still "Coming Soon") and the SmartAPI notice (same static-IP, market/IOC and 10 OPS rules). A web search found only community wrappers, no Angel One server.

Re-read 2026-11-11 (repo still 7 stars, 6 commits, last push 2025-07-26, PyPI still "Coming Soon"; SmartAPI notice still says static IP from 2026-04-01, market and IOC prohibited for algos, 10 OPS). Earlier: checked directly on 2026-10-12 (repo stars/commits/PyPI 'Coming Soon' status and the SmartAPI notice re-read; the notice's byte-level change did not touch the static-IP rules):

- <https://github.com/bhavesh0009/angel-one-mcp-server>
- <https://www.angelone.in/news/market-updates/what-s-changing-in-angel-one-s-smartapi-access-from-april-1-2026>
