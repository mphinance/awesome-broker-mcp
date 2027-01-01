---
name: Dhan
region: India
status: official
trading: true
server_type: remote
trading_via: official
paper_mode: unknown      # docs describe live accounts only; DhanHQ Sandbox use with MCP not stated
confirm_step: unknown    # docs say the assistant shows order details first; server enforcement not stated
auth: oauth              # Dhan sign-in in the browser, no static token
asset_classes: [stocks, futures, options]   # "equities and F&O"; orders route to NSE, BSE, MCX
bracket_orders: yes  # Super Orders carry a target and stop-loss
oco_close: unknown
cancel_replace: yes
close_position: unknown
trailing_stop: yes  # Super Orders list a trailing jump
extended_hours: unknown
order_tools: [trading_agent_tool]
has_safety: true
source_url: https://docs.dhanhq.co/markdown/mcp.md
last_verified: 2027-01-01
confidence: high
---

# Dhan

## Overview

Dhan (Raise Securities) runs a first-party hosted MCP server at `https://mcp.dhan.co/mcp`,
documented in the DhanHQ docs. It connects a live Dhan account to any MCP client. An earlier
version of this page could not read that documentation and relied on a secondary review.

## How to connect

Remote URL: `https://mcp.dhan.co/mcp`, OAuth through Dhan's browser sign-in. For Claude Code:

```bash
claude mcp add --transport http dhan https://mcp.dhan.co/mcp
```

The docs also give steps for the Claude app, ChatGPT, Codex, Cursor and OpenCode. You need an
active Dhan account with trading access. Live quotes and option chains need a Data API
subscription.

## Trading scope

Nine tools are named in the docs: `portfolio_agent_tool`, `orderbook_agent_tool`,
`tradebook_agent_tool`, `trading_agent_tool` (place, modify and cancel orders, including Super
Orders with target, stop-loss and trailing jump), `margin_agent_tool`,
`market_data_agent_tool`, `historical_data_agent_tool`, `alerts_agent_tool` and
`search_agent_tool`. Trading covers equities and F&O; requests route to NSE, BSE or MCX.

## Safety / guardrails

- The orders page says these are **real orders** on your live account, and that the assistant
  always shows the full order details before submitting and runs a pre-trade margin check by
  default. It does not say the server enforces a confirm step, so keep your client's approval
  prompt on.
- **Alerts can place orders later.** `alerts_agent_tool` creates a price or indicator alert with
  a linked order that fires automatically when the condition is met (equities and indices only).
- No paper or sandbox mode is described for the MCP server.

## Caveats

- Probe, 2026-12-12: an unauthenticated `initialize` POST returns `401`. We did not
  authenticate or list tools; the tool names are from the docs.
- The HTML docs pages render client-side; the `/markdown/` versions and
  `docs.dhanhq.co/llms.txt` are readable.
- Separate from the MCP: Dhan's official Agent Skills pack
  [`dhan-oss/dhanhq-skills`](https://github.com/dhan-oss/dhanhq-skills) can place live orders
  through the API and asks for confirmation by instruction only (last commit 2026-06-30).
- Community Dhan MCP servers also exist; this entry is about the dhan.co endpoint only.

## Sources

Checked directly on 2027-01-01 (endpoint probe 2026-12-12):

- <https://docs.dhanhq.co/markdown/mcp.md> and the `getting-started/` and `tools/` pages under
  `https://docs.dhanhq.co/markdown/mcp/`
- <https://mcp.dhan.co/mcp> (probe)
