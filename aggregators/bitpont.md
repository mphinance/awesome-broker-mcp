---
name: Bitpont
region: Availability depends on jurisdiction and route provider
status: official
trading: true
server_type: remote
trading_via: official
paper_mode: unknown
confirm_step: tool-flow
auth: api-key
asset_classes: [crypto]
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [bitpont_executionSubmit]
has_safety: true
source_url: https://www.bitpont.com/help/ai-agents/connect-bitpont-mcp/
last_verified: 2026-12-27
confidence: medium
---

# Bitpont

## Overview

Bitpont aggregates on-chain quotes. Its hosted MCP server can also relay a wallet-authorized transaction for a specific execution ticket.

## How to connect

Follow the [connection guide](https://www.bitpont.com/help/ai-agents/connect-bitpont-mcp/) and add this remote Streamable HTTP endpoint:

```text
https://www.bitpont.com/api/v1/mcp
```

Public discovery works without a key. The auth field describes scoped partner keys. A private workspace is also available without a partner key. See [authentication and limits](https://www.bitpont.com/developers/authentication/).

## Trading scope

Use `bitpont_swapQuote` for EVM swap comparisons or `bitpont_bridgeQuote` for direct deBridge quotes. In the compact catalog, search for `bitpont_executionSubmit` with `bitpont_searchTools`, inspect its schema with `bitpont_getTool` and use `bitpont_callTool` for the selected capability. Submission requires an authorized signature or signed transaction matching the ticket.

## Safety

The owner signs locally. Check the network, recipient, fees, minimum output and expiry before signing. An API key alone cannot sign for the wallet. If submission times out, check the receipt before retrying. See the [execution and recovery guide](https://www.bitpont.com/developers/agent-execution/).

## Caveats

- Verified the hosted tool list and execution capability through discovery. No live order was submitted.
- The trading flag covers relay of authorized transactions. A quote alone cannot move funds. Route availability and provider fees can change.
- Paper trading and advanced order controls were not verified.
