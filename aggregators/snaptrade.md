---
name: SnapTrade
region: US (broker coverage varies)
status: official
trading: true
server_type: remote
source_url: https://docs.snaptrade.com/docs/mcp-server
last_verified: 2026-12-07
---

# SnapTrade

## Overview

Hosted, official MCP aggregating multiple brokers. **As of the Dec 2026 docs there are two
servers**, one read-only and one that can trade. Our earlier entry (2026-07-16) recorded a
single read-only server (*"The MCP server is read-only..."*); the page now says SnapTrade
"hosts two MCP servers" and that the portfolio one "cannot place trades" while the trading one
"can place and cancel orders in accounts the user has approved for trading". That is why
`trading` flips from `false` to `true`.

| Server | URL | Access |
|---|---|---|
| Portfolio | `https://agent.snaptrade.com/mcp/portfolio` | Read-only account data, plus a one-time link to connect a new brokerage |
| Trading | `https://agent.snaptrade.com/mcp/trading` | Same data plus order preview, placement and cancellation |

`https://mcp.snaptrade.com/mcp` (the old URL) remains as an alias of the **portfolio**
server, so existing read-only connectors stay read-only.

## How to connect

**Claude**: Settings, Connectors, Add custom connector, paste the portfolio or trading URL.
**ChatGPT**: chatgpt.com/plugins, add custom MCP server, set authentication to OAuth, paste
the URL.

**Auth**: OAuth 2.0 authorization code + PKCE with Dynamic Client Registration (RFC 7591) and
token introspection (RFC 7662). Tokens are scoped `read` (portfolio) or `read` + `trade`
(trading, only if you approve it at the consent screen). Your SnapTrade `userId`/`userSecret`
and brokerage credentials never reach the assistant, and account numbers (including masked
ones) are stripped from MCP responses. Unauthenticated POST `initialize` returns 401 on all
three URLs, so they are live.

**Who it is for:** SnapTrade **Personal** users (individuals on a free SnapTrade Personal
account with at least one linked brokerage). It is not used with SnapTrade developer
(Commercial) API keys.

Broker coverage: the docs say "40+ financial institutions" and point to the Institution
Support guide (a Notion page that needs JavaScript and was not readable here). **Flagged as
unverified:** the commonly reported list (Robinhood, Schwab, Fidelity, Vanguard, E\*TRADE,
Alpaca, Tradier, Trading 212) does not trace to the MCP page. Per-broker trading support
varies and must be checked against that guide.

## Trading scope

**Portfolio server:** 18 recommended tools, all read-only: connections (2), account
information (accounts, details, balances, positions, balance history, orders v3, single order,
transactions), portfolio and income summaries, wealth rank, reference data, a supported-
brokerage list and `request_connection_link`.

**Trading server:** the same plus 3 tools: `Trading_previewSimpleOrder`,
`Trading_placeSimpleOrder`, `Trading_cancelOrder`. Securities: stocks and ETFs (fractional at
eligible brokerages), single-leg and multi-leg options, and futures and futures options on
tastytrade, subject to each brokerage and account. **Crypto orders are not available.**
Previews estimate cost for single-equity orders only; other orders get a "no quote" warning.
The docs say clients should discover the full list via `tools/list`, and legacy tool names
are still accepted, so these counts come from the docs' "recommended" list, not an
enumerated `tools/list`.

## Safety / guardrails

- `Trading_placeSimpleOrder` requires the `preview_token` (valid 5 minutes) from a preview of
  the same order, so an order cannot be placed without a matching preview.
- **The token does not prove a human saw it.** SnapTrade says so itself: the tool instructions
  tell the assistant to show the preview and wait for confirmation, "and that depends on the
  client following them". Treat it as draft-first by tool flow, not human-enforced.
- Tools carry read/write annotations: `Trading_placeSimpleOrder` and `Trading_cancelOrder`
  are `destructiveHint: true`; preview is `readOnlyHint: true`.
- Trading needs trading access enabled on your SnapTrade account and a brokerage connection
  with trade access. "Trading access is not yet available for every account"; when it is off
  the consent screen grants read only.
- Neither server can move money or change account settings. Revoke any time under SnapTrade
  Settings, Connected apps; that invalidates the token immediately.

## Caveats

- Read from SnapTrade's docs page and its Markdown copy; neither server was authenticated or
  exercised.
- The 40+ institution list and which brokers allow trading were not verified (see above).
- SnapTrade's MCP is separate from the SnapTrade REST API, where OAuth apps request a beta
  `trade` scope; do not conflate the two.
- DIY alternative: [`dangelov/mcp-snaptrade`](https://github.com/dangelov/mcp-snaptrade),
  community, last pushed 2025-05-21, not archived, 26 stars; code not reviewed, listed for
  reference only.

## Sources

Checked directly on 2026-12-07:

- <https://docs.snaptrade.com/docs/mcp-server> (and its `.md` copy)
- <https://docs.snaptrade.com/llms.txt>
- <https://docs.snaptrade.com/docs/personal-vs-commercial.md>
- <https://docs.snaptrade.com/docs/trading-with-snaptrade.md>
- <https://agent.snaptrade.com/mcp/portfolio>, <https://agent.snaptrade.com/mcp/trading> (401 without token)
- GitHub: `gh repo view dangelov/mcp-snaptrade`
