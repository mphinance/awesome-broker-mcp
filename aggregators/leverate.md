---
name: Leverate
region: Global; vendor sells to CFD brokers and prop firms
status: official
trading: true
server_type: remote  # endpoint not published
trading_via: official      # MCP for Traders
paper_mode: available      # first-party blog: live or demo account
confirm_step: tool-flow    # two-phase, trader approves in AI app; enforcement point unstated
auth: api-key              # account-bound token, protocol not published
asset_classes: [cfds]      # vendor serves CFD brokers and prop firms
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://leverate.com/blog/mcp-for-traders-trade-by-chat-with-an-ai-trading-assistant/
last_verified: 2027-01-01
confidence: medium
---

# Leverate

## Overview

Broker-tech vendor with two MCP products. **MCP for Brokers** (July 2026) connects a firm's staff to its Leverate CRM, Broker Portal and trading platform data through Claude or ChatGPT, and is described as analytical, not for execution. **MCP for Traders** (announced 2026-09-16) connects one trading account to an AI assistant and can place orders after trader approval. Retail traders cannot connect directly: the feature ships switched off and the broker enables it per brand in the Broker Portal.

## How to connect

No endpoint or docs published. Leverate now markets both products as the "AI Connector" for Claude, ChatGPT and Gemini. Brokers: request a demo (first-party Spanish page says "free demo or contact the team") and connect once from Back Office settings. Traders: copy a prompt or configuration from the AI Connector section of the platform settings into the assistant (per the Leverate press release).

## Trading scope

Brokers: leads, KYC, deposits, desk activity, trades, reports, flow and exposure. Not read-only by explicit statement on the Leverate page, which only describes analytical uses; the July press says it excludes execution.

Traders: 15 tools, 10 for account and market data and 5 for trading functions. Live on Leverate's white-label platform and Client Portal. MT4 and MT5 versions "to follow". Works on a live or a demo account, per Leverate's own blog post (dated 2026-09-21); an earlier version of this page said live only.

## Safety / guardrails

- Orders are two-phase: the assistant restates instrument, direction, size, type, price, stops and margin effect and nothing executes until the trader approves in their AI app.
- Token is bound to one account and controlled by the trader.
- Broker controls: off by default, restrict by client group, trading terms, country or allowlist; AI orders logged in the CRM with a source flag; prop account orders pass through the same risk engine and daily loss limits.
- The assistant declines advice, recommendations and predictions.

## Caveats

- MCP for Traders details come from Leverate's blog post, a paid Leverate press release (FinanceWire, 2026-09-16) and press coverage. The product page `leverate.com/mcp-server/` covers only MCP for Brokers (`leverate.com/mcp` now redirects to the Spanish page).
- No tool names, endpoint or auth protocol published, so nothing was probed.
- A later Leverate release adding "Benchmarks" to MCP for Brokers was seen in a search result and not opened.

## Sources

Read directly on 2027-01-01:

- <https://leverate.com/blog/mcp-for-traders-trade-by-chat-with-an-ai-trading-assistant/> (demo or live, 15 tools of which 5 trade, two-phase approval, off by default per brand)
- <https://leverate.com/mcp-server/> (MCP for Brokers only)
- <https://leverate.com/ai-for-brokers/> (AI Connector, one version for traders and one for brokers; traders review, then confirm)

Read directly on 2026-11-11:

- <https://leverate.com/mcp>
- <https://www.finanzwire.com/press-release/leverate-launches-mcp-for-traders-to-connect-ai-assistants-with-trading-platforms-IC1DC4sZSVZ>
- <https://www.financemagnates.com/forex/technology/leverate-lets-brokers-clients-place-trades-by-chatting-with-chatgpt-or-claude/> (press)
