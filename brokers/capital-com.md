---
name: Capital.com
region: Global CFD broker (MENA release 2026-06-08; availability by entity and region)
status: official
trading: true
server_type: local
trading_via: official
paper_mode: default      # CAP_ENV defaults to demo
confirm_step: tool-flow  # preview then execute with confirm=true, 2 min expiry; closes and cancels need only confirm=true
auth: api-key            # API key plus custom API password
asset_classes: [cfds, forex, crypto]   # CFD broker; forex, crypto, shares, commodities, indices
bracket_orders: yes  # stop and profit levels on the position or working-order preview
oco_close: unknown
cancel_replace: yes  # working-order update, preview then execute
close_position: yes  # cap_trade_positions_close, confirm=true but no preview
trailing_stop: yes  # trailing_stop flag sent to the broker
extended_hours: unknown
order_tools: [cap_trade_execute_position, cap_trade_execute_working_order, cap_trade_execute_working_order_update, cap_trade_positions_close, cap_trade_orders_cancel]
has_safety: true
source_url: https://github.com/capital-com-sv/capital-mcp
last_verified: 2027-01-01
confidence: high
---

# Capital.com

## Overview

Capital.com's open-source MCP server (MIT) for the Capital.com Public API. It runs on your machine and connects Claude Desktop, Claude Code, Cursor, Windsurf or Codex to a Capital.com account. It defaults to a demo account.

Official status, checked 2026-11-11: GitHub `capital-com-sv` is an Organization named "Capital.com" with blog `https://capital.com/`; the Capital.com product page and the MENA press release both describe the server as Capital.com's own.

## How to connect

Needs a Capital.com account with 2FA on, then Settings, API integrations, generate a key with a custom API password (shown once). Install by the repo's `capital-mcp.mcpb` bundle (Claude Desktop), the `install.sh` or `install.ps1` script (Python 3.10+, Git), or Docker. Environment variables include `CAP_ENV` (default `demo`), `CAP_API_KEY`, `CAP_IDENTIFIER`, `CAP_API_PASSWORD`.

Auth: API key plus API password, stored locally. Keys expire after one year by default. Capital.com does not offer read-only keys, so every key is trading-capable. Mobile is not supported.

## Trading scope

38 tools, counted from the `@mcp.tool` registrations in `capital_mcp/server.py` (v0.5.0): session, market data, account, trading, watchlists and streaming, plus 7 workflow prompts. Orders go through three previews (`cap_trade_preview_position`, `cap_trade_preview_working_order`, `cap_trade_preview_working_order_update`) and their matching `cap_trade_execute_*` tools, with stop loss, take profit, guaranteed stop and trailing stop as preview arguments. Working orders are limit or stop. `cap_trade_positions_close` closes a position and `cap_trade_orders_cancel` cancels a working order. Markets per the product page: forex, indices, commodities, shares and crypto CFDs. The README says crypto derivatives are not available to UK retail clients.

## Safety / guardrails

- Two-phase execution to open or amend: preview, then execute with the preview ID. **Closing a position and cancelling an order have no preview**, only the `confirm=true` argument, which the model supplies itself. Previews expire after two minutes. Market orders execute on confirm; limit and stop working orders fill automatically later with no second confirmation.
- The `confirm=true` requirement on execute can be switched off: `CAP_REQUIRE_EXPLICIT_CONFIRM` defaults to `true` (README). `CAP_DRY_RUN=true` blocks all executions.
- Config controls: `CAP_ALLOW_TRADING` (README says trading is on by default), market allowlist (`CAP_ALLOWED_EPICS`, default `ALL`), position and order size limits (default 1.0), 3 open positions and 20 orders a day by default. These do not change the API key's permissions.
- Switching to live means changing the environment setting and restarting.
- Execution-only; Capital.com disclaims liability for third-party AI behaviour.

## Caveats

- Repo: 10 stars (2026-12-12), last push 2026-10-02 (v0.5.0), not archived.
- The preview and confirm checks are in the server source, but trade enablement defaults to on, so check your config before going live.
- Several unrelated PyPI packages are named `capital-com-mcp-server`; they are not official. Use only the repo above.
- Region and eligibility are not defined on the product page. The press release (Capital Com MENA Securities Trading LLC) covers UAE and MENA clients.
- Minimum live deposit per the product page: 10 USD, EUR or GBP by card.

## Sources

Read on 2027-01-01 (repo cloned, `server.py`, `risk.py` and `config.py` read):

- <https://github.com/capital-com-sv/capital-mcp> (README and source)
- <https://capital.com/en-int/trading-platforms/ai-integration>
- <https://capital.com/en-ae/press/we-enable-mcp-server-plugin-giving-traders-real-time-account-access-from-within-their-ai-research-environments> (2026-06-08)
