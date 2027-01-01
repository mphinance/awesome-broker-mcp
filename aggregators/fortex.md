---
name: Fortex 7 (Fortex)
region: Global; vendor sells to brokerages (no retail access)
status: official
trading: true
server_type: n/a
trading_via: official      # marketing claim only
paper_mode: unknown
confirm_step: unknown
auth: unknown              # nothing public
asset_classes: []
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://fortex.com/en/news/agentic-ai-trading-workflows-for-brokerages/
last_verified: 2027-01-01
confidence: low
---

# Fortex 7 (Fortex)

## Overview

Brokerage technology vendor. Fortex says Fortex 7 ships built-in MCP servers that extend its existing APIs, so agents such as Claude Code and Codex can reach brokerage systems without a FIX integration. Retail traders cannot connect directly: this is sold to brokerages ("Contact us to explore how Fortex 7 can be deployed within your brokerage").

## How to connect

Nothing public: no endpoint, docs, auth or install. Deployment is through Fortex.

## Trading scope

The 2026-08-05 Fortex post says agents can "connect AI models with accounts, positions, orders, and market data" and "execute trading actions through natural language commands". The 2026-07-01 post lists risk, liquidity monitoring, compliance and reporting uses and does not say whether agents can trade. Tools and platforms are not listed.

## Safety / guardrails

None described on either page; the 2026-07-01 post only says "securely".

## Caveats

- Marketing posts only. No independent evidence, nothing to probe, so `server_type` is `n/a` and confidence is low.
- A search result showed a page on `pepperstone04.fortex.com` that is a Fortex-hosted copy of the same post. It does not mention Pepperstone, so it is not evidence of a Pepperstone integration.

## Sources

Re-read on 2027-01-01 (both unchanged in substance, still no endpoint or docs):

- <https://fortex.com/en/news/fortex-7-ai-integration-for-brokerages/> (2026-07-01)
- <https://fortex.com/en/news/agentic-ai-trading-workflows-for-brokerages/> (2026-08-05)
