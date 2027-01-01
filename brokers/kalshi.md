---
name: Kalshi
region: US
status: official + community
trading: true
server_type: remote + local  # official remote is read-only for trading; community servers local
trading_via: community    # 9crusher/mcp-server-kalshi
paper_mode: default       # demo sandbox by default, KALSHI_ENV=prod for real money
confirm_step: tool-flow   # create and amend return a preview unless confirm=true; cancel and decrease do not
auth: api-key             # Kalshi API key plus RSA private key
asset_classes: [prediction-markets]
bracket_orders: unknown
oco_close: unknown
cancel_replace: yes  # create/amend/cancel/decrease orders on the community server
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [create_order, amend_order, cancel_order, decrease_order]  # 9crusher community server
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://docs.kalshi.com/getting_started/mcp
last_verified: 2027-01-01
confidence: high
---

# Kalshi

## Overview

**Kalshi now runs an official hosted MCP connector** at `https://api.elections.kalshi.com/mcp`
(Streamable HTTP, per [docs.kalshi.com/getting_started/mcp](https://docs.kalshi.com/getting_started/mcp)).
It is **read-only for trading** (not strictly read-only: alert writes exist): public market tools need no account; portfolio and price-alert
tools use OAuth (scopes `read::mcp_portfolio`, `read::mcp_alerts`, `write::mcp_alerts`, no API
key pasted). The docs state it "does not place or cancel orders, transfer funds, or save trade
drafts"; `get_market_links` returns links so you submit the order on Kalshi yourself. It
covers prediction markets and perps (including perps risk and liquidation-price reads and
settlements), has a ChatGPT plugin and a `submit_feedback` tool, and can create and delete price alerts (docs list `get_price_alerts`, `create_price_alert`, `delete_price_alert`; replacing one goes through `create_price_alert`).
To place orders from an agent you need another route: Coinbase's official MCP can trade Kalshi event contracts
to eligible US Coinbase accounts ([Coinbase entry](coinbase.md)), or a community server. Those are unusually mature
for this category; the most credible is 9crusher/mcp-server-kalshi
(32 stars, v0.2.4 on 2026-08-23, last push 2026-09-19), which wraps the Kalshi REST API and supports full order lifecycle. It
authenticates with a Kalshi API key plus an RSA private key, defaults to the demo
sandbox, and gates `create_order` and `amend_order` behind confirm=true (without it, they return a
preview payload and place nothing). `cancel_order` and `decrease_order` run at once.

## How to connect

```bash
# Official, read-only: add remote MCP server https://api.elections.kalshi.com/mcp (OAuth for account tools)
# Community, can trade:
uvx mcp-server-kalshi  (also runs via Docker; env: KALSHI_ENV, KALSHI_API_KEY, KALSHI_PRIVATE_KEY_PATH)
```

## Trading scope

Kalshi event contracts (binary Yes/No markets): create/amend/cancel/decrease orders,
list orders, portfolio positions. Demo sandbox by default; real money requires
KALSHI_ENV=prod.

## Caveats

- 9crusher/mcp-server-kalshi is NOT official. A search-engine summary asserted it was 'the
  official implementation' — fetching the repo directly disproves this. It is
  maintained by an individual (9crusher) with no Kalshi affiliation, and the README
  makes no official claim. Do not list it as first-party.
- The official connector's account OAuth needs a client supporting OAuth Client ID Metadata
  Documents (CIMD) or one registered with Kalshi; dynamic client registration is not
  advertised, and a Kalshi API key is not an OAuth client secret (per its docs).
- We did not authenticate to the official connector. On 2026-11-11 an unauthenticated `initialize` POST returned 200 (`serverInfo` kalshi 0.1.0) and its instructions say "Links open Kalshi; no order execution" and "Confirm alert writes".
- Community field is crowded and low-adoption: alexandermazza/kalshi-trading-mcp
  (2 stars, last commit 2026-02-25; its README's `pip install kalshi-trading-mcp` fails, the package is not on PyPI), IQAIcom/mcp-kalshi,
  yakub268/kalshi-mcp, joinQuantish/kalshi-mcp all appeared in results. Star counts in
  the low double digits at best — treat all as hobby-grade for real-money use.
- `kadengriffith/kalshi` advertises a `Skills/kalshi-predictions/` skill with a `SKILL.md`, but
  **no `SKILL.md` exists anywhere in the repo** at the commit read (docs/skills/kalshi.md); what
  ships is a single autonomous-trader prompt file plus a Python CLI that targets production by
  default (`--demo` switches to demo). The README does not match the tree.
- This server can move real money. The confirm=true gate and demo default are the
  author's own safety choices, not exchange-enforced guarantees.

## Other community repos (stars from 2026-11-11)

- [`cejor6/kalshi-mcp-server`](https://github.com/cejor6/kalshi-mcp-server): Python, on PyPI
  and the MCP Registry, README claims 26 tools and 4 resources, RSA-PSS auth, a two-step
  prepare then `kalshi_confirm_order` flow with safety caps, optional self-hosted OAuth proxy.
  MIT, 4 stars, v0.3.4, last push 2026-12-27. The README's own
  confirmation flow is a mistake guard the model can complete itself, not human approval.
- [`kadengriffith/kalshi`](https://github.com/kadengriffith/kalshi): one agent skill
  (`kalshi-predictions`, Python CLI for markets, orderbooks, balances, trades) plus a prompt
  workspace; not an MCP server. 0 stars, last push 2026-02-13, no license file detected.
- The `Kalshi` GitHub org has only `kalshi-starter-code-python` (101 stars) and unrelated forks;
  no first-party MCP or skills repo there.

## Sources

Checked directly on 2027-01-01 (the endpoint itself was not re-probed):

- <https://docs.kalshi.com/getting_started/mcp>
- <https://github.com/9crusher/mcp-server-kalshi> (README and `server.py`)
- <https://github.com/alexandermazza/kalshi-trading-mcp>
- <https://github.com/cejor6/kalshi-mcp-server> and <https://github.com/kadengriffith/kalshi>
