---
name: MetaTrader 5 (MetaQuotes)
region: Global; MT5 is vendor software, access via your broker's MT5 account
status: official
trading: true
server_type: remote + local  # terminal and MetaEditor servers on localhost; marketdata server hosted
trading_via: official      # MT5 terminal / MetaEditor MCP
paper_mode: unknown
confirm_step: unknown      # built-in Assistant has a confirm setting; nothing stated for external agents
auth: api-key              # bearer token generated in the terminal for external agents
asset_classes: []          # instruments not stated
bracket_orders: yes  # trade_send_market_order takes optional stop loss and take profit
oco_close: unknown
cancel_replace: partial  # trade_modify_sl_tp changes only SL/TP on a pending order
close_position: yes
trailing_stop: unknown
extended_hours: unknown
order_tools: [trade_send_market_order, trade_send_pending_order, trade_modify_sl_tp, trade_close_single_position, trade_close_by_position, trade_delete_order]
has_safety: true
source_url: https://www.metatrader5.com/en/terminal/help/mcp_and_ai
last_verified: 2027-01-01
confidence: medium
---

# MetaTrader 5 (MetaQuotes)

## Overview

MetaQuotes added native MCP and an AI Assistant to the MT5 desktop terminal and MetaEditor. The first-party help page says MT5 and MetaEditor act as MCP hosts and MetaEditor includes MCP servers, so agents such as Claude Code or Codex can work with market and account data, charts, trade history, Expert Advisors and the Strategy Tester. It is platform software, not a broker server, and runs in the desktop terminal.

## How to connect

For an external agent, open Tools > Options > MCP, turn on "Enable internal server" and generate an API key (bearer token). There are three HTTP MCP servers: `terminal` (e.g. `http://127.0.0.1:22346/mcp`), `metaeditor` (e.g. `http://127.0.0.1:22345/mcp`) and `marketdata` (`https://www.metatrader.com/mcp`). The Copy button emits ready-made Claude Code and Codex config. The built-in assistant needs an MQL5.community sign-in, uses a free MQL5 lite model by default and can be pointed at OpenAI, Anthropic or Google models.

## Trading scope

The page lists opening and modifying positions as tasks, with example prompts for a market order and for changing SL and TP, plus chart and Market Watch management, EA backtesting and optimization, and creating indicators and EAs. The capabilities page names the trade tools: `trade_send_market_order` (optional SL and TP), `trade_send_pending_order`, `trade_modify_sl_tp`, `trade_close_single_position`, `trade_close_by_position` and `trade_delete_order`. Release notes for build 6380 (2026-12-03) add over 40 tools (MQL5 services, chart objects and templates, market depth, margin and order pre-checks that send no trade request, alerts, news); the capabilities page does not list these yet. Build 6410 (2026-12-10) has no MCP changes. Release notes for build 6230 (2026-09-24) add tools for EA test setup, running and removing programs on charts and the Economic Calendar.

## Safety / guardrails

- The AI Assistant's "Trading" setting lets the agent execute trades, request explicit confirmation, or not trade at all; web and shell access can be restricted too. The page does not say this setting also binds external agents connected to the MCP server, and does not state its default.
- The page says to review proposed actions before execution but does not say confirmation is enforced.
- MetaQuotes disclaims responsibility; the user is solely responsible for AI-assisted actions.

## Caveats

- Which build introduced MCP is unclear: release notes list the native MCP under build 6060; a trade press piece says the beta build 6030 (2026-07-16) adopted MCP. Not reconciled.
- Whether trading via MCP is on by default is not documented on the pages read.
- The broker must permit the connection; brokers can also disable features. Not verified.
- Community alternative: an MQL5 article by Muhammad Minhas Qamar (2026-04-30) at `mql5.com/en/articles/21905` ships a Python stdio server of 14 tools on the `MetaTrader5` package (Windows only, `create_order` and `close_position` can trade, no repository or licence, "all rights reserved by MetaQuotes"). It is not MetaQuotes' own product.
- See also `docs/skills/metatrader.md` for the agent skill side.

## Sources

Read directly on 2027-01-01:

- <https://www.metatrader5.com/en/terminal/help/mcp_and_ai>
- <https://www.metatrader5.com/en/terminal/help/mcp_and_ai/configuration>
- <https://www.metatrader5.com/en/terminal/help/mcp_and_ai/capabilities>
- <https://www.metatrader5.com/en/releasenotes> and <https://www.metatrader5.com/en/releasenotes/terminal/2492> (build 6380)
- <https://www.metatrader5.com/en/releasenotes/terminal/2470> (build 6230)

Read directly on 2026-11-11:

- <https://www.metatrader5.com/en/terminal/help/mcp_and_ai>
- <https://www.metatrader5.com/en/releasenotes/terminal/2470> (build 6230)
- <https://www.mql5.com/en/articles/21905>
- <https://www.financemagnates.com/forex/metatrader-5-beta-adds-native-ai-agents-and-mcp-support-identity-and-broker-tools-also-get-an-overhaul/> (press)
