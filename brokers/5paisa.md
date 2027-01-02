---
name: 5paisa
region: India
status: official
trading: true
server_type: local
trading_via: official
paper_mode: unknown
confirm_step: tool-flow    # Place_Order needs a current TOTP code; modify and cancel do not
auth: api-key              # XStream API credentials + TOTP
asset_classes: [stocks, futures, options]  # source: equity, derivatives, currency on NSE and BSE
bracket_orders: unknown
oco_close: no  # no such tool in the source
cancel_replace: yes  # Modify_Order and Cancel_Order
close_position: no  # no such tool in the source
trailing_stop: no  # fixed stop-loss price only
extended_hours: unknown
order_tools: [Place_Order, Modify_Order, Cancel_Order]
has_safety: true
source_url: https://github.com/5paisa/5Paisa_MCP
last_verified: 2027-01-02
confidence: medium
---

# 5paisa

## Overview

5paisa Capital announced "5paisa MCP" in June 2025 (community-forum post dated 2025-06-17, plus press releases): an AI trading assistant that runs through Claude Desktop on Windows, Mac and Linux and uses the 5paisa XStream APIs. The product page and setup guides are on 5paisa.com, and the source is at
[`5paisa/5Paisa_MCP`](https://github.com/5paisa/5Paisa_MCP) (v0.0.1, last commit 2025-07-03, no README or license file).

## How to connect

Follow the 5paisa setup guides for Windows, Mac or Linux (linked from the product page). The repo has setup scripts for Mac/Linux and Windows. It needs Node and Python, and reads your API credentials from a local `creds.json`.

Auth: 5paisa API credentials plus TOTP. The page says "TOTP and API keys stay on your device."

## Trading scope

Account details, live market data, order book, holdings, margin checks, P&L charts and backtests. Orders by natural language: the page's example is "Place a buy order for 11 shares of Bharat Syntech." The source registers 14 tools. Three change orders: `Place_Order` (market or limit, optional stop-loss price, intraday or delivery, NSE or BSE), `Modify_Order` and `Cancel_Order`.

## Safety / guardrails

Credentials stay local, API calls are encrypted, and the page says actions (orders, backtests, data pulls) are logged.

- **Placing an order needs a one-time code.** `Place_Order` takes a TOTP and refuses the order unless it matches the current one.
  The tool tells the AI to show you the order details and ask you for the code each time.
- **Changing or cancelling does not.** `Modify_Order` and `Cancel_Order` run at once, so an approved order can be altered without a new code.
- **The gate is only as private as your disk.** The TOTP secret, PIN and password sit in plain text in `creds.json`. An AI client that can
  read local files could generate the code itself.

## Caveats

- Local server; no endpoint to probe. We read the source and did not run it.
- The code has not changed since 2025-07-03 and carries no license. Review it yourself before giving it a funded account.
- The product page has only a 2026 copyright year; the 2025-06-17 date is from the forum announcement.

## Sources

Read 2027-01-02: the repo source, the product page and the forum announcement (setup guides not opened).

Checked directly on 2026-11-11:

- <https://github.com/5paisa/5Paisa_MCP> (2027-01-02)
- <https://5paisa.com/technology/mcp-ai-trading-assistant>
- <https://tradebetter.5paisa.com/t/introducing-5paisa-mcp-your-ai-companion-for-smarter-portfolio-management/310>
