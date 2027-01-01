---
name: Fineco
region: EU (Italy)
status: community
trading: false
server_type: local
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: none                # morettimarco/fineco-mcp parses manual CSV exports, no live login
asset_classes: []         # portfolio and order data, classes not named
bracket_orders: no  # both verified community servers are read-only
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://github.com/morettimarco/fineco-mcp
last_verified: 2027-01-01
confidence: medium
---

# Fineco

## Overview

No official FinecoBank MCP server; Fineco does not appear in the openbankingtracker
agentic-banking directory. Two tiny community MCP servers exist and were verified,
both read-only personal-finance tooling rather than broker integrations:
morettimarco/fineco-mcp (4 stars, 2 commits — ingests Fineco account/portfolio/order
CSV exports into a local SQLite DB for Claude Desktop) and rock3r/fineco-helper (2
stars, 20 tools — a single self-contained Rust binary serving owner-only remote MCP over cached
read-only Fineco data: portfolio snapshots, order history, tax data, account movements and dividends, gated by
Cloudflare Access).

## How to connect

```bash
git clone https://github.com/morettimarco/fineco-mcp && uv pip install -e .  (ingests CSV exports, no live connection)
```

## Trading scope

none — both verified servers are read-only. rock3r/fineco-helper states 'No trading or
mutation, ever.'

## Caveats

- Neither server can place orders. If the directory's purpose is execution routes,
  Fineco is effectively a negative.
- morettimarco/fineco-mcp is not a live broker connection at all — it parses manually
  downloaded exports (files carry .xls/.xlsx extensions but are actually CSV). Data is
  as stale as the last manual export.
- rock3r/fineco-helper is explicitly 'an unofficial helper and is not affiliated with
  FinecoBank'; its README references a credential worker doing read-only Fineco login
  with session cookies, but does not document whether that is an official API or
  scraping — assume scraping and assume ToS risk.
- Both repos have very few stars (4 and 2, as of 2026-12-12) and are early-stage, single-author projects (fineco-mcp has 2
  commits). Not production infrastructure.
- gabrielerandelli/minus-tracker also surfaces in Fineco/DEGIRO MCP searches but is an
  Italian capital-gains (LIFO/FIFO) tax calculator, not a broker server.

## Sources

Re-checked 2027-01-01: both repos cloned and tool registrations read. fineco-mcp has 5 tools and no commit since 2026-03-24. fineco-helper (last commit 2026-12-24) has 20 tools, 4 of them live refreshes that log in to Fineco; none places an order. Web search found no official Fineco server.

Re-read 2026-11-11: fineco-mcp unchanged (5 tools, last push 2026-03-24). fineco-helper last push 2026-10-15 (docs cleanup); README still says read-only, owner-only behind Cloudflare Access, with rate-limited, gated live-refresh tools that use a real Fineco login (still not stated whether that is an official API).

Checked directly on 2026-07-16:

- <https://github.com/morettimarco/fineco-mcp>
- <https://github.com/rock3r/fineco-helper>
- <https://api.github.com/search/repositories?q=fineco+mcp&sort=stars&order=desc>
- <https://www.openbankingtracker.com/agentic-banking-and-mcp>
