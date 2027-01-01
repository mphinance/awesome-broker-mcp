---
name: Betterment
region: US
status: none
trading: false
server_type: n/a
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: unknown            # no server exists
asset_classes: []
bracket_orders: no  # no MCP server and no order-entry surface
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: none found
last_verified: 2027-01-01
confidence: high
---

# Betterment

## Overview

No MCP server exists for Betterment — official or community. A GitHub-wide search for
'betterment mcp' returns zero results, and Betterment's own GitHub org publishes only
unrelated Rails engineering tooling (delayed, webvalve). Betterment also has no public
developer API, so there is nothing for an MCP server to wrap; as a robo-advisor with
managed portfolios it exposes no order-entry surface to third parties in the first
place.

## How to connect

Nothing to connect. See Overview — no MCP route was found.

## Trading scope

None.

## Caveats

- FALSE POSITIVE: viasocket.com/mcp/betterment appears in search results as an 'MCP
  Server for Betterment'. Fetching it confirms it is an auto-generated SEO placeholder
  from viaSocket's standard template — no concrete Betterment actions are listed, no
  Betterment API docs are referenced, and the page prominently offers 'Request a new
  Action for Betterment'. It is not a working integration.
- Not a viable DIY-wrapper candidate: unlike Questrade, there is no public Betterment
  API to wrap.
- Truthifi, a read-only aggregator, says on its own page
  (<https://truthifi.com/providermcps/betterment-mcp>, read 2027-01-01) that it can connect a
  Betterment account over MCP through Plaid, Yodlee or ByAllAccounts, and that no official
  Betterment server is live. Not tested.
- Other third-party data route: Open Banking / account aggregators (Plaid, Tink,
  TrueLayer) or BankSync's generic MCP server, which would surface read-only balances
  and transactions for a connected account. That is an aggregator product, not a
  Betterment MCP server, and should not be listed as one.
- **Watch the advisor side.** Truthifi's page (updated 2026-12-31) says Betterment announced an MCP
  release for its **advisor** platform in September 2026 and that it is not live yet. We have not
  seen a Betterment page confirming it. It would serve advisors, not retail accounts.

## Sources

Re-checked 2027-01-01: the viasocket page (still a placeholder), the Truthifi Betterment page and a web search (no official or community server). betterment.com and the GitHub search were not reachable from our environment.

Re-checked 2026-12-12: the viasocket page (still a placeholder), the Truthifi Betterment page, a GitHub repository search for "betterment mcp" (0 results) and an MCP registry search for "betterment" (no results).

Checked directly on 2026-11-11 (viasocket page still a placeholder with "Request a new Action for Betterment"; viasocket llms.txt no longer lists it):

- <https://viasocket.com/mcp/betterment>
