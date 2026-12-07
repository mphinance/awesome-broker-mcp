---
name: Vanguard
region: US
status: aggregator-only
trading: false
server_type: n/a  # no account route; advisor connector is remote, public data only
source_url: https://claude.com/marketplace/connectors/vanguard-advisor-tools
last_verified: 2026-12-07
---

# Vanguard

## Overview

**No MCP route to your Vanguard account.** Account access is only through aggregators.

**Changed since the last check:** Vanguard now has an **official** connector, "Vanguard
Advisor Tools" on the Claude marketplace (Anthropic verified, made by Vanguard, added
September 2026). It is not an account or trading route. The listing says it "is read-only
and exposes only publicly available US model data" and "does not access, return, or store
any client, account, or personally identifiable information", sign-in not required, one
tool: `get_model_portfolios` (model portfolio data such as expense ratios, asset class and
start date). Listed connector URL: `https://mcp.vanguard.com/advisors`. A POST
`initialize` to that URL from our machine returned a 302 to `vanguard.com/notfound.htm`
(not a JSON-RPC answer), and `https://mcp.vanguard.com/mcp` returned 404, so we could not
confirm the endpoint answers outside Claude. A doc page at
`advisors.vanguard.com/docs/vanguard-advisor-tools-mcp` exists but rendered no text for us.
No community GitHub server was found (`gh search repos "vanguard mcp"` returns only
unrelated repos).

## How to connect

Via [SnapTrade](../aggregators/snaptrade.md) (read-only) or [Truthifi](../aggregators/truthifi.md)
(read-only). No trading route exists through either.

## Trading scope

None available through any MCP path currently known.

## Caveats

- The aggregator route (SnapTrade, Truthifi) claims on this page still come from those
  vendors' pages (not re-opened 2026-12-07), not from Vanguard. Vanguard has no public
  retail API that we found. The advisor connector claims come from the Claude marketplace
  listing, not from a Vanguard page we could read.
- Trading: none through any known path.
