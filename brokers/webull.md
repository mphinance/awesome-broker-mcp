---
name: Webull
region: US (+ HK, JP, SG, TH, MY, UK, MX, BR, EU, ZA, AU per-product)
status: official
trading: true
server_type: remote + local  # Cloud MCP hosted; OpenAPI MCP local
trading_via: official       # Cloud MCP instructions; local OpenAPI MCP also trades
paper_mode: unknown         # Cloud MCP not stated; local OpenAPI MCP defaults to uat sandbox
confirm_step: human-in-app  # Cloud MCP orders need confirmation in Webull app or desktop
auth: oauth                 # Cloud MCP OAuth 2.0; OpenAPI MCP uses App Key + Secret
asset_classes: [stocks, options, futures, crypto, prediction-markets]
bracket_orders: partial  # combo orders OTO/OCO/OTOCO, US only
oco_close: partial  # local server: place_stock_combo_order takes OCO, US only
cancel_replace: yes  # local server: replace_stock_order, replace_option_order, replace_futures_order, replace_event_order; Cloud MCP can only revoke
close_position: unknown
trailing_stop: partial  # local server: TRAILING_STOP_LOSS, US stocks
extended_hours: partial  # local server: stock session parameter (ALL, NIGHT, ALL_DAY by region)
order_tools: [place_stock_instruction, place_option_single_instruction, place_option_strategy_instruction, place_futures_instruction, place_crypto_instruction, place_event_instruction, place_algo_instruction, revoke_instruction]  # Cloud MCP; the local server's place/replace/cancel tools are listed in the prose
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://github.com/webull-inc
last_verified: 2027-01-01
---

# Webull

Webull ships **two separate official MCP products**, aimed at different audiences.
Don't conflate them — they have opposite trading postures.

![Webull's two-track MCP strategy](../images/webull-two-track-mcp.png)

## 1. Cloud MCP: hosted, consumer, trade by instruction with in-app confirmation

The AI-connector-marketplace product: native Claude/ChatGPT integration, zero local
setup.

Hosted endpoint: `https://api.webull.com/mcp`

| Platform | Setup |
|---|---|
| Claude | Native integration via Claude Connectors |
| ChatGPT | Native integration via ChatGPT Apps |
| Codex | `codex mcp add webull --url https://api.webull.com/mcp` |
| Meta Muse | Ask Muse in chat to connect to `https://api.webull.com/ai` (Muse only works with this URL) |
| Cursor | Settings → MCP Servers → Add Remote MCP Server |
| Zed | `settings.json` under `context_servers` |

**Auth**: OAuth 2.0 authorization-code flow, mobile/email + password + trading
password on Webull's own authorization page. No API key exposed to the AI platform.

**Trading scope**: **no longer read-only (changed since the 2026-07 check).** The
endpoint table at developer.webull.com lists 103 tools (counted 2027-01-01). 93 are
non-trading (account/position/balance, order history/status, market data for stocks,
options, futures, crypto and event contracts, watchlists, analyst
ratings, financials, fund data, dividend/earnings calendars, news, 13F and insider data,
community posts). Ten are marked
**Trading**: `place_stock_instruction`, `place_option_single_instruction`,
`place_option_strategy_instruction`, `place_futures_instruction`,
`place_crypto_instruction`, `place_event_instruction`, `place_algo_instruction`,
`revoke_instruction`, `get_pending_instruction`, `get_processed_instruction`. Each
`place_*_instruction` tool is documented as *"requires confirmation in Webull APP /
Desktop"*: the agent creates a pending order instruction and the human confirms it in
Webull's own app. The agent cannot send a live order to the market on its own.
The [Claude directory listing](https://claude.com/marketplace/plugins/webull) shows 71 tools and its
description does not mention placing orders, so the surface you get through Claude may be smaller than
Webull's own table.

"Non-Trading" is not the same as read-only: it includes watchlist edits and
`create_community_post` / `create_community_comment`, which the docs say publish under your
account. No in-app confirmation is documented for those.

You can review or revoke access under AI Instruction Management → Manage Authorization in the app.

**Safety**: least-privilege. On the authorization page you pick the accounts, and for
each one either the Non-Trading or the Trading capability (Trading adds the ability to
generate order instructions).

Setup list also now includes Kiro and Cherry Studio, and the docs name Claude, ChatGPT
and Grok as AI marketplaces.

Source: [developer.webull.com](https://developer.webull.com/apis/docs/AI-friendly-Resources/mcp/)

## 2. OpenAPI MCP — local, developer, full trading

`github.com/webull-inc/webull-openapi-mcp` — published under Webull's own verified
GitHub org, built on their official `webull-openapi-python-sdk`. This is the one
with actual order placement.

**Connect**:
```
uvx webull-openapi-mcp auth    # interactive 2FA, approve in the Webull mobile app
uvx webull-openapi-mcp serve
```
App Key + App Secret from a regional Webull developer portal (developer.webull.com
for US, region-specific portals otherwise), set via env vars or `.env`. Tokens
auto-refresh; re-auth needed only after the 15-day expiry.

**Trading scope — full order lifecycle**: place (`place_stock_order`, `place_stock_combo_order`,
`place_option_single_order`, `place_option_strategy_order`, `place_algo_order`, `place_futures_order`,
`place_crypto_order`, `place_event_order`), modify (`replace_stock_order`, `replace_option_order`,
`replace_futures_order`, `replace_event_order`), `cancel_order`, query. Stocks, options, futures, crypto, event contracts. Combo orders
(OTO/OCO/OTOCO, US only), multi-leg options (US only), algo orders — TWAP, VWAP, POV
(US only). Options and futures trading cover US and HK; crypto and event contracts are US only;
US stocks also take `TRAILING_STOP_LOSS`. Region-specific order types apply, and stock orders take a
trading-session parameter (values such as `ALL`, `NIGHT`, `ALL_DAY` vary by region). Single-leg option
and equity orders can leg into or out of an existing multi-leg position (US only,
added 2026-08/09). `preview_stock_order`,
`preview_option_order` and `preview_futures_order` exist but nothing forces the agent to call them first.
`WEBULL_TOOLSETS` (`account`, `market-data`, `trading`, `instrument`) lets you switch
the trading tools off entirely, server-side.

**Safety / guardrails**: **sandbox is the default.** `WEBULL_ENVIRONMENT` accepts `uat`
(sandbox) or `prod` and defaults to `uat`. The security section says so outright:
*"Default sandbox — The server defaults to UAT (sandbox) environment. You must
explicitly set `WEBULL_ENVIRONMENT=prod` for live trading."* **But the README's MCP client
config examples set `"WEBULL_ENVIRONMENT": "prod"`**, so change that before pasting them if
you want the sandbox. The CLI repo
(`webull-openapi-cli`, Go) is a separate tool, not an MCP server. That puts Webull alongside [Alpaca](alpaca.md) and [Kraken](kraken.md) in the
small group that ships safe-by-default, and it's the kind of fact this directory should
lead with rather than omit.

Beyond that: notional limits by currency (`WEBULL_MAX_ORDER_NOTIONAL_USD` default
`10000`), max order quantity caps (`WEBULL_MAX_ORDER_QUANTITY` default `1000`), symbol
whitelist enforcement (`WEBULL_SYMBOL_WHITELIST`), and audit logging
(`WEBULL_AUDIT_LOG_FILE`) — all backed by `guards.py` / `audit.py` in the tree.

**Maintenance**: Apache 2.0, 34 stars (2026-12-12), latest release 1.2.12 (2026-12-29). The README as
read 2027-01-01 lists regions US, HK, JP, SG, MY, UK, MX, BR, ZA, AU, and pins `fastmcp` 3.0.2
and `webull-openapi-python-sdk` 3.1.1. Actively developed but a young project, not
battle-tested at scale. The earlier `webull-mcp-server` and `webull-agent-skills` repos
in the same org are archived (2026-06-02); use the current ones.

## 3. OpenAPI Skills and CLI: **no longer an MCP server**

`github.com/webull-inc/webull-openapi-skills`: an agent skill plus the `webull-skill`
CLI, built on the official SDK, same org. Apache 2.0, 17 stars, latest
release 1.2.9 (2026-12-29). It ships a Claude Code plugin manifest (added 2026-08).

**Correction:** earlier versions of this page said the repo was "both a CLI and an MCP
server" (its README once said *"This skill works as an MCP server"* with an `mcpServers`
config using `webull-skill mcp`). Verified 2026-10-12: that text was removed from the
README in v1.1.8 (commit 2026-07-28), the package's only entry point is
`webull_skill.cli:main`, and the tree has no MCP module. Treat it as a CLI/skill only.

CLI usage: `webull-skill auth`, `webull-skill trading --action account-list`, etc.
Multi-region, same asset-class coverage and risk controls (notional/quantity caps,
symbol whitelist, audit log) and the same sandbox-by-default posture (`WEBULL_ENVIRONMENT`
defaults to `uat`).

There is also `github.com/webull-inc/webull-openapi-cli`, a Go CLI marked "Alpha
Preview" (v1.1.1, 2026-12-29, 8 stars) with confirmation prompts (skippable with `-y`) and
`--dry-run`. OAuth device login is the default, currently US only. It is
a CLI, not an MCP server.

## How they relate

```mermaid
flowchart TD
    SDK["webull-openapi-python-sdk\n(official, Apache 2.0, full trading)"]
    MCP["webull-openapi-mcp\n(official, local, full trading MCP)"]
    Skill["webull-openapi-skills\n(official, CLI + skill, no MCP)"]
    Cloud["Cloud MCP\n(official, hosted, trades via in-app confirmation)"]

    SDK --> MCP
    SDK --> Skill
    Cloud -.separate product, no shared code.-> SDK
```

## Community add-on (not a server)

`github.com/nutdnuy/QuantCornerBacktestingWebullMCP`: a community suite of 8 skills plus a core skill (9 `SKILL.md` entry points) for long-only backtesting research on top of an already-connected Webull MCP. MIT, 1 star, created and last pushed 2026-11-09. Its README says outright it is "an AI skill suite, not a Webull MCP server". Third party, not Webull. README read 2026-11-11.

## Caveats

- Cloud MCP can now queue orders, but every order instruction needs a human tap in the
  Webull app or desktop. That is a strong guardrail, but it comes from Webull's docs
  only; not tested here with a live account.
- Full unattended trading requires the local `webull-openapi-mcp`, a young repo
  (34 stars). Keep it on `uat` until you have read `guards.py` and set the notional,
  quantity and whitelist limits yourself. Spot-check current state before real money.
## Sources

Checked 2027-01-01: the Cloud MCP docs page, the developer changelog, the Claude directory listing, the
mcp README and source (tool registrations, `config.py`), the skills and CLI READMEs and release tags.
Stars and the org repo list date from 2026-12-12. The skills repo history (MCP removal) was checked
2026-10-12 and not re-read:

- <https://developer.webull.com/apis/docs/AI-friendly-Resources/mcp/> (Cloud MCP endpoint table)
- <https://github.com/webull-inc/webull-openapi-mcp> (README, releases, commits)
- <https://github.com/webull-inc/webull-openapi-skills> (cloned; README, pyproject, history)
- <https://github.com/webull-inc/webull-openapi-cli> (README, releases)
- <https://github.com/webull-inc> (org repo list and archive status)
