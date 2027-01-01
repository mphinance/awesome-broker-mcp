---
name: Coinbase
region: Global (crypto)
status: official
trading: true
server_type: remote + local
trading_via: official    # Coinbase for Agents
paper_mode: unknown
confirm_step: client-only   # orders_preview not forced; the official ChatGPT plugin adds confirmation cards
auth: oauth              # remote OAuth; local CLI uses Coinbase sign-in or a CDP API key
asset_classes: [crypto, stocks, futures, prediction-markets]   # spot crypto, eligible US equities, CFM dated futures, Kalshi event contracts
bracket_orders: yes  # attached take-profit/stop-loss exits are mentioned in the safety section
oco_close: unknown
cancel_replace: yes
close_position: yes
trailing_stop: unknown
extended_hours: partial  # equities: extended sessions take whole-share limit orders only
order_tools: [orders_preview, orders_create, orders_edit, orders_cancel, orders_close_position]
has_safety: true
source_url: https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/coinbase-mcp
last_verified: 2027-01-01
---

# Coinbase

## Overview

Coinbase has **two separate agent products**.

1. **Coinbase for Agents ("Coinbase MCP")**: trades your actual Coinbase account (spot
   crypto, US stocks, US futures, prediction markets). Remote MCP at
   `https://agents.coinbase.com/mcp` with Coinbase OAuth, or a local `coinbase` CLI. This is the one that answers "can my agent trade my Coinbase balance."
2. **CDP CLI MCP (`cdp mcp`)**: Coinbase Developer Platform onchain
   wallets (EVM + Solana), signing, swaps. Wallet/onchain infrastructure, not the
   exchange.

There is also a third, **Wallet MCP** (`wallet-mcp.coinbase.com`, Coinbase Wallet / Base
account: balances, send, swap, sign, x402, third-party DeFi plugins). It is documented in
the same CDP docs but was only skimmed here; not covered further.

## How to connect

**Coinbase for Agents (remote MCP).** Claude Code:

```
claude mcp add coinbase --transport http https://agents.coinbase.com/mcp
```

then `/mcp` > coinbase > Authenticate and sign in with Coinbase. On Claude web/desktop,
add a custom connector with that URL. No CDP API key is needed on the remote path. Coinbase
**allowlists clients**: supported today are ChatGPT, Grok, Grok Bot, Muse, Perplexity
Computer, Hermes, Supertake, Claude, Claude Code and Codex CLI. Dynamic Client Registration and Client ID
Metadata Documents are supported, but Coinbase still approves clients by allowlist, so a
successful registration does not grant every account, scope or tool. On the approval screen you choose which
portfolios the agent can touch. An unauthenticated POST to the endpoint returns 401.

**Coinbase for Agents (local CLI).** `npm i -g @coinbase/coinbase-cli` (Node 22+), then either
sign in with `coinbase env live --login` (default portfolio only, needs an OS keychain and your own
terminal), or create a CDP API key scoped to chosen portfolios with Trade and Transfer enabled and run
`coinbase env live --key-file <key.json>`. `coinbase mcp` serves the same account over local stdio.
Coinbase labels the remote MCP "Recommended" but calls the CLI the most reliable for executing trades.

**CDP CLI MCP.** `cdp mcp` (from `@coinbase/cdp-cli`) starts a local MCP server over
**stdio**. Point an agent at `https://docs.cdp.coinbase.com/cdp-cli/skill.md` and it will
install the CLI, walk through API key creation, and verify the connection. Claude Code:
`claude mcp add --scope user --transport stdio cdp -- cdp mcp`.

## Trading scope

**Coinbase for Agents** (per the Coinbase MCP docs and agent skill): spot crypto (900+
pairs), eligible US equities (`TICKER-QUOTE` ids such as `AAPL-USD`), and US derivatives
(CFM dated futures, needs account approval, default portfolio only; futures market orders take `base_size` in contracts).
The docs now also list **Global Derivatives** for eligible non-US accounts: international
perpetuals and Deribit dated futures can be traded (no order preview for these); Deribit options
are discovery and position reads only.
Isolated agent portfolios are spot crypto only. Orders execute
through Coinbase Advanced Trade, so Advanced Trade fees and eligibility apply.
Tool names carry a `coinbase_` prefix on the core server (for example `coinbase_portfolios_list`).
Order tools: `orders_preview`, `orders_create`, `orders_list`, `orders_get`,
`orders_fills`, `orders_edit`, `orders_cancel`, `orders_close_position`. Market and limit
orders are documented; equities regular-hours market orders only, extended sessions take
whole-share limit orders. Also portfolios (list/get/create/edit/delete), `transfer`
between your own portfolios, USDC/USD conversions, fee tier, and x402 micropayments
(USDC on Base) for paid research data. "Coming soon" per the docs:
more asset classes.

**Prediction markets** (Kalshi event contracts) are live for eligible US accounts after futures
onboarding: market orders only, default portfolio only, through `coinbase_markets_events_list`,
`coinbase_trading_order_preview` and `coinbase_trading_order_create`. Coinbase says it is aware of
problems with these orders in Muse and in Claude web, desktop and mobile, and recommends ChatGPT,
Grok or CLI v0.0.15+.

**CDP CLI MCP** (`cdp mcp`): every CDP endpoint as a typed `cdp_*` tool, generated from
the OpenAPI spec: create accounts/wallets, sign messages and transactions, the
encode-sign-send pipeline, **token swaps**, smart accounts (ERC-4337), policy engine,
onramp, x402. The page no longer gives a bundled-skill count (earlier text said 14; that
number could not be re-confirmed). Closer to "AI agent with a crypto wallet" than "AI
agent trading your Coinbase portfolio."

## Safety / guardrails

**Coinbase for Agents** can place real orders. Controls Coinbase documents:

- **Server-side order spend limits**: a maximum per order and per
  rolling 24 hours, set at coinbase.com/settings/agents and checked on every new or edited order
  (0 pauses agent orders). **They are optional: with none set, orders are not capped.** They do not
  cover closing a position, attached take-profit/stop-loss exits, converts or transfers.
- **Automatic stop**, also server-side and **off until you set it**: pick a max drop (1 to 100%), and
  an agent is stopped when a portfolio it trades in falls that far below its high. It is checked on
  creates, edits, closes, converts and transfers, never on cancels. Resuming needs 2FA. The agent can
  read its limits and stop state with `agent_controls_get`.
- **Official ChatGPT plugin** (U.S. users): order placement, edits, cancellations and USD-USDC
  conversions go through Coinbase confirmation cards. A custom MCP connection to the same server
  adds no Coinbase card.
- Portfolio scoping at OAuth approval or in the API key's Accounts scope. Coinbase's
  advice is a dedicated portfolio funded only with what you will risk.
- Granular OAuth scopes advertised in the protected-resource metadata, including
  `mcp:orders:create`, `mcp:orders:delete`, `mcp:trades:create`, `mcp:transfers:create`
  and read-only scopes (`mcp:orders:read`, `mcp:portfolios:read`, `mcp:products:read`).
  A read-only grant is possible in principle; the docs tell agents not to restrict scopes
  unless asked.
- API-key Transfer permission moves funds between your own portfolios only, no external
  withdrawals.
- `orders_preview` and `client_order_id` idempotency exist but are **not forced**.
  Equity previews can be unavailable. Outside the ChatGPT plugin there is no documented
  draft-then-approve step. Confirmation behaviour is up to the client: Coinbase's own testing
  notes say Claude previews and asks in chat, ChatGPT creates the order in one turn, and
  some hosted high-reasoning modes draft but do not execute.
- No tool can withdraw to an external address, except that x402 payments leave the account and are
  irreversible. The agent skill gives a server-side cap of 5 USDC per payment; any
  session or daily budget you give the agent is only a prompt instruction.

**CDP CLI MCP:** Claude Code prompts before every MCP tool call by default. Coinbase's
suggested `.claude/settings.json` auto-approves `cdp_env`, `cdp_help`, `cdp_template` and
`cdp_*_list` / `cdp_*_get`, while mutating operations (create, update, delete, sign,
send) still require confirmation. Policy-scoped delegation and KYC tie are Coinbase's
framing.

## Caveats

- Which product are you on? `agents.coinbase.com/mcp` trades your Coinbase account;
  `cdp mcp` is onchain wallet infrastructure. Different auth, different risk.
- Coinbase for Agents is new and client-allowlisted; "supported" harness list will change.
  Tool availability depends on client and account eligibility, and the dedicated ChatGPT
  trading integration does not expose x402 tools.
- Not independently tested: no live OAuth session or order was run for this check. Claims
  come from Coinbase's docs (`coinbase-mcp`, `coinbase-for-agents/skill.md`, `cdp-mcp`),
  the OAuth protected-resource metadata, and an unauthenticated probe of the endpoint (both 2026).
  The authoritative tool list is whatever `tools/list` returns on your connection.
- Coinbase's docs index (`llms.txt`) now also lists an **Agentic Wallet** suite (`awal` CLI, plus a
  separate Agentic Wallet MCP via `npx @coinbase/payments-mcp`) for x402 payments and, on the CLI,
  send and trade. The MCP variant only discovers and pays for services. Not covered further here.
- **Agent skills caveats (docs/skills/coinbase.md, repos read as files, nothing executed):**
  Coinbase's own `coinbase/agentic-wallet-skills` (`awal` CLI, onchain wallet, not the brokerage
  account) has **no confirmation step and no default spend cap** on `send` and `trade`: a single
  `npx awal send '$5.00' 0x...` moves real USDC at the agent's discretion. Separately, the
  community `visusnet/coinbase-mcp-server` ships a `coinbase-trading` skill that runs **fully
  autonomously** ("without confirmation"), and its `.claude/settings.json` **pre-allows**
  `create_order`, `cancel_orders`, `edit_order`, `close_position`, `commit_convert_trade`,
  `move_portfolio_funds` and other fund-moving tools, switching off Claude Code's permission
  prompt for them. Create its API key without transfer or withdraw permission.
- Aggregators that list Coinbase (Trade It and others) are a separate path from the above.

## Other repos (not endorsed by Coinbase)

READMEs re-read 2027-01-01; star counts are from 2026-11-11. Source code was not read.

- **[visusnet/coinbase-mcp-server](https://github.com/visusnet/coinbase-mcp-server)** (community, local HTTP server on port 3005, run from a clone: the npm package `coinbase-mcp-server` was unpublished on 2026-01-13; 7 stars, MIT, not archived). Places real orders: the README claims 74 tools, including create, edit, cancel and preview orders, portfolios and fund moves between them, converts, and futures and perpetuals positions, plus indicator tools. It also ships a `/trade` Claude skill (1 `SKILL.md`) that runs an autonomous trading loop. Guardrails per the README: a `dry-run` mode for the skill, a "real money" warning, and a recommendation to use read-only or test keys; no server-side order approval is described. **Caution:** it needs a Coinbase CDP API key and EC private key in a `.env` on your machine, and the skill is designed to trade unattended. Tiny, new-ish repo with a one-person maintainer.
- **[OrestisStefanou/CoinbaseMcpServer](https://github.com/OrestisStefanou/CoinbaseMcpServer)** (community, local, Python 3.13 with `uv`; 0 stars, last push 2026-08-22, **no license file**). Five tools: product search, portfolio list, portfolio breakdown, order history and `createCoinbaseOrder` (market orders only). A `READ_ONLY=true` environment variable disables the order tool, but it defaults to `false`. Credentials stay in the server environment and are not sent over MCP. **Caution:** unlicensed, zero stars, no track record, and it holds a Coinbase API key; if you try it, set `READ_ONLY=true`.
- **[rangertaha/coinbase-mcp](https://github.com/rangertaha/coinbase-mcp)** (community, local stdio Go binary; 1 star, last commit 2026-12-25, MIT, not archived; the repo name is `coinbase-mcp`, not `coinbase-mcp-server`, which returns 404). Wraps the Advanced Trade API. The README lists 46 tools in 10 toolsets, filterable with `COINBASE_TOOLSETS` and `COINBASE_TOOLS`. Public market-data tools work with no credentials. With a CDP API key and secret it also exposes accounts, portfolios and orders, where `orders_create` (market, limit, stop-limit, bracket), edit, cancel and close-position are marked as write tools, plus `orders_preview` to simulate first. Gating per the README: `COINBASE_READONLY=true` hides every mutating tool, and a view-only CDP key (`can_trade=false`) forces the same at registration. Default is not read-only, so with a trade-enabled key the order tools are live. **Caution:** one star, one maintainer, and the key lives in environment variables or a local `.env`; use a view-only key.
- **[jramkissoon/mcp-coinbase](https://github.com/jramkissoon/mcp-coinbase)** (community, local Go binary, stdio or HTTP; 0 stars, last push 2026-09-23, Apache-2.0, not archived). **Read-only public market data only:** 6 tools (spot price, candles, L2 order book, recent trades, product list, server time). README says no authentication is required and it queries Coinbase's public REST endpoints, so no credentials are involved and it cannot touch an account. Useful only as a data feed, and a zero-star repo.

## Sources

Checked directly on 2027-01-01 (the community repos above too):

- <https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/coinbase-mcp> (markdown export)
- <https://docs.cdp.coinbase.com/coinbase-for-agents/skill.md>
- <https://docs.cdp.coinbase.com/ai-agents/cdp-for-agents/cdp-mcp>

Not re-checked (`agents.coinbase.com` was unreachable from our network): the scope metadata, last read
2026-12-12, and the 401 probe, last run 2026-11-11.

- <https://agents.coinbase.com/.well-known/oauth-protected-resource> (scopes)
- `POST https://agents.coinbase.com/mcp` unauthenticated returns 401
