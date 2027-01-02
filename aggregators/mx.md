---
name: MX
region: US
status: none
trading: false
server_type: n/a
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: unknown              # no MCP server
asset_classes: []
bracket_orders: no  # no MCP server found
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: none found
last_verified: 2027-01-02
confidence: medium
---

# MX

## Overview

No first-party MCP server found for MX (MX Technologies) account data. Integration
gateways advertise hosted MX wrappers (see Caveats), which were not verified. MX does operate a well-documented REST API
(the MX Platform API: JSON, resource-oriented URLs, account aggregation, balance
verification, transaction enrichment across ~16,000 institutions), which makes it a
reasonable DIY-wrapper candidate, but a REST API is not an MCP server.

## How to connect

Nothing first-party to connect. See Overview.

## Trading scope

None.

## Caveats

- 2026-11-11: I read `www.mx.com/llms.txt`, `www.mx.com` and `docs.mx.com/llms.txt`. None mention MCP or AI agent connectors for the data API; MX's AI references are its own product marketing ("MX Max", Financial AI assistant). GitHub API searches found no MX Technologies MCP repo. The earlier negative therefore now rests on first-party pages for the data API.
- New fact: `docs.mx.com` is a hosted docs site with an MCP endpoint at `https://docs.mx.com/mcp`. An unauthenticated initialize POST returned serverInfo "MX Documentation" with instructions saying it provides search and retrieval over the public docs site. That is a documentation-search server, not a connector to MX account or transaction data, and it cannot move money. Tool list was not called. Status stays `none` for a data or trading MCP.
- 2026-12-12: re-read both llms.txt files and `docs.mx.com/llms-full.txt` (no MCP mention), re-ran the initialize probe (still "MX Documentation") and searched GitHub (no MX MCP repo). No change.
- 2027-01-01: re-read `docs.mx.com/llms.txt` and `llms-full.txt` (no MCP mention) and the description served at `docs.mx.com/mcp` (still documentation search only). A web search listed hosted MX wrappers from Composio, StackOne, Metorial and Pipedream; those pages could not be opened, so they are leads only.
- 2027-01-02: re-read `docs.mx.com/llms.txt` (no MCP mention), re-ran the initialize probe (still "MX Documentation") and searched GitHub (0 results) and the web (only third-party wrappers). No change.
- Confidence is medium rather than high: 'MX' is a short, highly ambiguous token that
  collides badly with unrelated terms (Microsoft MXC, mcp-agent, etc.), so search
  recall for this vendor is genuinely weaker than for the others in the cluster. A
  first-party server could plausibly exist and be missed. A targeted fetch of
  docs.mx.com would be the cheapest way to firm this up.
- Not a broker and cannot place orders under any route. If a wrapper were built on the
  MX Platform API, it would be read-only financial data aggregation and enrichment.
- The `docs.mx.com/api-reference/platform-api/` URL returns a 308 redirect that was not followed, so the REST-API characterization still comes from search summaries plus MX's own product pages, not the API reference itself.
