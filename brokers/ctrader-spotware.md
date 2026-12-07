---
name: cTrader (Spotware)
region: Global (Spotware, Cyprus — platform vendor used by many FX/CFD brokers)
status: official
trading: true
server_type: remote + local  # hosted for cTrader Web; local HTTP on 127.0.0.1:9876 for Windows/Mac
source_url: https://help.ctrader.com/ctrader-ai-agent-connect/
last_verified: 2026-12-07
confidence: high
---

# cTrader (Spotware)

## Overview

Spotware shipped "cTrader AI Agent Connect": two first-party MCP servers — a remote
one for cTrader Web and a local one for cTrader Windows/Mac. First-party docs
explicitly list Claude Code as a supported client and confirm the agent can place,
modify and close real orders. Per the FAQ, included with your cTrader account; you
only need a supported AI client. The Help Centre section was last modified 2026-11-05 and now documents
a "skills" package (`spotware/ctrader-skills`, last pushed 2026-11-30) for agents. This is the strongest
MCP route in the FX/CFD cluster.

## How to connect

```bash
Local (cTrader Windows/Mac): Settings → MCP Server, tick "Enable MCP server" (and "Allow trading via MCP" if you want orders), then add the HTTP server
{"mcpServers":{"ctrader":{"type":"http","url":"http://127.0.0.1:9876/mcp/"}}}   (cTrader must be running first).
Remote (cTrader Web): Settings → Remote MCP, copy the per-account configuration containing your bearer token and paste it, with the prompt from the setup page, into your agent.
Optional: npx skills add https://github.com/spotware/ctrader-skills --all --global
```

## Trading scope

Whatever your cTrader broker offers (FX, indices, commodities, crypto CFDs): market, limit, stop and
stop-limit orders, pending-order management, modify and close positions, plus account balance/equity/margin,
spot prices, historical candles and (per the product page) deals history. The local server adds chart,
indicator, workspace, Market Watch, price-alert, plugin and news control; the remote server covers trading,
account and market data only. Only one take-profit level per position is supported (FAQ).

## Safety / guardrails

- Local: separate "Allow trading via MCP" toggle and an optional "Require confirmation for trading
  operations" toggle in cTrader settings; authenticates via your logged-in cTrader session.
- Remote: per-account bearer token from cTrader Web, needs an active Web session; confirmation must be
  configured in your AI client (tool-call approval).
- cTrader's FAQ warns an agent can report success without a real tool call; verify in the platform.

## Caveats

- The remote endpoint URL is not public: the config (with your token) is generated inside cTrader Web, so
  it cannot be documented as a copy-paste URL here. The local endpoint is the fixed loopback URL above.
- Local server requires cTrader Windows/Mac to be running with "Enable MCP server"
  ticked; remote server requires cTrader Web.
- Spotware is a platform vendor, not a broker. Whether the MCP servers are enabled
  likely depends on your specific cTrader broker — the FAQ does not confirm universal
  broker availability.
- The earlier "free during beta" wording is gone from the current FAQ ("included with your cTrader account");
  pricing could still change.
- cTrader's own docs carry an explicit warning that "AI-generated actions may trigger
  real trades and result in losses."
- Community alternatives exist (e.g. akinabudu/ctrader-mcp-server, 14 stars) but are
  unnecessary now that a first-party route exists.

## Sources

Checked directly on 2026-12-07 (via the Help Centre llms-full.txt for the section, plus the product page):

- <https://help.ctrader.com/ctrader-ai-agent-connect/>
- <https://help.ctrader.com/ctrader-ai-agent-connect/faq/>
- <https://help.ctrader.com/ctrader-ai-agent-connect/remote-mcp/>
- <https://ctrader.com/mcp-server-for-trading>
- <https://help.ctrader.com/ctrader-ai-agent-connect/local-mcp/setup/>
- <https://help.ctrader.com/ctrader-ai-agent-connect/remote-mcp/setup/>
- <https://help.ctrader.com/ctrader-ai-agent-connect/llms-full.txt>
- <https://github.com/spotware/ctrader-skills>
- <https://mcp.spotware.com> (301 redirect only; no endpoint documented)
- (2026-07-16, not re-opened) <https://fxnewsgroup.com/forex-news/platforms/ctrader-launches-official-mcp-servers-for-ai-powered-trading/>
