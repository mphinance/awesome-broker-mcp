---
name: Zerodha (Kite Connect)
region: India
status: official
trading: true
server_type: remote + local  # hosted at mcp.kite.trade; self-host Go binary
trading_via: official       # kite-mcp-server v0.4.0, hosted or self-hosted
paper_mode: unknown
confirm_step: tool-flow     # client form or Kite browser page per order; user can opt out; GTT and alerts skip it
auth: oauth                 # Kite sign-in; self-host also needs Kite Connect key + secret
asset_classes: [stocks, options, futures]   # equities, F&O, commodities (NSE, BSE, NFO, BFO, MCX)
bracket_orders: unknown
oco_close: yes  # two-leg GTT
cancel_replace: yes  # orders tool, modify and cancel modes
close_position: unknown
trailing_stop: unknown
extended_hours: partial  # amo variety queues after-market orders
order_tools: [orders, gtt, alerts]  # one tool each, with a mode argument; the alerts tool can attach an order basket
has_safety: true
source_url: https://github.com/zerodha/kite-mcp-server
last_verified: 2027-01-01
confidence: high
---

# Zerodha (Kite Connect)

## Overview

Zerodha publishes an official first-party MCP server at
github.com/zerodha/kite-mcp-server, with a free hosted endpoint at
https://mcp.kite.trade/mcp. Release v0.4.0 (2026-12-21) reworked it: account and market
functions are now grouped tools with a `mode` argument (`portfolio`, `orders`, `gtt`,
`market`, `alerts`, `mutual_funds`, `session`), and order changes go through a user approval
step. The README no longer says the hosted endpoint excludes trading, and the hosted
quick start describes placing, modifying and cancelling orders with that approval.

## How to connect

```bash
claude mcp add --transport http kite https://mcp.kite.trade/mcp
```

Then sign in to Kite through the OAuth prompt; no API key needed. Clients without remote
OAuth can use `npx mcp-remote https://mcp.kite.trade/mcp`. To self-host, run the Go server
with your own Kite Connect API key and secret.

## Trading scope

Indian equities, F&O and commodities on NSE, BSE, NFO, BFO and MCX. `orders` takes market,
limit, SL and SL-M orders in the regular, cover, after-market, iceberg and auction varieties.
`gtt` manages good-till-triggered orders, including two-leg OCO. `alerts` covers simple
alerts and alert-to-order (ATO), which places an order basket when it fires. The order
tools do not accept the currency segments.

## Safety / guardrails

- **Each order needs approval by default.** `orders` place, modify and cancel show a form in
  clients that support MCP form elicitation. Other clients get a browser link where you sign
  in to the matching Kite account and review the exact order; the link lasts 5 minutes. A
  "yes" in chat does not count, and the tool arguments cannot grant approval.
- **You can switch that off.** The browser page has an opt-in, unticked by default, that lets
  the client place, modify and cancel orders without asking again until it expires, you log
  out or you revoke it.
- **GTT and alert-to-order changes skip the approval flow** and can create future trades, per
  Zerodha's own order-approvals page. Keep your client's approval prompt on for `gtt` and
  `alerts`.
- Self-hosters can build a read-only instance with `EXCLUDED_TOOLS=orders,gtt,alerts`.

## Caveats

- **Old exclusion lists stop working.** `place_order`, `modify_order` and `cancel_order` are no
  longer tool names, so a self-hosted config that excluded them no longer blocks trading
  after an upgrade to v0.4.0.
- We did not sign in, so the hosted tool list is unconfirmed. The docs say tool availability
  depends on the deployment; check `tools/list` in your client.
- Sessions last up to 7 days, but Kite access can expire sooner and then needs a new login.
- Self-hosting needs Kite Connect API credentials. No paper or sandbox mode is described.

## Other repos

- **zerodha/kite-cli** (official, MIT, 12 stars, created 2026-10-14, last commit 2027-01-01, latest tag v0.3.5): a CLI and terminal UI for Kite, not an MCP server. Ships an official agent skill (`skills/kite/SKILL.md`) that Claude Code and Codex can install, structured `--json` output, and a `docs/guide/agents.md` page. Trading commands preview requests before submission unless `--confirm` is passed; per its docs, sign-in stays interactive so the agent never sees your password, 2FA code or token. README and agents guide read 2026-11-11, `--confirm` gating re-checked 2027-01-01.
- **vatsalgohil14/kite-mcp** (community, Rust, 55 tools over Kite Connect v3, 0 stars, no license file, created 2026-11-01, last push 2026-11-01): local stdio server. Per its README, mutating tools return a preview plus a `confirm_token` and need `confirm_action` within 2 minutes (`require_confirmation` defaults to true). Unaudited and a young repo.

## Sources

Checked directly on 2027-01-01:

- <https://github.com/zerodha/kite-mcp-server> (README, docs, and the tool, validation and approval source at v0.4.0)
- <https://mcp.kite.trade/guide/getting-started/>, <https://mcp.kite.trade/reference/tools/>,
  <https://mcp.kite.trade/reference/order-approvals/>, <https://mcp.kite.trade/reference/faq/>
- <https://mcp.kite.trade/mcp> (unauthenticated probe, 401)
