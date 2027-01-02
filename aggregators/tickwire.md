---
name: Tickwire
region: Global; requires the trader's own MT4 or MT5 broker account
status: official
trading: true
server_type: remote
trading_via: official
paper_mode: available     # free simulated MT4/MT5 sandbox, separate from live accounts
confirm_step: client-only # owner can add a pre-trade hook; no preview token is required
auth: oauth               # scoped agent keys are also supported
asset_classes: []         # instrument classes depend on the connected broker
bracket_orders: yes       # absolute stop loss and take profit can be attached to place_order
oco_close: unknown
cancel_replace: yes       # modify_order changes a pending order in place
close_position: yes
trailing_stop: unknown
extended_hours: unknown
order_tools: [place_order, modify_position, close_position, modify_order, cancel_order]
has_safety: true
source_url: https://tickwire.io/metatrader-mcp-server/
last_verified: 2027-01-02
confidence: high
---

# Tickwire

## Overview

Tickwire is an official hosted MCP server for MetaTrader 4 and MetaTrader 5 accounts.
It is not a broker. The trader connects their own MT4 or MT5 broker account, and
Tickwire runs one cloud terminal for that account. The same remote MCP endpoint works
for both platforms across brokers.

## How to connect

Hosted endpoint:

- `https://api.tickwire.io/mcp`

Claude: Custom connectors, add a custom connector, paste the endpoint and sign in.
ChatGPT: add a custom MCP server and configure OAuth. Other MCP clients that support
remote servers use the same endpoint.

Auth: OAuth. During sign-in the user chooses the accounts the app may use and chooses
**Look only** or **Look and trade**. Developer agents can alternatively use scoped
agent keys. Agent keys are limited to selected accounts and are read-only when created
unless `read_only` is explicitly set to false.

## Trading scope

The documented trading tools are:

- `place_order`: market, limit, stop and stop-limit orders, with absolute stop loss
  and take profit. MT4 has no stop-limit orders.
- `modify_position`: change a position's stop loss or take profit.
- `close_position`: close a position in full or in part.
- `modify_order`: change a pending order.
- `cancel_order`: cancel a pending order.

Read tools cover account information and health, positions, pending orders, quotes,
symbol specifications, candles, deal history, trade status and the agent's audit log.
Instrument classes depend on what the connected broker offers through MT4 or MT5;
the MCP documentation does not enumerate them. Multi-leg orders, one-cancels-other
closeout behavior, trailing stops and extended-hours handling are not documented.

## Safety / guardrails

- New agent keys are read-only unless trading is explicitly enabled. A read-only key
  that tries to trade is rejected before anything is sent.
- There is one kill switch per agent key and one per account. An engaged kill switch
  stops the order before anything is sent.
- An optional owner-controlled pre-trade hook receives the order, actor, reason and a
  fresh account read over HTTPS, signed with HMAC-SHA256. The hook can allow, deny or
  hold the order. If the hook cannot be reached or its answer cannot be verified, the
  order is not sent.
- Every order carries an idempotency key, actor and reason. Repeating the same key
  with the same body returns the stored result and does not send another broker order.
  An `unknown` outcome is meant to be checked through trade status and account reads,
  not blindly retried under a new key.
- The audit log records who asked for each order and why.
- There is no server-side preview token or mandatory two-step confirmation. Unless the
  owner uses a read-only key, kill switch or pre-trade hook, a trading-capable
  connection can place an order on one tool call, with only the MCP client's own
  approval prompt in between.
- Tickwire does not set position-size, loss-limit or trading-hour rules. Those belong
  in the owner's pre-trade hook.

## Caveats

- **You give Tickwire your broker login.** It runs the terminal in its own cloud, so it needs the account
  number, password and server. It says the password is never returned or logged. We did not verify that.
- Submitted by the vendor ([#29](https://github.com/mphinance/awesome-broker-mcp/pull/29)). We checked it against
  Tickwire's public docs, and did not sign in or place an order.
- Commercial hosted service. Live MT4 or MT5 accounts are paid after a 7-day trial,
  from USD 12 per account per month.
- A free simulated sandbox is available without a card, broker login or subscription.
  Sandbox usage is not billed and does not use a paid seat, but anonymous sandbox
  sign-ups are deleted after 7 days without an API call. The sandbox uses simulated
  terminals, so it does not prove live broker execution.
- The instrument list is broker-dependent and is not enumerated in the first-party
  MCP documentation.
- `bracket_orders: yes` means stop-loss and take-profit values can be attached to
  `place_order` in one call. It does not mean a separate broker-native bracket or
  OCO order object is documented.
- The public `Desmath3/metatrader-mcp` package is an alternative local stdio MCP
  interface to the same hosted service. This entry describes the hosted remote server.

## Sources

Read by the contributor on 2026-12-21, re-read 2027-01-02 (an unauthenticated call to the endpoint returned
401, as documented):

- <https://tickwire.io/metatrader-mcp-server/>
- <https://tickwire.io/docs/guides/ai-agent/>
- <https://tickwire.io/docs/sandbox/>
- <https://tickwire.io/docs/idempotency/>
- <https://github.com/Desmath3/metatrader-mcp>
