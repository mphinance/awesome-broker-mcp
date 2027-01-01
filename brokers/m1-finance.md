---
name: M1 Finance
region: US
status: none
trading: false
server_type: n/a
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: unknown              # no MCP server, no public API
asset_classes: []
bracket_orders: no  # no MCP server and no public API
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

# M1 Finance

## Overview

No MCP server exists for M1 Finance, and no route to trading via AI exists. A GitHub
search for '"m1 finance" mcp' returns 0 results. M1 has no public API at all (API
trackers list 0 public APIs, and OAuth access is not offered), so there is no
first-party surface for even a DIY wrapper. Read-only account data can be reached
through generic financial-aggregator MCP servers, but these cannot place trades.

## How to connect

Nothing to connect. See Overview — no MCP route was found.

## Trading scope

None.

## Caveats

- GitHub search for '"m1 finance" mcp' returned an explicit 0 results.
- No public API — unlike the other brokers here, M1 is not even a DIY-wrapper
  candidate without resorting to unofficial routes.
- AGGREGATOR ROUTE (read-only, cannot trade): Truthifi runs a real MCP server that
  connects via Plaid/Yodlee/Morningstar ByAllAccounts and explicitly lists M1 Finance;
  it states plainly that 'Claude cannot move money, place trades, or modify any
  account settings.' BankSync (mcp.banksync.io) similarly exposes read-only
  accounts/balances/holdings/transaction and historical trade data. Its page (2027-01-01) uses
  an `X-API-Key` header and also lists write tools, but for BankSync's own resources (feeds,
  tables, dashboards, automations), each needing a write permission.
- The BankSync per-institution pages are template-generated across many banks with no
  M1-specific integration detail — treat the M1 'support' claim as generic aggregator
  coverage, not a real M1 integration.
- mistermichaelll/m1financeR is an unofficial R package wrapping APEX Clearing's API
  (M1's clearing firm) — not an MCP server, and not a sanctioned route.

## Sources

Re-checked 2027-01-01: BankSync M1 page, Truthifi hub and Truthifi's [M1 page](https://truthifi.com/providermcps/m1-finance-mcp), which also says M1 has no official MCP server or public API. Web search found none. m1.com and the GitHub search were not reachable from our environment.

Re-checked 2026-12-12 (BankSync M1 page and Truthifi hub re-read; GitHub repo search for M1 Finance MCP returns 0).

Checked directly on 2026-11-11 (Truthifi hub lists M1 under Recently Added Providers and says read-only at the protocol level; BankSync page still carries the non-affiliation disclaimer). Earlier check 2026-10-12 (BankSync M1 page re-read: still generic, read-only data scopes incl. trade history, explicit non-affiliation disclaimer; GitHub repo searches for M1 Finance MCP still return 0; Truthifi hub still lists M1):

- <https://github.com/search?q=%22m1+finance%22+mcp&type=repositories>
- <https://banksync.io/agent/m1-finance-with-cline>
- <https://truthifi.com/connect-hubs/claude-finance>
