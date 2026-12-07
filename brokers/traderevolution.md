---
name: TraderEvolution
region: Global (Dublin — B2B platform vendor licensed to brokers, banks, prop firms)
status: official
trading: true
server_type: n/a  # UNKNOWN, not "no server": vendor does not state the transport
source_url: https://traderevolution.com/platform/mcp-server/
last_verified: 2026-12-07
confidence: medium
---

# TraderEvolution

## Overview

TraderEvolution publishes a first-party MCP server page advertising 31 tools including
live order placement, and states it works with any MCP-compatible client including
Claude. Important caveat: TraderEvolution is a B2B platform vendor, not a broker you
can open an account with — the MCP server is available to platform licensees and their
users, so access depends entirely on whether your broker runs TraderEvolution and has
enabled it.

## How to connect

No install command is given here, deliberately — see Caveats. Where a route is
unmaintained, unaudited, or its upstream has disappeared, we don't hand you a
copy-paste line that connects it to your money.

## Trading scope

Per the vendor's own page: 31 tools covering market/limit/stop and complex order
placement, order modification and cancellation, positions, balances, P&L, trade
history, quotes, market depth, historical bars and option chains — scoped to whatever
the licensing broker offers.

## Safety / guardrails

Vendor says orders placed through MCP pass the same server-side pre-trade risk checks (margin validation,
position limits, instrument restrictions) as any other front-end, and agents cannot bypass them. No
confirmation step, scopes or paper/live split are described. Vendor claim, not tested.

## Caveats

- Not a retail broker — B2B only, targeting "brokers, banks, and prop trading firms".
  You cannot connect to this directly as an individual unless your broker licenses
  TraderEvolution and turns the MCP server on.
- Re-read 2026-12-07: the product page and a companion explainer (traderevolution.com/learn/mcp-server-ai-trading/) are unchanged in substance (31 tools, B2B only, "Request a demo"). Tool names shown: get_quote, get_depth, get_history, get_option_chain, place_order, modify_order, cancel_order, get_orders, get_positions, get_balance, get_trades, get_accounts. Transport (local vs remote) is not stated, so server_type stays unknown. A GitHub search for "traderevolution mcp" returns nothing.
- No endpoint URL, config snippet, or setup steps are published on the vendor page. It
  only says to "connect any MCP-compatible client" and links a contact form.
- The 31-tool count and order-placement capability are the vendor's own marketing
  claims, unverified by any independent source or hands-on test.
- Trade-press reporting of a January 2026 first-party rollout was not confirmed
  against a first-party dated announcement.
- Because access is broker-gated, this entry may be practically unreachable for most
  retail users despite being "official".

## Sources

Checked directly on 2026-12-07:

- <https://traderevolution.com/platform/mcp-server/>
- <https://traderevolution.com/learn/mcp-server-ai-trading/>
