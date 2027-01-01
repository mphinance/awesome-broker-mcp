---
name: cTrader (Spotware)
region: Global (Spotware, Cyprus — platform vendor used by many FX/CFD brokers)
status: official
trading: true
server_type: remote + local  # remote hosted for cTrader Web; local stdio for cTrader Windows/Mac
trading_via: official
paper_mode: available   # demo or live depends on the cTrader account you connect
confirm_step: client-only   # local server has an optional in-app confirmation setting; remote has none
auth: api-key            # trading on remote needs a per-account bearer token (OAuth sign-in is read-only); local uses the active cTrader session
asset_classes: [forex, cfds]   # FX, indices, commodities, crypto CFDs, broker-dependent
bracket_orders: yes  # one stop loss and one take profit per order
oco_close: unknown
cancel_replace: yes  # amend_order
close_position: yes
trailing_stop: partial  # remote amend_position only, per Spotware's skills repo; help centre says unavailable
extended_hours: unknown
order_tools: [create_order, place_market_order, place_limit_order, place_stop_order, place_stop_limit_order, amend_order, cancel_order, cancel_all_pending_orders, amend_position, close_position, close_position_partial, close_all_positions]  # create_order is remote only; place_*, *_partial and *_all* are local only
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://help.ctrader.com/ctrader-ai-agent-connect/
last_verified: 2027-01-01
confidence: high
---

# cTrader (Spotware)

## Overview

Spotware shipped "cTrader AI Agent Connect": two first-party MCP servers — a remote
one for cTrader Web and a local one for cTrader Windows/Mac. First-party docs
explicitly list Claude Code as a supported client and confirm the agent can place,
modify and close real orders. Free and included with a cTrader account.
This is the strongest MCP route in the FX/CFD cluster.

## How to connect

| Route | Address | Sign-in | Can trade |
|---|---|---|---|
| Remote, token | Config copied from cTrader Web, Settings → Remote MCP | Per-account bearer token | ✅ Yes |
| Remote, OAuth (Claude.ai, ChatGPT, GitHub Copilot) | `https://mcp.ctrader.com/mcp` | cTrader OAuth | 👁️ No, read-only plus order-form links |
| Local (cTrader Windows/Mac) | `http://127.0.0.1:9876/mcp/`, after Settings → MCP Server → "Enable MCP server" | Active cTrader session | ✅ Yes, if "Allow trading via MCP" is ticked |

For the two trading routes, paste the config into your agent and it writes its own MCP config.

**Agent plugin.** [`spotware/ctrader-agent-plugin`](https://github.com/spotware/ctrader-agent-plugin)
(v0.1.5, 2026-12-21) packages the read-only OAuth connection for ChatGPT, Codex, Claude Code,
GitHub Copilot CLI, Antigravity, Grok Build, Kiro and Gemini CLI. It creates links to cTrader
order forms and you confirm every order in cTrader yourself. For Claude Code:

```bash
claude plugin marketplace add spotware/ctrader-agent-plugin
claude plugin install ctrader@ctrader-agent-plugin
```

## Trading scope

Whatever your cTrader broker offers (FX, indices, commodities, crypto CFDs): place
market, limit, stop and stop-limit orders, manage pending orders, modify and close positions, plus account data and
market analysis. Local server adds chart and workspace control, indicators, desktop plugins, news and price alerts.
Its settings have separate **Allow trading via MCP** and **Require confirmation for trading operations** boxes.

## Caveats

- **The public URL does not trade.** Adding `https://mcp.ctrader.com/mcp` with OAuth gives
  read-only access; placing orders on the remote server needs the per-account token config
  generated in cTrader Web.
- cTrader's sources disagree on trailing stops: the help centre says they are unavailable
  through either MCP server, while Spotware's skills repo sets one with `trailingStopLoss`
  on the remote `amend_position`. Check the position in cTrader.
- Local server requires cTrader Windows/Mac to be running with "Enable MCP server"
  ticked; remote server requires cTrader Web.
- Spotware is a platform vendor, not a broker. Whether the MCP servers are enabled
  likely depends on your specific cTrader broker — the FAQ does not confirm universal
  broker availability.
- cTrader's own docs carry an explicit warning that "AI-generated actions may trigger
  real trades and result in losses."
- Per the FAQ, the local server uses your active cTrader Windows/Mac session; the remote
  server uses a per-account bearer token issued from cTrader Web (re-issue it when the
  session expires). Supported clients named: Claude.ai, Claude Code, ChatGPT, Codex, Cursor,
  Windsurf, Gemini CLI and GitHub Copilot. You can require confirmation for trading operations in the local
  server settings or in your AI client. Each position supports only one take-profit level,
  and the FAQ warns an agent may misreport success, so verify in cTrader.
- Help Centre now publishes `https://help.ctrader.com/llms.txt`, with a per-section full text
  at `https://help.ctrader.com/ctrader-ai-agent-connect/llms-full.txt`.
- Community alternatives exist (e.g. akinabudu/ctrader-mcp-server, 14 stars) but are
  unnecessary now that a first-party route exists.

## Skills repo

**[spotware/ctrader-skills](https://github.com/spotware/ctrader-skills)** is first-party (Spotware's org): agent skills that teach an AI agent to drive the cTrader MCP servers correctly (units and encoding, workflows, named patterns for multi-step operations, five stdlib Python helper scripts). It is not an MCP server. 14 stars, last push 2026-11-30, not archived, proprietary license (Spotware EULA; read it before reuse). 2 `SKILL.md` files (`ctrader-cli`, `ctrader-mcp-servers`). Install with `npx skills add spotware/ctrader-skills` or as a Claude Code plugin. Source read 2027-01-01.

Community: **[nawesan12/ctrader-mcp](https://github.com/nawesan12/ctrader-mcp)** (README read 2026-11-11, in Spanish; 0 stars, last push 2026-10-22, **no license**). A remote HTTP MCP server over the cTrader Open API, aimed at a **demo** account. It places market and limit orders, amends and closes positions. Guardrails per the README: SL and TP are mandatory, every order needs a written thesis, order size is computed server-side from a risk engine, `preview_order` shows size and risk without sending anything, and an amend can never increase size or risk. The README says integration against a real demo account was still being verified. **Caution:** needs your cTrader Open API client secret and access and refresh tokens, and it is a zero-star, unlicensed, single-author repo. The first-party route above is the better choice.

## Sources

Read on 2027-01-01:

- <https://help.ctrader.com/ctrader-ai-agent-connect/>
- <https://help.ctrader.com/ctrader-ai-agent-connect/faq/>
- <https://help.ctrader.com/ctrader-ai-agent-connect/llms-full.txt> (remote, local and plugin setup, trading pages)
- <https://github.com/spotware/ctrader-skills> (tool names and trading-profile rules)
- <https://github.com/spotware/ctrader-agent-plugin>

Checked directly on 2026-07-16:

- <https://help.ctrader.com/ctrader-ai-agent-connect/>
- <https://help.ctrader.com/ctrader-ai-agent-connect/faq/>
- <https://help.ctrader.com/ctrader-ai-agent-connect/remote-mcp/>
- <https://ctrader.com/mcp-server-for-trading>
- <https://mcp.spotware.com>
- <https://fxnewsgroup.com/forex-news/platforms/ctrader-launches-official-mcp-servers-for-ai-powered-trading/>
