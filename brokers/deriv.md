---
name: Deriv
region: Global (ex-US) — Malta / Cyprus
status: official
trading: false
server_type: remote + local  # official remote docs/schema server; community repo is local stdio
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: none               # documentation tools need no credentials; two read-only account tools use Deriv OAuth
asset_classes: []        # docs, schema and account metadata only
bracket_orders: no  # official server is read-only; community repo is read-only
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://github.com/deriv-com/deriv-api-plugin
last_verified: 2027-01-01
confidence: medium
---

# Deriv

## Overview

Deriv has an **official, hosted MCP server, but it is a documentation and schema
server with two read-only account tools, not a trading route.** The first-party plugin repo
[`deriv-com/deriv-api-plugin`](https://github.com/deriv-com/deriv-api-plugin) (README read
2027-01-01; v1.0.16, MIT, 0 stars, last push 2026-12-30) bundles a hosted MCP at
`https://mcp-api.deriv.com/mcp` plus 8 agent skills. The README describes its purpose as
"Live schemas, field facts, payload validation, and task guides; account lookups that need
sign-in". The documentation tools need no sign-in. The two account tools, `account_whoami`
and `account_markup_statistics`, sign in through Deriv OAuth (scopes `application_read` and
`offline_access`) and read your user info and your apps' markup statistics. **It cannot
trade:** the repo's `SECURITY.md` says "no tool writes or places a trade". We did not run
`tools/list`, so that rests on Deriv's docs. Trade press also lumps Deriv into the broker-MCP wave because of its TradersView
product, but TradersView is a login-free web market-analysis dashboard with no MCP and no
trading. The only third-party trading-adjacent option is a stale two-tool read-only
personal project (below).

## Official plugin and skills

Install for Claude Code: `/plugin marketplace add deriv-com/deriv-api-plugin` then
`/plugin install deriv@deriv`. Also packaged for Cursor (marketplace listing), Codex,
Antigravity and Kimi, or skills only via `npx skills add https://github.com/deriv-com/deriv-api-plugin`.
Skills (8 `SKILL.md` files): `deriv-trading-app`, `deriv-auth`, `deriv-market-data`,
`deriv-trade-types`, `deriv-trade-lifecycle`, `deriv-lightweight-charts`,
`deriv-smartcharts`, `deriv-llms`. They help an agent build apps against Deriv's API
(proposal, buy, monitor, sell lifecycle); they do not hand the agent your account.

## How to connect

Official MCP: remote Streamable HTTP, `https://mcp-api.deriv.com/mcp`, no credentials for the documentation tools (add it as a remote MCP URL, or install the plugin above). Through the plugin, account-tool sign-in works in Claude Code only; Cursor needs the server added by hand. Community repo (local, stdio, now 404 upstream):

```bash
uv run server.py  (or: docker build -t deriv-api-mcp .) — requires DERIV_API_TOKEN in a .env file; then add to your Claude config.
```

## Trading scope

none. The official hosted server has no order tools; its account tools read user info and app markup statistics, not balances or positions. The community repo is read-only, and barely that: 2 tools (`get_active_symbols`,
`get_account_balance`).

## Caveats

- Correcting a common error: LeapRate and similar coverage frame Deriv's TradersView
  as its MCP play. It is not. I fetched the site — no MCP endpoint, no Model Context
  Protocol mention, no order placement. It is a marketing/acquisition dashboard.
- The official MCP is a helper for building against the Deriv API. It cannot place orders; do not confuse it with a trading route. Tool-call arguments reach Deriv's hosted server, so its docs say to keep API tokens out of `validate_payload` bodies.
- The community repo is minimal and abandoned: 0 stars, 4 commits, last push
  2025-01-07 (~22 months stale). As of 2026-11-11 `github.com/raju-deriv/mcp-deriv-api-server`
  returns 404 (deleted or made private); copies survive as mirrors (for example
  `mcp-research/raju-deriv__mcp-deriv-api-server`, `lwsinclair/raju-deriv_mcp-deriv-api-server`),
  which are not Deriv's.
- The `raju-deriv` GitHub handle suggests a Deriv employee, but the repo sits under a
  personal account, not a Deriv org — treat as community/personal, NOT official,
  despite aggregator sites (mcpmarket, skywork) mislabeling it "the official
  implementation".
- Only 2 read-only tools. It cannot place trades. This is a demo, not a usable trading
  route.
- DIY-wrapper candidate: Deriv's WebSocket API is public and well documented.

## Sources

Re-checked 2027-01-01: the plugin README, `SECURITY.md` and `.mcp.json` (v1.0.16), the TradersView page (no MCP text) and the old community repo (still gone). The endpoint itself was last probed 2026-12-12 (`initialize` returned 200).

Checked directly on 2026-11-11 (unauthenticated `initialize` probe of `mcp-api.deriv.com/mcp`: 200; TradersView page and its llms.txt re-fetched, which describes a free market-analysis site with AI signals and news and no MCP or Model Context Protocol text; fxnewsgroup article has no MCP text either; original repo URL now 404; earlier checks: TradersView page re-fetched: still no MCP/Model Context Protocol text; repo stats re-pulled; developers.deriv.com and api.deriv.com llms.txt contain no MCP mention; npm search for deriv mcp finds no Deriv-published MCP package):

- <https://github.com/deriv-com/deriv-api-plugin>
- <https://tradersview.deriv.com/>
- <https://github.com/raju-deriv/mcp-deriv-api-server>
- <https://www.leaprate.com/technology/broker-mcp-ai-agent-trading-infrastructure-race-2026/>
- <https://fxnewsgroup.com/forex-news/retail-forex/deriv-launches-tradersview-ai-based-market-intelligence-platform/>
