---
name: Robinhood
region: US
status: official
trading: true
server_type: remote
source_url: https://robinhood.com/us/en/support/articles/onboarding-an-external-agent/
last_verified: 2026-12-07
---

# Robinhood

## Overview

Robinhood's first-party Trading MCP, part of **Robinhood Agents** (the product was
"Agentic Trading"; `/us/en/agentic-trading/` now 301-redirects to
[`/us/en/agents/`](https://robinhood.com/us/en/agents/)). Two separate things live under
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

A POST `initialize` still returns 401 with an OAuth `WWW-Authenticate` header (re-probed
2026-12-07). Robinhood's support article also documents ChatGPT (Developer Mode), Codex, Codex CLI
(`codex mcp add robinhood-trading --url ...`), Cursor and Grok, and says Perplexity,
OpenClaw, Replit, AWS Quick, Poke and any localhost platform work with the same URL.

**Account setup**: you need a primary individual investing account in good standing.
Authenticating triggers onboarding that opens the MCP account (a self-directed
individual account; the 10-account self-directed cap includes it). The agent cannot open
it for you.

## Trading scope

Per Robinhood's *Trading with your agent* article: **long equities, options and crypto
orders**. Order types: market (share-based), market (dollar-based), limit, stop limit,
stop market. The tool list groups are account/portfolio, watchlist, market data,
equities, options and crypto. **Futures are not listed.** **Agents cannot place
multi-leg options orders** (the article says you can still place those yourself in the
app). Your agent can trade crypto but cannot transfer, stake or lend it, and agentic crypto
trading is unavailable in some states, including New York. Crypto additionally requires a
Robinhood Crypto account matching your MCP account and acceptance of the updated crypto
agreement; the agent cannot open one.

The article's tool tables (re-read 2026-12-07, now expanded and no longer collapsed) list
**103 tools**, 101 of them available to external agents (`get_equity_news` and
`get_earnings_transcript` are built-in-agent only). Order-side tools: `review_*` and
`place_*` / `cancel_*` for equity, option and advanced orders, `preview_crypto_order`,
`place_crypto_order`, `cancel_crypto_order`, `exercise_option`, `cancel_option_exercise`.
Other groups: account/portfolio (incl. realized P&L, trade approvals), watchlists, market
data (quotes, L2 book for up to 4 stocks, fundamentals, SEC filings, earnings, analyst
ratings, politician trades), scanner, alerts, and 13 Robinhood Legend chart tools
(external agents only). **Banking tools** (`get_credit_card_account`,
`get_credit_transactions`, `get_bank_accounts`, `get_banking_transactions`) are listed for
external agents, read-only. The article does not define what "advanced orders" are.

Trades are confined to the MCP account. Reads are **not**: the agent gets read access to
*all* your Robinhood accounts, including account numbers, positions, balances and full
order history.

## Safety / guardrails

- **Trade approvals** (agent proposes, you place it in the app): **on by default for
  built-in agents, off by default for MCP accounts.** The marketing page says "on by
  default"; the support article says that applies to built-in agents only. For an
  external agent you must turn it on yourself: Agent Settings → Safety Controls.
  Even with it off, Robinhood says "certain trades may still require your approval."
- Agent-facing trade-approval tools exist: `get_trade_approvals`,
  `decline_trade_approval`, `get_trade_approval_setting` (no tool to approve; approval
  happens in the app, per the article)
- For built-in agents only, in California and Connecticut trade approvals must stay on
  for crypto trades
- Dedicated, separately funded MCP account
- Disconnect anytime from the app
- Notification on every trade (from the earlier verification; not restated in the pages
  read on 2026-10-09)

## Caveats

- Robinhood's own disclosure: *"Robinhood does not control, supervise, monitor,
  recommend, or audit these AI agents."* Full responsibility sits with the user.
- Read scope is wider than trade scope: connecting an external agent exposes your other
  accounts' numbers and history to that agent and its AI provider.
- Built-in agents have their own token billing ($5 starting balance, then prepaid) and
  Agent Apps subscriptions. Both apply only to Robinhood-hosted agents, not MCP.
  "Agent Loops" (scheduled continuous trading) is marked "Coming soon."
- Tool names come from the support article, not from an MCP `tools/list` call (the endpoint
  needs OAuth, which we did not do). Parameters and the semantics of `advanced orders` were
  not read. Not tested with a live account.
- Robinhood now publishes `https://robinhood.com/llms.txt` (new since the 2026-10-12
  snapshot). It is a marketing site index; its only agent item is the **Agentic Credit Card**
  page. There is still no `openapi.json` that we found. Watch the support articles:
  [onboarding](https://robinhood.com/us/en/support/articles/onboarding-an-external-agent/),
  [trading with your agent](https://robinhood.com/us/en/support/articles/trading-with-your-agent/).

## Related, separate server: Robinhood Banking MCP

The Agentic Credit Card (virtual card for an AI agent, 3% cash back per the product page)
is built on a **separate** endpoint, `https://banking-agent.robinhood.com/mcp/banking`
(`claude mcp add robinhood-banking --transport http ...`). Per Robinhood's support article
it gives the agent read access to the virtual card's number, policies and transaction
history for cards you authorize; it does not browse or buy for you. It is a payments
card, not a brokerage route, so it is outside this directory's scope and we did not
verify it beyond the support article and an unauthenticated POST (401, so it is live
behind OAuth).
