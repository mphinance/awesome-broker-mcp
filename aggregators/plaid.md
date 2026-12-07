---
name: Plaid
region: US / Canada / Europe
status: official
trading: false
server_type: remote
source_url: https://plaid.com/docs/resources/mcp/
last_verified: 2026-12-07
confidence: high
---

# Plaid

## Overview

Plaid ships two official, first-party MCP servers, but neither is a trading or
money-movement surface. The Dashboard MCP server is remote and Plaid-hosted at
https://api.dashboard.plaid.com/mcp/ (Streamable HTTP, OAuth) and exposes production
diagnostics and analytics: plaid_debug_item, plaid_get_link_analytics,
plaid_get_usages, plaid_list_teams, plaid_get_tools_introduction. The Plaid AI coding
toolkit is a local server for development, offering mock data generation, docs search,
Sandbox tokens, and webhook simulation.

## How to connect

```bash
Remote (Dashboard): connect an MCP client to https://api.dashboard.plaid.com/mcp/ via Streamable HTTP with OAuth. Local (dev toolkit): run from https://github.com/plaid/ai-coding-toolkit as an MCP client subprocess.
```

## Trading scope

None.

## Caveats

- Important framing for a broker directory: Plaid is not a broker and these servers do
  not trade, transfer, or move money. They are developer-experience and
  integration-diagnostics tools aimed at teams BUILDING on Plaid — not at end users
  querying their own bank accounts.
- The Dashboard server reads your own Plaid production telemetry (Items, Link funnel,
  usage metrics) under your OAuth token. It is not a route to end-user account
  balances or transactions.
- The local toolkit is Sandbox/mock-data oriented, not a production data path.
- A community server (mcp-server-plaid on PyPI, arjabbar/plaidmcp) also appeared in
  results and is distinct from the official ones. I did not verify it; do not conflate
  it with Plaid's first-party offering.
- The toolkit repo (github.com/plaid/ai-coding-toolkit, MIT, 35 stars, not archived, last push
  2026-11-20 as read on 2026-12-07; the commits seen after 2026-10-12 were README/rules-guide
  accuracy fixes and a transfer event list tweak, not new tools) was fetched on 2026-10-12: its `/sandbox` directory holds the local MCP
  server (mock data, Sandbox access tokens, webhook simulation). Its README also links
  a Plaid CLI for reading your own financial data from a terminal; that CLI was not
  checked here and is not an MCP server.
- Plaid's llms.txt (2026-10-12) lists end-user AI partnerships (e.g. Meta's Muse
  assistant, Fin, Sierra, Decagon) as Plaid Link/data integrations inside those
  vendors' products. None is a Plaid-published MCP server, and the Investments data
  involved is read-only.

- Dashboard MCP details re-read 2026-12-07: Production data only (team needs Production
  approval), "under active development, breaking changes may occur", MCP access tokens expire
  after 15 minutes (refresh via `/oauth/token`). An unauthenticated POST to the endpoint
  returns 401, so it is live. Tool list still the same five.

## Sources

Re-checked directly on 2026-12-07 (docs page: still exactly two servers, same five Dashboard tools; llms.txt MCP entries unchanged in kind; repo `gh api` and commit log):

- <https://plaid.com/docs/resources/mcp/>
- <https://plaid.com/llms.txt>
- <https://github.com/plaid/ai-coding-toolkit>
- <https://api.dashboard.plaid.com/mcp/> (401 unauthenticated)

Checked directly on 2026-10-12 (docs page re-read: still exactly two servers, Dashboard tools unchanged at the five listed, scope `mcp:dashboard`; plaid.com/llms.txt scanned for MCP/agent entries, nothing new that is an MCP server):

- <https://plaid.com/docs/resources/mcp/>
- <https://plaid.com/llms.txt>
- <https://github.com/plaid/ai-coding-toolkit>
