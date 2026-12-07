---
name: Kalshi
region: US
status: official
trading: false
server_type: remote + local
source_url: https://docs.kalshi.com/getting_started/mcp
last_verified: 2026-12-07
confidence: high
---

# Kalshi

## Overview

**Changed since the last check:** Kalshi now runs an official hosted MCP connector, documented at
`docs.kalshi.com/getting_started/mcp` ("Connect to Kalshi with MCP", listed in `llms.txt`). It is
read-only for trading purposes: the docs say "The connector does not place or cancel orders,
transfer funds, or save trade drafts." The `trading: false` flag refers to that official server.
Anyone who wants an agent to place orders still needs a community server (see Caveats).

## How to connect

Remote MCP, Streamable HTTP:

```text
https://api.elections.kalshi.com/mcp
```

Public market data works with no account. Portfolio and price-alert tools need OAuth (sign in
to your primary Kalshi account and approve the scopes). Account access needs a client that
supports OAuth Client ID Metadata Documents or one already registered with Kalshi; dynamic
client registration is not advertised, and a Kalshi API key is not an OAuth client secret.
A ChatGPT plugin is also offered. A JSON-RPC `initialize` POST on 2026-12-07 returned 200 with
instructions text matching the docs; no tool was called and no auth was attempted.
The `claude mcp add` syntax for it was not run here.

## Trading scope

No trading. Tools (per the docs): prediction-market search, event odds, market, orderbook and
"market links" (you open the link and submit the order yourself on Kalshi); portfolio reads
(balance, positions, orders, fills, settlements); perps equivalents (markets, orderbook,
links, balance, positions, orders, fills, risk with leverage and estimated liquidation
prices); price alerts (get, create or replace, delete; 100-target limit); and
`submit_feedback`. Perps portfolio tools need an eligible perps account.

## Safety / guardrails

- Order placement, cancellation and transfers are not exposed at all, so there is no live-order
  risk from this server. The only write actions are price alerts (`write::mcp_alerts`) and the
  feedback note. Creating an alert can replace an existing target for the same market and direction.
- OAuth scopes: `read::mcp_portfolio`, `read::mcp_alerts`, `write::mcp_alerts`. Revoke under
  Kalshi Settings > Connected apps.
- Kalshi logs tool arguments, errors and usage (caller IP for anonymous requests, account and
  client identifiers when authenticated); keep personal information out of search terms.

## Caveats

- Community servers that CAN trade still exist and carry the usual risk of giving an
  individual's code a Kalshi API key plus an RSA private key. Most credible is
  9crusher/mcp-server-kalshi (33 stars, latest release v0.2.4 on 2026-08-23, last push
  2026-09-19, not archived). It targets the demo sandbox unless `KALSHI_ENV=prod`, and its
  order tools (`create_order`, `amend_order`) require `confirm=true`, otherwise they return a
  preview and place nothing (README; tool code was not re-read this round). Maintained by an
  individual with no Kalshi affiliation; the README makes no official claim. Other repos
  (alexandermazza/kalshi-trading-mcp 2 stars, last push 2026-02; yakub268/kalshi-mcp 1 star,
  push 2026-10; BrainDAO/mcp-kalshi 0 stars; IQAIcom/mcp-kalshi not re-checked) are
  hobby-grade.
- The `confirm=true` gate and demo default in the community server are the author's own
  choices, not exchange-enforced.
- Tool list is from Kalshi's docs page, not from an authenticated `tools/list`.

## Sources

Checked directly on 2026-12-07:

- <https://docs.kalshi.com/getting_started/mcp> (markdown export) and <https://docs.kalshi.com/llms.txt>
- `POST https://api.elections.kalshi.com/mcp` initialize
- <https://github.com/9crusher/mcp-server-kalshi> (README, releases, repo metadata)
