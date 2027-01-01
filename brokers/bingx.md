---
name: BingX
region: Global
status: official
trading: true
server_type: n/a
trading_via: official    # first-party skills, no MCP server
paper_mode: available    # prod-vst simulated environment
confirm_step: client-only   # typed CONFIRM in prod-live is a skill instruction, not server-enforced
auth: api-key            # BINGX_API_KEY plus secret
asset_classes: [crypto, futures]   # spot, USDT-M perpetuals, coin-margined contracts
bracket_orders: partial  # swap orders can carry an attached stop-loss and take-profit
oco_close: partial  # spot OCO endpoints only
cancel_replace: yes  # swap amend, plus cancel-and-replace endpoints on swap and spot
close_position: partial  # futures only
trailing_stop: partial  # futures only
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://github.com/BingX-API/api-ai-skills
last_verified: 2027-01-01
confidence: medium
---

# BingX

## Overview

BingX publishes an official skills library for AI assistants under its API GitHub organization: `BingX-API/api-ai-skills` (21 stars on 2026-12-12, created 2026-03-06, last push 2026-12-29). 34 skill modules for Claude Code, Cursor, OpenClaw and others. No MCP server; the skills teach the agent to build signed BingX API requests. `package.json` declares MIT, but there is no license file.

## How to connect

```bash
/plugin marketplace add BingX-API/api-ai-skills
/plugin install bingx-ai-skills
```

or `npx skills add BingX-API/api-ai-skills`. Auth: `BINGX_API_KEY` and a secret from BingX API management. Market-data skills work without a key.

## Trading scope

USDT-M perpetuals, spot, coin-margined contracts, copy trading, account and wallet (deposit, withdraw and transfer records), sub-account and API-key management, WebSocket streams and a trading-plan generator. Recent additions include dual-currency investment (`wealth`) and publishing trading signals (`signal`).

The swap skill documents attached stop-loss and take-profit, order amend, trailing stops and close-position calls. The spot skill documents OCO orders and cancel-and-replace.

## Safety / guardrails

- Environments include `prod-vst`, simulated trading on `open-api-vst.bingx.com`, and `prod-live`.
- In `prod-live`, every write (orders, cancels, transfers) requires the user to type CONFIRM. The simulated environment does not.
- Keys are masked in output (first 5 and last 4 characters).

## Caveats

- Skills only; nothing to probe. Confirmation is a skill-level instruction, read from the README.
- BingX also offers CFDs; this entry covers the crypto exchange API only.

## Sources

Checked directly on 2027-01-01 (README, file tree, spot and swap `SKILL.md`):

- <https://github.com/BingX-API/api-ai-skills>
