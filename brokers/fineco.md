---
name: Fineco
region: EU (Italy)
status: community
trading: false
server_type: local
source_url: https://github.com/morettimarco/fineco-mcp
last_verified: 2026-12-07
confidence: medium
---

# Fineco

## Overview

No official FinecoBank MCP server; Fineco does not appear in the openbankingtracker
agentic-banking directory. Two tiny community MCP servers exist and were verified,
both read-only personal-finance tooling rather than broker integrations:
morettimarco/fineco-mcp (4 stars as of 2026-12-07, last push 2026-03-24 — ingests Fineco account/portfolio/order
CSV exports into a local SQLite DB for Claude Desktop) and rock3r/fineco-helper (2
stars, pushed 2026-12-01 — a single self-contained Rust binary serving owner-only remote MCP over cached
read-only Fineco data: portfolio snapshots, order history, tax data, gated by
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
- Both repos are small, single-author projects (4 and 2 stars as of 2026-12-07). Not production
  infrastructure.
- Re-read 2026-12-07: rock3r/fineco-helper (pushed 2026-12-01) README still says "Read-only. No trading or
  mutation, ever." Its tools are portfolio, orders-monitor, tax, movements and market reads, plus
  rate-limited, budget-gated `private_*_refresh_live_sensitive` tools that perform a real Fineco login to
  refresh cached data; some market tools are disabled in its checked-in deployment policy. It is built for
  one owner behind Cloudflare Access, so it is a self-hosted service, not a plug-in. morettimarco/fineco-mcp
  README unchanged in substance (CSV export ingestion, 5 tools). A GitHub search for "fineco mcp" still
  returns only morettimarco/fineco-mcp. The upstream hash change on the fineco-mcp page was a README
  edit, not a behaviour change I could find.
- gabrielerandelli/minus-tracker also surfaces in Fineco/DEGIRO MCP searches but is an
  Italian capital-gains (LIFO/FIFO) tax calculator, not a broker server.

## Sources

Checked directly on 2026-12-07 (repos, READMEs and metadata; the openbankingtracker page was not re-opened):

- <https://github.com/morettimarco/fineco-mcp>
- <https://github.com/rock3r/fineco-helper>
- <https://api.github.com/search/repositories?q=fineco+mcp&sort=stars&order=desc>
- <https://www.openbankingtracker.com/agentic-banking-and-mcp>
