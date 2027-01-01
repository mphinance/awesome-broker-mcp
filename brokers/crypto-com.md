---
name: Crypto.com
region: Global
status: official
trading: true
server_type: remote + local  # hosted market-data server read-only; local cdcx-cli MCP server can trade
trading_via: official    # local cdcx-cli
paper_mode: available    # uat profile via CDCX_PROFILE; paper trading is CLI-only
confirm_step: tool-flow  # mutating calls require acknowledged: true, model-supplied
auth: api-key            # Exchange API key and secret
asset_classes: [crypto]  # orders, margin, bots
bracket_orders: yes  # OTOCO bracket orders are an example in the cdcx-cli README; the hosted server is read-only market data
oco_close: yes  # cdcx_advanced_oco
cancel_replace: yes  # cdcx_trade_amend
close_position: yes  # cdcx_trade_close_position
trailing_stop: unknown
extended_hours: unknown
order_tools: [cdcx_trade_order, cdcx_trade_amend, cdcx_trade_cancel, cdcx_trade_close_position, cdcx_advanced_oco, cdcx_advanced_create_otoco]  # local cdcx-cli
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://mcp.crypto.com/docs/getting-started
last_verified: 2027-01-01
confidence: high
---

# Crypto.com

`trading: true` applies to the **local** first-party `cdcx-cli` server only. The **hosted**
server at `mcp.crypto.com/market-data/mcp` is read-only and cannot trade. Pick the route, not the
badge.

## Overview

Crypto.com operates an official, hosted remote MCP server ('Crypto Market Data by
Crypto.com', launched 31 Oct 2025) at https://mcp.crypto.com/market-data/mcp. It is
read-only market data — price quotes, order books, conversions, and candlestick
charts. It cannot place orders and does not touch account state. Free, no API key,
works with Claude and ChatGPT desktop apps. An unauthenticated `initialize` POST returns a
valid response (probed 2026-11-11; server name "Crypto.com Exchange MCP" v0.1.0, tools are
market data and widgets only).

## How to connect

```bash
Add remote MCP endpoint: https://mcp.crypto.com/market-data/mcp — no account, API key, or payment required
```

## Trading scope

Hosted server: none, market data only. Local `cdcx-cli` (below): orders, advanced orders, margin, funding, staking, bots and more, opt-in by service group.

## Caveats

- The hosted server is market data only: no order execution and no account access.
- Easiest onboarding of any entry in this cluster: remote endpoint, zero credentials,
  zero install. Good default for read-only crypto price context.
- Crypto.com's docs state the server accesses only public market data, not user
  conversations, personal information, or local machine data.

## First-party trading route in a separate repo: `crypto-com/cdcx-cli`

Not covered by the hosted market-data server above; the frontmatter `trading: true` and `local` entries describe this server. Crypto.com's own GitHub organization publishes **[crypto-com/cdcx-cli](https://github.com/crypto-com/cdcx-cli)**, a CLI, terminal dashboard and **local MCP server** for the Crypto.com *Exchange* API (27 stars, created 2026-04-07, latest release v1.2.6 on 2026-06-18, Apache and MIT license files; stars from 2026-11-11, live tool registration not checked).

- **What it is:** the README says a single binary generates 95 MCP tools from the Exchange OpenAPI spec. Run with `cdcx mcp`, or via `npx -y @cryptocom/cdcx-cli@latest mcp`. npm is behind the repo: its latest is 1.2.3 (2026-05-19), so `npx` runs an older build than v1.2.6. It also ships a Claude Code and Codex plugin marketplace entry and 13 agent skill files.
- **Trading:** order-capable. Service groups are opt-in: the default is `market` only, and you enable `account`, `trade`, `advanced`, `margin`, `staking`, `funding`, `fiat`, `otc`, `bot` or `stream` with `cdcx mcp config --enable ...`. Order tools listed in its skills include `cdcx_trade_order`, `cdcx_trade_amend`, `cdcx_trade_cancel`, `cdcx_trade_close_position`, `cdcx_advanced_oco` and `cdcx_advanced_create_otoco` (OTOCO brackets). It also runs trading bots.
- **Guardrails (README's safety model):** four tiers. Read and sensitive-read need no confirmation; mutating calls (`trade order`, `bot create`) require `acknowledged: true`; dangerous calls (`trade cancel-all`, `bot terminate`, `wallet withdraw`) stay off unless you set `--allow-dangerous`. Paper trading exists but is **CLI-only and has no MCP tools**, and there is a `uat` profile selected with `CDCX_PROFILE`. **The `acknowledged` flag is a model-supplied argument in the model's own tool call, so it is a self-attestation, not a human approval** (docs/skills/crypto-com.md: at the "autonomous" level "an autonomous agent will pass it automatically without a human prompt"). Further gaps found reading the source: the CLI path has **no prompt in JSON mode** (`-o json`, which the skills always pass), so `cdcx wallet withdraw`, `cdcx trade cancel-all` and `cdcx trade order` run with no prompt and no `--allow-dangerous` there, contrary to the skills' "CLI prompts unless `--yes`"; service-group hiding is list-only, so a model that guesses `cdcx_trade_order` can call it with only `account` enabled once credentials are loaded; unlisted private methods fall through to sensitive-read with no acknowledgement; and `--allow-dangerous` lives in a plain config file an agent with shell access can edit. cdcx has no position-size or notional limits; risk limits are the exchange's.
- **Caution:** it needs an Exchange API key and secret in your environment. Withdrawals are behind `--allow-dangerous`; leave that off. Whether a given Exchange key can be scoped to trade-only is not stated in the README.

Also first-party, skills only (no server): **[crypto-com/crypto-agent-trading](https://github.com/crypto-com/crypto-agent-trading)** (20 stars, last push 2026-08-29, Apache-2.0), 2 `SKILL.md` files for the Crypto.com App and Exchange APIs. Its App skill documents a quote-then-confirm flow with a 15 second quote expiry and an emergency API-key kill switch.

## Sources

Checked directly on 2027-01-01 (the safety analysis in docs/skills/crypto-com.md is from 2026-11-11 and was
not repeated; the release it covers is still the latest):

- <https://mcp.crypto.com/docs/getting-started>
- <https://github.com/crypto-com/cdcx-cli> (README, skills, gating source) and npm `@cryptocom/cdcx-cli`
- <https://github.com/crypto-com/crypto-agent-trading>

Not re-read since 2026-07-16:

- <https://crypto.com/en/company-news/cryptocom-debuts-first-ai-llm-integrated-mcp>
