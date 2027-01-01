---
name: Match-Trader (Match-Trade Technologies)
region: Global; vendor sells to brokers and prop firms (corporate customers only)
status: official
trading: true
server_type: remote
trading_via: official      # MCP for Traders
paper_mode: unknown        # demo vs live not stated
confirm_step: client-only  # the page puts the confirmation in the AI client; no server-side step described
auth: api-key              # Trader API bearer token
asset_classes: []          # instruments not stated
bracket_orders: yes  # open a trade with SL and TP
oco_close: unknown
cancel_replace: yes  # modify_pending_order
close_position: yes
trailing_stop: unknown
extended_hours: unknown
order_tools: [open_position, modify_position, close_position, create_pending_order, modify_pending_order, cancel_pending_order]
has_safety: true
source_url: https://match-trader.com/mcp-for-traders/
last_verified: 2027-01-01
confidence: high
---

# Match-Trader (Match-Trade Technologies)

## Overview

A platform vendor with two first-party hosted MCP products. **MCP for Traders** connects a trader's Match-Trader account to an AI assistant and can place orders. **MCP for Brokers** gives broker and prop firm staff AI access to Manager and Admin data and is read-only today. You can only use these through a broker or prop firm that runs Match-Trader, and the broker can switch trader API access off. A retail trader cannot sign up directly. Match-Trade's site says its products are for corporate and institutional customers only.

## How to connect

MCP for Traders has two servers: full access at `https://mcp.match-trader.com/mcp` and read-only at `https://mcp-read.match-trader.com/mcp` (no trading tools at all, whatever the token allows; per the docs it is listed in the Claude Connectors Directory and signs in through an OAuth window where you paste a Trader API token). The product page now links approved Match-Trader listings in both the ChatGPT and Claude directories. For the full-access server, create a named token in the API Access view for one trading account, pick function-group scopes and a validity of up to one year, then add the URL and an `Authorization: Bearer <token>` header to the AI app. Works with Claude, ChatGPT, Cursor and VS Code per the page.

Endpoint probe, 2026-12-12 (both servers): unauthenticated JSON-RPC `initialize` returns `401` with `www-authenticate: Bearer resource_metadata=...` and "Authorization header with a Trader API Bearer token is required". Live and gated.

MCP for Brokers: no endpoint published. Users contact sales, Match-Trade confirms environments and users, then issues personal access tokens (one per person, scoped to Manager, Admin or both). Needs existing Manager or Admin access.

## Trading scope

Traders: read account, ledger, symbols, candles, open and closed positions; trade open with SL and TP, adjust SL and TP, close in full or part, place, modify and cancel pending orders. The docs list 11 data tools on both servers (`get_account`, `get_platform_details`, `get_account_summary`, `get_portfolio_state`, `get_symbols`, `get_quotes`, `get_candles`, `list_positions`, `list_pending_orders`, `list_closed_positions`, `list_ledger`) and 6 trading tools on the full-access server only (`open_position`, `modify_position`, `close_position`, `create_pending_order`, `modify_pending_order`, `cancel_pending_order`). Match-Trader accounts only: not MT4 or MT5.

Brokers: accounts and balances, positions, orders, ledger, group and symbol config, sessions, market data, routing and risk rules. "Stage 2, Act" (group and leverage changes, routing updates) is listed as in development.

## Safety / guardrails

- Every account-changing action needs the trader's confirmation in their AI app. The page says the AI client shows the tool it intends to call and asks; no server-side confirm step is described, so treat your client's approval prompt as the gate. A read-only token, or the read-only server, is the enforced way to block trading.
- Tokens are bound to one account, revocable by trader, broker or Support, with per-token and per-user rate limits.
- MCP orders pass through the same validation, limits and audit trail as the Trader API; the token name appears in the close reason.
- Broker MCP runs with the permissions of the person who made the request and reads live data without copying it.

## Caveats

- Demo versus live is not stated for MCP for Traders.
- Broker docs sources conflict in press on read-only versus trade; the first-party broker page says read-only today.
- A press report says launch dates are 2026-10-05 (Brokers and Traders articles); Match-Trade's site shows 5 and 6 October news items.
- No pricing; "Contact sales".

## Sources

Re-read on 2027-01-01: the traders and brokers pages. The docs site and both endpoints were not reachable from the checking environment, so the full tool list and the read-only server rest on the 2026-12-12 read.

Read directly on 2026-12-12 (also unauthenticated initialize probes of both endpoints):

- <https://match-trader.com/mcp-for-traders/>
- <https://match-trader.com/mcp-for-brokers/>
- <https://match-trader.com/match-trader-brings-ai-assistants-directly-to-broker-data-via-model-context-protocol/>
- <https://app.theneo.io/match-trade/trader-api/mcp> (plus /introduction, /mcp/connect-claude, /mcp/read-only-connector)

Read directly on 2026-11-11:

- <https://match-trader.com/mcp-for-traders/>
- <https://match-trader.com/mcp-for-brokers/>
- <https://match-trader.com/match-trader-brings-ai-assistants-directly-to-broker-data-via-model-context-protocol/>
- <https://www.financemagnates.com/forex/match-trade-adds-retail-traders-to-mcp-after-brokers-and-prop-firms/> (press)
