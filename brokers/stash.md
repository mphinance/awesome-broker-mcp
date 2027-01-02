---
name: Stash
region: US
status: none
trading: false
server_type: n/a
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: unknown              # no MCP server, no public API
asset_classes: []
bracket_orders: no  # no MCP server exists
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: none found
last_verified: 2027-01-02
confidence: high
---

# Stash

## Overview

No MCP server exists for Stash (the consumer investing app) — official or community.
Searches for 'Stash MCP' are heavily polluted by unrelated products that share the
name, and none of them touch the brokerage. A GitHub search for 'stash invest mcp' and
'stash brokerage' returns zero results. Stash publishes no public developer API.

## How to connect

Nothing to connect. See Overview — no MCP route was found.

## Trading scope

None.

## Caveats

- SEVERE NAME-COLLISION TRAP. Every 'Stash MCP server' hit is a different product:
  alash3al/stash (a persistent-memory layer for AI agents backed by
  Postgres/pgvector), usestash.com / docs.usestash.com (a dev issue-resolution tool),
  yourstash.ai (screenshot/context capture), joinstash.ai (agent session memory),
  donlothario/stash_mcp_server and dylanturn/Stash-MCP (Atlassian Stash/Bitbucket).
  NONE of these relate to Stash the broker. Do not let any of them be filed under this
  entry.
- The only Stash Invest API code found is arronhunt/stashinvest-node, an unofficial
  API interface last touched in 2021 — unmaintained, and not MCP.
- Not a viable DIY-wrapper candidate without a public API; any wrapper would rest on
  reverse-engineered private endpoints.
- As with Betterment, the only third-party route is Open Banking aggregators (BankSync
  markets a generic connector for 'Stash bank data'), which is read-only and is not a
  Stash MCP server.
- Assessed as a confident negative.

## Sources

Checked directly on 2026-07-16, re-checked 2026-11-11 and 2026-12-12 (stash.com/llms.txt, alash3al README, GitHub search):

- <https://github.com/alash3al/stash> (GitHub API 2026-11-11: still a different product, an agent memory layer, Apache-2.0, last push 2026-11-28; its README now promotes a hosted `usestash.io/mcp`, also unrelated to the broker)
- <https://www.stash.com/llms.txt> (read 2026-11-11: lists Invest, Bank, Retire, pricing and security pages; no developer API and no MCP mention)

Re-checked 2027-01-02: `stash.com/llms.txt` (unchanged, no MCP or developer API), GitHub search for `stash invest mcp` (0
results) and a web search. [Truthifi](https://truthifi.com/providermcps/stash-mcp), a third-party aggregator, also says Stash has no
official server and offers its own read-only connection to Stash accounts.

The other collision repos listed in Caveats were not re-read this session.
