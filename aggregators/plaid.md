---
name: Plaid
region: US / Canada / Europe
status: official
trading: false
server_type: remote
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: oauth                # Dashboard server
asset_classes: []          # diagnostics and analytics only
bracket_orders: no  # neither server is a trading surface
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://plaid.com/docs/resources/mcp/
last_verified: 2027-01-01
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
- The toolkit repo (github.com/plaid/ai-coding-toolkit, MIT, 35 stars, latest main
  commit 2026-10-15) was re-read on 2027-01-01: its `/sandbox` directory holds the local MCP
  server (mock data, Sandbox access tokens, webhook simulation). Plaid's
  separate CLI (`brew install plaid/plaid-cli/plaid`) reads your own linked balances,
  transactions, investments and liabilities from a terminal, with `--json` output for
  agents. It is not an MCP server.
- Plaid's llms.txt (2026-10-12) lists end-user AI partnerships (e.g. Meta's Muse
  assistant, Fin, Sierra, Decagon) as Plaid Link/data integrations inside those
  vendors' products. None is a Plaid-published MCP server, and the Investments data
  involved is read-only.

## Sources

Re-checked 2027-01-01 (docs page, CLI page, llms.txt MCP entries, toolkit README): still two servers, the same five Dashboard tools, nothing that moves money.

Checked directly on 2026-11-11 (docs page re-read: Dashboard server still Streamable HTTP, token endpoint production.plaid.com/oauth/token, client_credentials grant, access tokens expire after 15 minutes, Production-only; earlier note follows: docs page re-read: still exactly two servers, Dashboard tools unchanged at the five listed, scope `mcp:dashboard`; plaid.com/llms.txt scanned for MCP/agent entries, nothing new that is an MCP server):

- <https://plaid.com/docs/resources/mcp/>
- <https://plaid.com/llms.txt>
- <https://github.com/plaid/ai-coding-toolkit>
