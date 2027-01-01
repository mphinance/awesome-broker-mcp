---
name: OANDA
region: Global (US / UK / EU / APAC)
status: community
trading: true
server_type: local  # stdio, or a local HTTP server
trading_via: community     # florinel-chis/oanda-mcp and hvilleg-dev/OANDA-MCP
paper_mode: default        # both start on OANDA's practice environment
confirm_step: client-only  # env switches gate trading, no per-order confirmation
auth: api-key              # OANDA personal access token
asset_classes: [forex, cfds]   # whatever instruments the OANDA account has
bracket_orders: yes  # take profit and stop loss attached on order creation
oco_close: unknown
cancel_replace: yes  # replace_order, or order action modify
close_position: yes
trailing_stop: yes  # OANDA trailing stop attached to the order or trade
extended_hours: unknown
order_tools: [create_order, replace_order, cancel_order, close_trade, set_trade_orders, close_position]  # florinel-chis/oanda-mcp
has_safety: true
source_url: https://github.com/florinel-chis/oanda-mcp
last_verified: 2027-01-01
confidence: medium
---

# OANDA

## Overview

OANDA has **no official MCP server**: its developer portal lists REST, REST-V20, FIX, MT4 and
a Java SDK, with no mention of MCP or AI agents. Community servers exist, and two of them are
real MCP servers that can place orders.

> **Correction, 2027-01-01.** This page used to say that no MCP server could place an OANDA
> order, because the only order-capable project we had read at the time
> (`BJLG-92/oanda-mcp-server`) was a FastAPI REST app with no MCP layer. Reading the source
> of the two servers below shows that is no longer true.

| Repo | Tools | Orders | License | Last push |
|---|---|---|---|---|
| [`florinel-chis/oanda-mcp`](https://github.com/florinel-chis/oanda-mcp) | 22 read, 7 write | Only if `OANDA_MCP_ENABLE_TRADING` is set | MIT | 2026-07-17 |
| [`hvilleg-dev/OANDA-MCP`](https://github.com/hvilleg-dev/OANDA-MCP) | 7 tools, 37 actions | On by default on practice, off by default on live | GPL-3.0 | 2026-12-31 |
| [`aobathree/oanda-mcp`](https://github.com/aobathree/oanda-mcp) | 8 read | None, read-only by design | MIT | 2026-07-24 |

## How to connect

`florinel-chis/oanda-mcp`, read-only on a practice account (stdio, needs `uv`):

```json
{
  "mcpServers": {
    "oanda": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/florinel-chis/oanda-mcp", "oanda-mcp"],
      "env": { "OANDA_API_TOKEN": "your-token", "OANDA_ENV": "practice" }
    }
  }
}
```

`hvilleg-dev/OANDA-MCP` is a local FastAPI server (Python 3.11+ or Docker) that speaks MCP over
SSE at `http://localhost:8000/sse`; Claude Desktop reaches it through `mcp-remote`.
`aobathree/oanda-mcp` installs from a clone with `pip install -e .`, then
`claude mcp add oanda -- oanda-mcp`.

## Trading scope

- **florinel-chis:** `create_order` with take profit, stop loss or trailing stop attached,
  `replace_order`, `cancel_order`, `close_trade`, `set_trade_orders`, `close_position`, and the
  account setting `configure_account`.
- **hvilleg-dev:** the `order` tool places market, limit, stop and market-if-touched orders,
  and modifies and cancels them; `trade` and `position` close in full or part and change stop
  loss, take profit and trailing stop.
- Instruments are whatever the OANDA account offers (FX pairs; the READMEs also name CFDs,
  metals, energy and indices).

## Safety / guardrails

- **florinel-chis:** practice by default (`OANDA_ENV=live` to change). Write tools are not
  registered at all unless `OANDA_MCP_ENABLE_TRADING` is set. Once they are, nothing limits
  order size and there is no confirmation step. Its optional HTTP transport has no
  authentication and refuses a non-local address unless you pass `--allow-remote`.
- **hvilleg-dev (5.0.0):** practice by default, and a live account refuses new orders until
  `ALLOW_LIVE_TRADING=true`. Every new order is checked against a kill switch
  (`TRADING_ENABLED`), a maximum size (`MAX_UNITS_PER_ORDER`, 100,000 units by default), an
  optional instrument allowlist and 10 orders a minute. There is no confirmation step.
  **Closing trades or positions, cancelling orders and changing stops are never blocked**, even
  on a live account you left "read-only".
- Neither server asks a person to approve an order. Your MCP client's approval prompt is the
  last check.

## Caveats

- All of these are one-person projects, not endorsed by OANDA, and they hold an OANDA token
  that can trade. hvilleg-dev had 0 stars and florinel-chis 2 on 2026-11-11.
- **Do not run hvilleg-dev before 5.0.0** (2026-12-26). Its changelog says that release added
  client authentication, closed open cross-origin access, fixed a dashboard script injection
  and introduced the order limits above. Upgrading needs a new `OANDA_MCP_API_KEY`.
- `BJLG-92/oanda-mcp-server`, the REST app that only claimed to be MCP, could not be cloned on
  2027-01-01 (deleted or private). Ignore listings that still point to it.
- We read source and did not run any of these servers.

## Sources

Read on 2027-01-01:

- <https://developer.oanda.com/> (no MCP or AI agent mention)
- <https://github.com/florinel-chis/oanda-mcp> (README, `config.py`, tool registrations)
- <https://github.com/hvilleg-dev/OANDA-MCP> (README, changelog, `risk.py`, the MCP handler and order paths in `server.py`)
- <https://github.com/aobathree/oanda-mcp> (README, `server.py`)
