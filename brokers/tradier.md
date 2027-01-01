---
name: Tradier
region: US
status: official
trading: true
server_type: remote
trading_via: official
paper_mode: available       # PAPER_TRADING header with a paper token
confirm_step: client-only   # orders execute directly from the tool call
auth: api-key               # personal access token header
asset_classes: [stocks, options]
bracket_orders: yes  # place_oto_order and place_otoco_order
oco_close: yes  # place_oco_order
cancel_replace: no  # cancel_order only; no modify tool in the list
close_position: no  # no close or flatten tool in the list
trailing_stop: no  # order types are market, limit, stop, stop_limit
extended_hours: partial  # duration pre or post on single equity and option orders
order_tools: [place_equity_order, place_option_order, place_multileg_option_order, place_oco_order, place_oto_order, place_otoco_order, cancel_order]
has_safety: true
source_url: https://docs.tradier.com/brokerage-api/using-ai/tradier-mcp
context7_id: /websites/tradier  # official Tradier API docs; resolved 2026-12-09
last_verified: 2027-01-01
---

# Tradier

## Overview

Tradier's first-party, hosted MCP server — fully production, not a beta/preview.
Separate live and paper-trading tokens so you can test against a sandbox before
going live.

## How to connect

Hosted endpoint: `https://mcp.tradier.com/mcp`

**Claude web/desktop**: Settings → Connectors → Add custom connector.

**Claude Code**:
```
claude mcp add --transport http tradier https://mcp.tradier.com/mcp \
  --header "API_KEY: your_api_key_here" \
  --header "PAPER_TRADING: false"
```

Generate the API token at `https://web.tradier.com/user/api` (requires a Tradier
Brokerage account). Set `PAPER_TRADING: true` with a paper token to simulate first.

The current public docs no longer print the endpoint URL or the `API_KEY` header: the
connect page sends you to the login-gated AI Agents page in your Tradier dashboard. Treat
the command above as carried over from the old docs and check that page first.

## Trading scope

21 tools, listed by the server itself (unauthenticated `tools/list`, 2026-12-12). **8 write,
13 read.** The docs page counts 22, adding `search_tradier_docs` (built-in API
documentation search), which the unauthenticated list does not include.

- Write: `place_equity_order`, `place_option_order`, `place_multileg_option_order`,
  `place_oco_order`, `place_oto_order`, `place_otoco_order`, `cancel_order`,
  `add_to_watchlist`.
- Read: `get_user_profile`, `get_market_quotes`, `get_watchlists`, `get_account_balances`,
  `get_gainloss`, `get_orders`, `get_account_history`, `get_positions`,
  `get_market_calendar`, `get_account_historical_balances`, `get_historical_data`,
  `get_options_chain`, `get_company_profile`.

Order types on the single-order tools are market, limit, stop and stop-limit, with duration `day`,
`gtc`, `pre` or `post`. Multi-leg orders take 2 to 4 legs, `day` or `gtc` only. There is no modify,
close-position or trailing-stop tool.

## Safety / guardrails

None documented at the platform level — no per-trade approval step is mentioned in
Tradier's own docs; orders execute directly through the tool call. Paper trading
(`PAPER_TRADING: true`) is the recommended way to test before flipping to live.
Any "per-trade approval" behavior is a property of your client/agent setup, not
something Tradier enforces server-side.

## Caveats

- The docs page (re-read 2027-01-01) lists every tool's parameters and the `PAPER_TRADING` true/false
  switch. It warns that all parameters are typed as strings and that several fields marked required are
  really optional. `docs.tradier.com/llms.txt` now redirects to a shorter index at
  `/brokerage-api/llms.txt`.
- The order tools' documented parameters have no preview or confirm parameter. The REST API docs
  advertise order preview, but the MCP tool list has no preview tool.
- From the REST API overview (not MCP-specific): a personal token is full account access and
  does not expire until you regenerate it, and order placement can return 200 even when a
  downstream system rejects the order, so check order status.
- Last endpoint probe 2026-12-12: unauthenticated `initialize` to `https://mcp.tradier.com/mcp`
  answered 200 (`serverInfo` name `tradier`, version `0.0.1`). Nothing was called with a token.
- Earlier first-party pages, last read 2026-11-11: the product page
  <https://tradier.com/individuals/mcp-server> and the support article
  <https://support.tradier.com/kb/guide/en/tradiers-mcp-server-eoA0tv3GlS/Steps/4946334>
  (fully hosted, revocable personal access token, paper trading with every account, and
  "Use order confirmations and review processes for critical trades").
- Some LLM platforms require a paid tier to use custom MCP connectors at all — noted
  directly in Tradier's docs, not specific to Tradier.

## Community repos (not endorsed by Tradier)

READMEs read 2026-11-11; stars and pushes from the GitHub API the same day. Source code was not read. Both are tiny and neither is needed now that Tradier hosts its own server.

- **[fi222/tradier-mcp](https://github.com/fi222/tradier-mcp)** (local Node; 0 stars, last push 2026-04-27, **no license**). **Can place orders:** the README lists 10 tools, including `place_equity_order` (POST) and `cancel_order` (DELETE), plus balances, positions, orders, gain/loss, quotes and option chains. Defaults to `TRADIER_ENV=sandbox`; you must set `live` to trade real money. No confirmation step is described. The README has a hard-coded personal home path and a "via Railway" description, so it reads like a personal setup that was pushed public. Handles your Tradier token and account id.
- **[pipeworx-io/mcp-tradier](https://github.com/pipeworx-io/mcp-tradier)** (MIT; 0 stars, last push 2026-11-09). **Read-only market data**: three tools (`tradier_quote`, `tradier_option_expirations`, `tradier_option_chain`). It is a thin pack on the third-party **Pipeworx gateway** (`gateway.pipeworx.io`), and the README says it is unofficial. Each call takes your Tradier token as an `_apiKey` argument, so your token transits Pipeworx's servers, not just Tradier's. The endpoint also lists about 30 shared gateway meta-tools alongside the three Tradier ones. **Caution:** sending a brokerage token through an unvetted gateway is the main risk; use a sandbox or market-data-only token if you try it.
