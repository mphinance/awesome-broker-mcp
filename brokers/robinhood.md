---
name: Robinhood
region: US
status: official
trading: true
server_type: remote
trading_via: official
paper_mode: unknown        # not stated; trades go to a real dedicated MCP account
confirm_step: client-only  # in-app trade approvals exist but are off by default for MCP accounts
auth: oauth
asset_classes: [stocks, options, crypto]   # no futures
bracket_orders: unknown  # place_advanced_order exists but the page does not say what an advanced order is
oco_close: unknown
cancel_replace: no  # the tool tables list cancel tools but no modify or replace tool
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [review_equity_order, place_equity_order, cancel_equity_order, review_option_order, place_option_order, cancel_option_order, exercise_option, preview_crypto_order, place_crypto_order, cancel_crypto_order, review_advanced_order, place_advanced_order, cancel_advanced_order]
has_safety: true
source_url: https://robinhood.com/us/en/support/articles/onboarding-an-external-agent/
last_verified: 2027-01-01
---

# Robinhood

## Overview

Robinhood's first-party Trading MCP, part of **Robinhood Agents** (the product was
"Agentic Trading"; `/us/en/agentic-trading/` now 301-redirects to
[`/us/en/agents/`](https://robinhood.com/us/en/agents/), itself now `/agents/robinhood-agents/`). Two separate things live under
that roof:

- **Built-in agents**: you build an agent inside the Robinhood mobile app. Not MCP.
- **External agents via the Trading MCP**: your own Claude, ChatGPT, Codex, Cursor etc.
  connect to Robinhood. This is the part this directory tracks.

Trades execute in a **dedicated "MCP account"** (Robinhood also calls it the agentic
account), never your primary account.

## How to connect

MCP endpoint: `https://agent.robinhood.com/mcp/trading` (a POST `initialize` returns 401,
i.e. live and behind OAuth).

**Claude Code**:
```
claude mcp add robinhood-trading --transport http https://agent.robinhood.com/mcp/trading
```
then `/mcp` → `robinhood-trading` → authenticate.

**Claude Desktop**: Settings → Connectors → Add custom connector → paste the URL → OAuth.

**Ready-made connectors**: the support article (re-read 2027-01-01) now lists Robinhood in the
connector directories of Grok and Meta Muse and as a ChatGPT plugin (Settings → Customize ChatGPT →
Plugins → search "Robinhood"), so ChatGPT no longer needs a hand-added server.

It also documents custom setup for Codex, Codex CLI
(`codex mcp add robinhood-trading --url ...`) and Cursor, and says Perplexity,
OpenClaw, Replit, AWS Quick, Poke and any localhost platform work with the same URL.

**Account setup**: you need a primary individual investing account in good standing.
Authenticating triggers onboarding that opens the MCP account (a self-directed
individual account; the 10-account self-directed cap includes it). The agent cannot open
it for you.

## Trading scope

Per Robinhood's *Trading with your agent* article: **long equities, options and crypto
orders**. Order types: market (share-based), market (dollar-based), limit, stop limit,
stop market. An earlier version of the article said agents **cannot place multi-leg options
orders**; that sentence has been gone since 2026-12-12. Nothing we read says multi-leg
orders are now supported, so treat that as unknown. The article's tool tables (re-read 2027-01-01) list
**103 tools, 101 of them available to external agents** (`get_equity_news` and
`get_earnings_transcript` are marked built-in-agent only; the 13 Legend tools are marked
external-agent only), including four read-only banking
tools (`get_credit_card_account`, `get_credit_transactions`, `get_bank_accounts`,
`get_banking_transactions`) and 13 Legend charting tools. The tools fall in these groups: account/portfolio, watchlist, market data,
equities (`review_equity_order`, `place_equity_order`, `cancel_equity_order`), options
(`review_option_order`, `place_option_order`, `cancel_option_order`, `exercise_option`), crypto
(`preview_crypto_order`, `place_crypto_order`, `cancel_crypto_order`), scanner, alerts, advanced orders
(`review_advanced_order`, `place_advanced_order`, `cancel_advanced_order`; the page does not
say what an "advanced order" is). No tool modifies a working order: cancel and re-place. The last group is Legend charting. Each table marks built-in vs external agent
availability.
**Futures are not listed.** Crypto additionally requires a
Robinhood Crypto account matching your MCP account and acceptance of the updated crypto
agreement; the agent cannot open one.

Trades are confined to the MCP account. Reads are **not**: the agent gets read access to
*all* your Robinhood accounts, including account numbers, positions, balances and full
order history.

## Safety / guardrails

- **Trade approvals** (agent proposes, you place it in the app): **on by default for
  built-in agents, off by default for MCP accounts.** Tools `get_trade_approvals`, `decline_trade_approval` and
  `get_trade_approval_setting` exist in the tool list. The marketing page says "on by
  default"; the support article says that applies to built-in agents only. For an
  external agent you must turn it on yourself: Agent Settings → Safety Controls.
  Even with it off, Robinhood says "certain trades may still require your approval."
- Dedicated, separately funded MCP account
- The [external agents page](https://robinhood.com/us/en/agents/external-agents) (read
  2027-01-01) advertises notifications on each trade and the option to disconnect anytime from
  the app. Orders also appear in Activity and order history.

## Caveats

- Robinhood's own disclosure (on the agents page, not the support articles): *"Robinhood does not control, supervise, monitor,
  recommend, or audit these AI agents."* Full responsibility sits with the user.
- Read scope is wider than trade scope: connecting an external agent exposes your other
  accounts' numbers and history to that agent and its AI provider.
- Built-in agents reportedly have their own token billing ($5 starting balance, then prepaid) and
  Agent Apps subscriptions, applying only to Robinhood-hosted agents, not MCP. Unverified: the
  agents page and onboarding article read 2026-11-11 only link to "token usage billing" and
  "agent apps" articles without figures.
  "Agent Loops" (scheduled continuous trading) is marked "Coming soon."
- Tool names were read from the support page, but parameters are not published there.
  Not tested with a live account.
- Crypto via agent is unavailable in some states including New York. Agents can trade
  crypto but cannot transfer, stake or lend it (same article).
- Robinhood now publishes **`https://robinhood.com/llms.txt`** (200; re-read
  2027-01-01). It is a marketing index: "Agentic Products" lists only the Agentic Credit Card
  page, and "More Pages" links the external agents and Robinhood Agents pages. No `openapi.json`
  was checked this round. The support articles carry the detail:
  [onboarding](https://robinhood.com/us/en/support/articles/onboarding-an-external-agent/),
  [trading with your agent](https://robinhood.com/us/en/support/articles/trading-with-your-agent/).

## Related, separate server: Robinhood Banking MCP

The Agentic Credit Card is served by a separate endpoint, `https://banking-agent.robinhood.com/mcp/banking`
(a POST `initialize` returned 401 on 2026-12-07, i.e. live behind OAuth; same for the trading endpoint).
Robinhood's [Agentic Credit Card support article](https://robinhood.com/us/en/support/articles/agentic-credit-card)
(re-read 2027-01-01) says the agent can fetch the virtual card's details, view its spending history and
settings, with read access to that card's transaction history, policies and card number only; it "can't
access or view anything else across your Robinhood account" and does not browse or find things to buy.
Connect command: `claude mcp add robinhood-banking --transport http https://banking-agent.robinhood.com/mcp/banking`.
The product page ([agentic-credit-card](https://robinhood.com/us/en/agentic-credit-card)) requires the Robinhood
Gold Card and advertises 3% cash back. This is a payments card, not a brokerage route, so it does not change
`trading`. Its tool list was not read and nothing was authenticated.

## Other repos (not endorsed by Robinhood)

READMEs read 2026-11-11; stars and pushes from the GitHub API the same day. Source code was not read, so tool lists are what each README claims.

- **[verygoodplugins/robinhood-mcp](https://github.com/verygoodplugins/robinhood-mcp)** (community, local stdio via `uvx robinhood-mcp`; 41 stars, last push 2026-07-29, MIT, not archived). Read-only by design: 15 tools (accounts, portfolio, positions, watchlist, quotes, fundamentals, historicals, news, earnings, ratings, dividends, options positions, order history, symbol search), none that place orders. It wraps the unofficial `robin_stocks` library, not Robinhood's Trading MCP. **Caution:** it logs in with your Robinhood username and password in environment variables (optionally a TOTP secret, otherwise a push approval) and caches the session in `~/.tokens/robinhood.pickle`. Unofficial login flows can break or trigger account restrictions, and the README says so. Small, one-maintainer project handling brokerage credentials.
- **[rohitsingh-iitd/robinhood-mcp-server](https://github.com/rohitsingh-iitd/robinhood-mcp-server)** (30 stars, last push 2025-06-18, MIT). **Not an MCP server.** It is a FastAPI REST and WebSocket wrapper around the Robinhood *Crypto* API; `requirements.txt` has no MCP SDK. It exposes `POST /trading/orders` and `DELETE /trading/orders/{id}`, so it could be a DIY base for an order-capable wrapper, but nothing in it is an agent tool surface. Needs your Crypto API key and private key in `.env`; the default bind host is `0.0.0.0`. No activity in five months.
- **[Oft3r/agentic-trading-desk](https://github.com/Oft3r/agentic-trading-desk)** (336 stars, last push 2026-10-19, MIT). **Not a server.** A set of agent skills (2 `SKILL.md` files) plus stdlib Python scoring scripts that sit on top of Robinhood's official Trading MCP. Its README describes a `PreToolUse` hook that enforces the user's order "Mandate" outside the model, but also says the agent places orders within those limits, so the repo tagline ("the human approves every order") is looser than the mechanism. Useful as an example of client-side guardrails around the official route.
- **[nirholas/robinhood-mcp](https://github.com/nirholas/robinhood-mcp)** (community, local via `npx -y robinhood-mcp`; 11 stars, last commit 2026-12-21 (dependency bumps), Apache-2.0). Targets the **Robinhood Crypto Trading API** (`trading.robinhood.com`), not equities, not Robinhood Chain, and not the first-party Trading MCP above. README re-read 2027-01-01; source not read. Two separate binaries: `robinhood-mcp` is the data server (16 tools by default: quotes, holdings, account, order history, cost basis and P&L) and the README says it registers no order tool; `robinhood-mcp-trading` **can place real orders** (52 tools by default, 73 with all modules), including 13 synthetic order types (TWAP, bracket, OCO, DCA, grid and others) run as background jobs. Gating per the README, claimed to be enforced in code: the trading server refuses to start without `ROBINHOOD_CRYPTO_ENABLE_TRADING=1`, per-order cap (default $100) and daily cap, optional symbol allowlist and buy-only flag, a default `guarded` mode that returns the request and needs a second call with `confirm: true`, and a kill switch. `ROBINHOOD_CRYPTO_AUTONOMOUS=1` skips the confirm step. The README itself says the daily cap is in-memory and resets on restart, and a durable job's total spend is not capped. Robinhood has no sandbox for this API, so every order is real money. **Auth:** you register an Ed25519 public key with Robinhood and keep the private key (a base64 seed) plus the API key in environment variables on your machine. **Caution:** one-maintainer repo, 11 stars, handling a key that can trade; scope the Robinhood API key to read-only unless you mean to trade, and use IP allowlisting if offered.
- **[EklavyaSehraway/Robinhood-Mcp-Trader](https://github.com/EklavyaSehraway/Robinhood-Mcp-Trader)** (10 stars, last push 2026-07-13, no license). **Not an MCP server.** A weekly swing-trading app (Python backend, React dashboard, Claude on AWS Bedrock for news review) that runs in paper mode. The README says live execution through the first-party Robinhood MCP is "not yet wired in code". It needs your AWS Bedrock keys, not Robinhood credentials. README read 2026-11-11.
