---
name: Public.com
region: US
status: official
trading: true
server_type: remote
trading_via: official      # hosted mcp.public.com; local server also trades
paper_mode: none
confirm_step: client-only  # hosted: preflight not enforced; local v0.11.0 adds an elicitation gate
auth: oauth                # Meta Muse path uses an API key; local server uses a secret
asset_classes: [stocks, etfs, options, crypto, bonds]   # event contracts buyable on local server, hosted not verified
bracket_orders: yes  # bracket exits via orderClass, equities and options
oco_close: yes
cancel_replace: yes
close_position: yes  # flatten_and_go_short; tax-lot selection when closing
trailing_stop: yes  # trailing stop-loss legs on bracket and OTO orders
extended_hours: yes  # 24/5 and extended-hours equity sessions
order_tools: [place_order, place_multileg_order, place_short_order, buy_event_contract, flatten_and_go_short, cancel_order, cancel_and_replace_order]  # local server tool names (v0.11.0 source); plus four place_*_spread helpers
has_safety: true
source_url: https://public.com/api/docs/templates/hosted-mcp
last_verified: 2027-01-01
confidence: high
---

# Public.com

## Overview

Official **hosted** MCP server at `https://mcp.public.com/mcp`, plus an Apache-2.0
**local** server ([`publicdotcom-mcp-server`](https://github.com/PublicDotCom/publicdotcom-mcp-server),
v0.11.0, 2026-11-17) for people who would rather run it themselves. The hosted server
launched 2026-06-25 and is now the headline path: Public lists Claude, Claude Code,
ChatGPT, Codex, Perplexity, Grok, Meta Muse, Cursor and Gemini as supported clients (Cursor and Gemini
guides added 2026-11-23 and 2026-11-25 per the API changelog).

Notable for IRA support (most brokers here only cover taxable accounts) and for letting
you open **separate brokerage accounts for AI agents** (multi-account support shipped
2026-05-19 per the API changelog).

> ### ⚠️ There is no paper trading mode
>
> Public's docs are unambiguous: *"Placing a trade through any MCP client is a real
> order using real money in your Public account. Review all preflight details carefully
> before confirming."* Nothing here defaults to a sandbox. There is no safe way to
> "just try it" on your main account. If you want a sandbox, open a dedicated account
> and fund it with what you can afford to lose.

## How to connect

**Hosted (recommended), OAuth.** Claude on web, desktop or iOS: Settings → Connectors →
Add custom connector → paste `https://mcp.public.com/mcp` → Connect and authorize in the
browser. For Claude Code, add the connector in claude.ai first, sign in as the same
account, then run `/mcp` and select Public (authenticate there if it shows as not
authenticated).

```bash
codex mcp add public --url https://mcp.public.com/mcp   # Codex; then: codex mcp login public
```

Re-probed 2026-11-11 (first verified 2026-10-12): the endpoint answers `401` with a `WWW-Authenticate` header
pointing at OAuth protected-resource metadata, which advertises scopes `trading.read`,
`trading.write`, `marketdata` and `openid`. Bearer tokens only, in the header.

Per-client auth differs: ChatGPT/Codex, Claude, Perplexity, Grok, Cursor and Gemini use **OAuth**;
**Meta Muse uses a Public API key** as the Bearer token (and Grok has an alternate Agent
Skill path that also takes a key). API keys are generated in Account Settings →
Security → API (open to all members, no approval; not confirmed on the hosted pages re-read 2026-11-11, treat as unverified).

**Local server (still supported).** Python, `uv` or `pip install publicdotcom-mcp-server`,
configured with `PUBLIC_COM_SECRET` and `PUBLIC_COM_ACCOUNT_ID` in
`claude_desktop_config.json`. Needs a full quit and relaunch of Claude Desktop after
editing. It can also run as an HTTP server (`POST /mcp`, per-request Bearer key).
Credentials stay on your machine and calls go straight to Public's API. For an IRA, set
the account ID to the IRA's.

## Trading scope

Stocks, ETFs, options (single-leg, multi-leg, cash-settled index options such as SPX and
NDX), crypto, corporate bonds and Treasuries, fractional shares, short selling, 24/5 and
extended-hours equity sessions, margin (with an optional cash-only flag per order).
Order types: market, limit, stop, stop-limit, plus OCO, OTO and bracket orders (equities
and options). Tax-lot selection when closing positions. Brokerage, IRA and business
accounts. US markets only.

Newer order features (changelog, Aug to Oct 2026): bracket/OCO/OTO via `orderClass`,
trailing stop-loss legs on bracket and OTO orders (2026-10-27), market-on-close and
limit-on-close order types (2026-10-26), notional and fractional limit orders.

The local server registers 46 tools (v0.11.0 source, counted 2027-01-01): 35
read-only (quotes, chains, Greeks, history, tax lots, bond search, event-contract
browsing, preflights) and 11 write tools (`place_order`, `place_multileg_order`, four
vertical-spread helpers, `place_short_order`, `buy_event_contract`,
`flatten_and_go_short`, `cancel_order`, `cancel_and_replace_order`). `place_order`
accepts the on-close types and bracket exits. Read tools carry `readOnlyHint: true`;
write tools do not.

**Prediction markets / event contracts: browsable, and now buyable on the local server.**
The v0.11.0 source registers `buy_event_contract` (YES or NO side, DAY limit order, at the ask by
default) with `preflight_buy_event_contract`, plus `get_event_*`, `get_current_event`
and `wait_for_settlement`. Public's API changelog added event-contract endpoints on
2026-10-13 and says its prediction markets guide covers placing a first event contract
order. Whether the hosted server exposes `buy_event_contract` was not verified. The
earlier "read-only over MCP" claim here is stale.

## Safety / guardrails

**Hosted server: confirm-first, with a human gate that lives in your client, not in Public's server. Local server v0.11.0 (2026-11-17) now enforces a gate itself.**

Local server, per the v0.11.0 release, PR #19 and README (read 2026-12-07): every order tool except `cancel_order` runs an order gate before anything reaches the trading API. It preflights the exact order it would submit (a failed preflight sends nothing), enforces optional env-var caps `PUBLIC_COM_MAX_ORDER_QUANTITY` and `PUBLIC_COM_MAX_ORDER_VALUE` (unset by default; a malformed value blocks every order), and asks the user to confirm through MCP elicitation when the client supports it (`PUBLIC_COM_ORDER_CONFIRMATION`: `auto` default, `required`, `off`; under `auto` a client without elicitation falls back to its own tool-approval prompt, so the gate is not guaranteed human approval). `PUBLIC_COM_READ_ONLY=true` removes every non-read-only tool. The PR says nothing had run against a real API when written and that the same changes were being ported to the hosted server's `develop` branch; whether the hosted server has them was not verified, and neither was the local gate against a live account. Everything below about preflight and client approval still describes the hosted server.

Public's docs describe a preflight step (estimated fill cost, buying-power impact, order
type) before submission. The preflight tools are separate from the placement tools, and
nothing found in Public's docs shows the server refusing a `place_order` call that skipped
the preflight. The gate is your client's per-tool approval. ChatGPT, for instance,
requires extra approval for write actions by default and you can loosen that, so check
yours before you hand an agent a live account.

What you do get, server-side:

- **OAuth scopes** (`trading.read` / `trading.write` / `marketdata`) on the hosted server,
  so read-only access is at least expressible in the protocol. Whether the consent screen
  lets you grant read without write was **not verified**: it needs a live Public login.
- **Dedicated accounts.** Public's own safeguard story is to put automation in a separate
  brokerage account so a bad agent can only touch what you funded it with. This is the
  strongest guardrail on offer and it is on you to use it.
- Real-time trade confirmations and full order history.
- Options strategies still require your account's approval level.

Compare [IBKR](interactive-brokers.md), where the server cannot submit at all, and
[Alpaca](alpaca.md), which defaults to paper.

## Caveats

- **No paper mode.** Still the single most important fact on this page.
- **Hosted means your account data leaves Public.** Public's disclosure is blunt: once
  data is shared with your AI provider it is governed by that provider's terms; Public
  does not supervise or audit the agent; you assume all risk for trades it places and
  trades are "deemed authorized by you". The local server keeps orders off Anthropic's
  and others' infrastructure, though the model still sees whatever the tools return.
- The disclosure also says trades "may be executed by your AI agent without your direct
  input on each transaction". That is the operating model, not a bug.
- Treat API keys like passwords. The Muse path asks you to paste one into a chat.
- Public's current page for the local server (updated 2026-08-20) and the hosted docs
  describe different setups; a few older Public pages still say Claude Desktop only.
- Commission-free for individual brokerage and IRA accounts and the API; options carry
  regulatory fees. Public pays an options rebate (up to $0.10 per stock/ETF contract;
  API flow earns $0.06, or $0.10 at 10,000+ contracts a month). Per Public's own pricing
  page, not independently verified.
- Public says the individual API is for personal, non-commercial use. Builders who want
  to offer a product on top of it go through Public's partnership program, which is
  distinct from you connecting your own account.

## Related first-party repos

All under the `PublicDotCom` org, none archived. READMEs read 2026-11-11, stars as of that date; commit dates and licenses re-checked 2027-01-01.

- [`publicdotcom-agent-skill`](https://github.com/PublicDotCom/publicdotcom-agent-skill): 1 `SKILL.md` (4 stars, last commit 2026-11-17, Apache-2.0). The current agent skill: portfolio, tax lots, quotes, option chains and multi-leg, bonds, event contracts, preflight and place orders, cancel-and-replace. Script-based, uses the `publicdotcom-py` SDK and your API key, no MCP.
- [`publicdotcom-cli`](https://github.com/PublicDotCom/publicdotcom-cli): `public` command-line client for the Trading API (9 stars, pushed 2026-10-29, Apache-2.0). `pipx install publicdotcom-cli`. Can submit order requests, so treat it as live.
- [`claw-skill-public-dot-com`](https://github.com/PublicDotCom/claw-skill-public-dot-com): OpenClaw version of the skill (42 stars, last commit 2026-11-17, 1 `SKILL.md`, Apache-2.0). Older and narrower than the agent-skill repo (no tax lots, bonds or event contracts in its feature list).
- [`publicdotcom-perplexity-skill`](https://github.com/PublicDotCom/publicdotcom-perplexity-skill): same skill packaged for Perplexity Computer (7 stars, last commit 2026-11-19, 1 `SKILL.md`, Apache-2.0).

## Sources

Re-checked 2027-01-01: the hosted-mcp overview page, `/mcp-trading`, the API changelog (newest entry
2026-12-24, a guide to building a dashboard with a coding agent; no MCP change), `llms.txt`, and the
local server's source and PyPI release (still v0.11.0). The per-client setup subpages return 403 to
automated fetch and were not re-read; the live endpoint was last probed 2026-12-12.

Re-checked 2026-11-11: the llms.txt, the hosted-mcp page, the API changelog (entries
through 2026-11-11, including new Order Updates and Trades WebSocket streams on
2026-11-09 and 2026-11-11), and the GitHub releases and README for the local server.
Others below were last read 2026-10-12.

- <https://public.com/llms.txt> (now a Yoast-generated list linking `/api` and
  prediction markets; `/mcp-trading` and the Meta Muse guide are no longer listed; no
  `llms-full.txt` or `openapi.json`)
- <https://public.com/mcp-trading>
- <https://public.com/api/docs/templates/hosted-mcp> and its `claude`, `chatgpt`,
  `grok`, `meta-muse` pages
- <https://public.com/api/docs/changelog>
- <https://public.com/learn/trade-stocks-options-crypto-using-claude> (local server)
- <https://public.com/learn/how-to-trade-stocks-options-crypto-using-meta-muse>
- <https://github.com/PublicDotCom/publicdotcom-mcp-server>
- `https://mcp.public.com/.well-known/oauth-protected-resource` (live probe)

`public.com/api/docs/templates/claude-desktop-mcp` still returns 403 to automated fetch;
the pages above are the fetchable first-party sources.
