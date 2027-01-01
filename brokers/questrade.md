---
name: Questrade
region: Canada
status: official + community
trading: draft-only        # every order change is approved in the Questrade app
server_type: remote + local  # official hosted; community servers run locally
trading_via: official
paper_mode: unknown        # no paper or demo mode mentioned on the page read
confirm_step: human-in-app # Push Approval in the Questrade app
auth: oauth                # Questrade sign-in; 401 points to protected-resource metadata
asset_classes: [stocks, etfs, options]
bracket_orders: no  # documented order parameters have no attached take-profit or stop
oco_close: no
cancel_replace: yes  # create_order_instruction, operation parameter
close_position: partial  # only as a flow action (closePosition, sell only)
trailing_stop: no  # market, limit, stop and stoplimit only
extended_hours: partial  # limit orders on eligible US stocks and ETFs; some options on GTEM
order_tools: [create_order_instruction, create_option_instruction, create_flow, update_flow_status]
has_safety: true
source_url: https://www.questrade.com/learning/using-questrade/questrade-mcp-technical-reference
last_verified: 2027-01-01
confidence: high
---

# Questrade

> ✅ **Questrade has an official MCP server, and it cannot place an order on its own.** The agent sends
> the order to your phone. Nothing happens until you approve it in the Questrade app.

## Overview

Questrade runs an **official, hosted MCP server** with 33 tools: accounts, market data, watchlists, equity
and option orders, custom indexes, a balance-sheet view and "Flows" (plain-language rules that run when
conditions are met). Independent community servers also exist. Every MCP server we verified among
them is read-only.

## How to connect

```bash
claude mcp add --transport http questrade https://mcp.questrade.com/v1/brokerage/mcp
```

Then run `/mcp`, select questrade and log in. Claude on web or desktop adds the same address as a custom
connector with the client secret left blank. ChatGPT needs Developer mode. Codex CLI, Cursor and VS Code are also
documented. Changing anything needs version 2.0.0 or later of the Questrade app on an enrolled device.

## Trading scope

- **Stocks and ETFs:** `create_order_instruction` creates, modifies or cancels market, limit, stop and
  stop-limit orders. Fractional quantities work only on eligible securities, as Day market orders.
- **Options:** single-leg only, through `preview_option_instruction` and `create_option_instruction`.
  The account must be approved for options.
- **Extended hours:** `GTEM` (pre-market and post-market) and `overnight` (8 PM to 2 AM ET, Sunday to
  Thursday) take limit orders on eligible US-listed stocks and ETFs. Options can use `GTEM`, not `overnight`.
- **Flows:** `create_flow` can set up rules that place market or limit orders, up to $250,000 each and 50 runs a day.
- **Custom indexes** are saved as drafts only; those tools do not open accounts, add funds or trade.

## Safety / guardrails

- **A person approves on a separate device.** Tools that create, modify or cancel something send a Push Approval
  to your phone. Decline it or let it expire and nothing changes. With no enrolled device, the call fails.
- **Flows cannot bypass that.** Their only execution mode is `MANUAL_APPROVAL`, so each order a flow places
  waits for your approval too. New flows start paused.
- `get_instruction` reports the outcome: pending, executing, succeeded, failed, denied or expired.
- Rate limits per user: 50 reads a minute, 20 changes a minute.

## Caveats

- Order tools are refused from 2:00 AM to 3:45 AM ET every day. **A request sent before 2:00 AM and
  approved afterward still executes.**
- Changing the duration of a `GTEM` or `overnight` order means cancelling it and placing a new one.
- The tools you see depend on your account and on a gradual rollout. The page says 33 tools; we counted 32 names on it.
- The page marks each tool as needing approval or read-only, but those marks were not in the copy we read. We did
  not confirm them tool by tool, including whether `update_flow_status` needs approval.
- We read the documentation only. We did not sign in or call a tool.

## Community servers

All are unofficial, hold a Questrade refresh token, and are harder to justify now that the official server exists.

- [`zachmelin/QuestradeMCP`](https://github.com/zachmelin/QuestradeMCP) (`npx questrade-mcp-server`): read-only accounts, positions,
  balances, orders, quotes and candles. 6 stars, latest release v0.0.13 (2026-06-10).
- [`Mathuran/questrade-mcp`](https://github.com/mathuran/questrade-mcp): Deno/TypeScript. It contains `place_order` and
  `cancel_order`, but they are disabled; do not describe it as trading-capable.
- Questrade refresh tokens are single-use. A token consumed by another process forces you to
  generate a new one by hand.

## More community repos (checked 2026-11-11)

READMEs read 2026-11-11; stars and last push as of that date. All hold a Questrade refresh token. Tiny, unvetted; we read READMEs, not source.

- [`agustinsacco/questrade-mcp`](https://github.com/agustinsacco/questrade-mcp): TypeScript, **read-only by design** ("no tool places, changes or cancels orders"). 19 tools covering balances, positions, activities, executions, orders, option chains with Greeks, candles, plus technical analysis and portfolio reports. Ships 1 `SKILL.md`. 0 stars, last push 2026-11-08, MIT.
- [`DrWheelicus/questrade-mcp-server`](https://github.com/DrWheelicus/questrade-mcp-server): Node 22+, 8 tools (portfolio, positions, balances, quotes, price history, order history, account activity). No order-placement tool is listed. 1 star, latest v0.3.3, last push 2026-12-23, proprietary license (not open source).
- [`agrigoryan/questrade-cli`](https://github.com/agrigoryan/questrade-cli): JSON-first CLI claiming "full Questrade v1 API coverage (accounts, markets, symbols, orders)" built on its own `questrade-api` package. The README documents `orders create`, `update` and `cancel` commands, so this CLI can trade; no guardrails documented. 1 star, last push 2026-02-12, MIT.
- [`harinivenkat02/QuestradeMCP`](https://github.com/harinivenkat02/QuestradeMCP): README is a copy of `zachmelin/QuestradeMCP` (its badges still point there); treat as a duplicate. 0 stars, MIT.
- [`m-turnergane/qte-mcp-trading-engine`](https://github.com/m-turnergane/qte-mcp-trading-engine): "Questrade MCP Trading Engine", a Python trading-engine monorepo, not a plain MCP server. Broker adapter disabled by default (`BROKER_DISABLED=true`), no live orders in its current milestone, and its later work pivoted to IBKR shadow trading. 0 stars, last push 2026-09-09, no license file.
- Not a server: `ParthrajVeluri/questrade_agent` is a voice-command LangGraph prototype that submits only paper orders (0 stars, MIT). `Faraz9877/questrader-oauth`, `IIReDeeMeRII/questrade-mcp`, `BertPlank/questrade-mcp` and `e88z4/questrade-mcp` are empty or near-empty.


## Sources

Read 2027-01-01: Questrade's [MCP Technical Reference](https://www.questrade.com/learning/using-questrade/questrade-mcp-technical-reference), from a copy saved in a browser that day because the site blocks automated requests. Also zachmelin (still v0.0.13), Mathuran, DrWheelicus and agustinsacco source, and the agrigoryan README.

Re-checked 2026-12-12: zachmelin, Mathuran and DrWheelicus READMEs (all still read-only; DrWheelicus lists the same 8 tools).

Checked directly on 2026-11-11: READMEs and repo metadata of the repos in the section above via the GitHub API, plus `gh search repos` for "questrade" with mcp, skills, agent and cli.

Checked directly on 2026-07-16:

- <https://github.com/zachmelin/QuestradeMCP>
- <https://github.com/mathuran/questrade-mcp>
- <https://www.pulsemcp.com/servers/gh-mathuran-questrade>
