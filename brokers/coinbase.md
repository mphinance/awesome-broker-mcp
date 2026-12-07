---
name: Coinbase
region: Global (crypto)
status: official
trading: true
server_type: remote + local
source_url: https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/coinbase-mcp
last_verified: 2026-12-07
---

# Coinbase

## Overview

Coinbase now has **two separate agent products**, and the earlier version of this page
only described one of them.

1. **Coinbase for Agents ("Coinbase MCP")**: trades your actual Coinbase account (spot
   crypto, US stocks, US futures, and for eligible accounts international perpetuals and
   Deribit dated futures) through Advanced Trade. Remote MCP at
   `https://agents.coinbase.com/mcp` with Coinbase OAuth, or a local `coinbase` CLI with
   a CDP API key. This is the one that answers "can my agent trade my Coinbase balance."
   The earlier "this may not be the right fit for spot trading" caveat is **out of date**.
2. **CDP CLI MCP (`cdp mcp`)**: the original entry: Coinbase Developer Platform onchain
   wallets (EVM + Solana), signing, swaps. Wallet/onchain infrastructure, not the
   exchange. Still exists and unchanged in kind.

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
**allowlists clients**: supported today are ChatGPT, Grok, Grok Bot, Muse, Hermes, Supertake,
Perplexity Computer, Claude, Claude Code and Codex CLI (Hermes and Supertake are new since
October). On the approval screen you choose which portfolios the agent can touch. An
unauthenticated POST to the endpoint returns 401. The docs' one-line start is to tell an agent
"Set up coinbase.com/skill.md".

ChatGPT has two routes: a custom MCP connection (automated, supports x402 and Global
Derivatives, no Coinbase confirmation card) and an official Coinbase plugin (US users,
Coinbase confirmation cards for order placement, edits, cancels and USD-USDC conversions, no
Global Derivatives).

**Coinbase for Agents (local CLI).** `npm i -g @coinbase/coinbase-cli` (Node 22+), create a
CDP API key scoped to chosen portfolios with Trade and Transfer enabled, then
`coinbase env live --key-file <key.json>`. Coinbase recommends this path as the most
consistent for executing trades. The CLI also starts a **local stdio MCP server** with
`coinbase mcp` (new in the docs since October), e.g.
`claude mcp add --scope user --transport stdio coinbase -- coinbase mcp`, using your CDP key
(prefer `COINBASE_KEY_ID` / `COINBASE_KEY_SECRET` env vars over `--allow-plaintext-secrets`).
npm lists `@coinbase/coinbase-cli` latest 0.0.11 (2026-10-30).

**CDP CLI MCP.** `cdp mcp` (from `@coinbase/cdp-cli`) starts a local MCP server over
**stdio**. Point an agent at `https://docs.cdp.coinbase.com/cdp-cli/skill.md` and it will
install the CLI, walk through API key creation, and verify the connection. Claude Code:
`claude mcp add --scope user --transport stdio cdp -- cdp mcp`.

## Trading scope

**Coinbase for Agents** (per the Coinbase MCP docs and agent skill): spot crypto (900+
pairs), eligible US equities (`TICKER-QUOTE` ids such as `AAPL-USD`), and US derivatives
(CFM dated futures, needs account approval, default portfolio only), plus Global Derivatives
(`GLOBAL_PERP` international perpetuals and `GLOBAL_FUTURE` Deribit dated futures; eligible
accounts only, no order preview, a supported MCP connection other than the official ChatGPT
plugin). Orders execute
through Coinbase Advanced Trade, so Advanced Trade fees and eligibility apply.
Order tools: `orders_preview`, `orders_create`, `orders_list`, `orders_get`,
`orders_fills`, `orders_edit`, `orders_cancel`, `orders_close_position`. Market and limit
orders are documented; equities regular-hours market orders only, extended sessions take
whole-share limit orders. Also portfolios (list/get/create/edit/delete), `transfer`
between your own portfolios, `convert_quote` / `convert_execute` / `convert_get` conversions,
fee tier, and x402 micropayments (USDC on Base, 5 USDC per-payment cap per
`coinbase-for-agents/skill.md`) for paid research data. "Coming soon" per the docs:
prediction markets and more asset classes.

**CDP CLI MCP** (`cdp mcp`): every CDP endpoint as a typed `cdp_*` tool, generated from
the OpenAPI spec: create accounts/wallets, sign messages and transactions, the
encode-sign-send pipeline, **token swaps**, smart accounts (ERC-4337), policy engine,
onramp, x402. The page no longer gives a bundled-skill count (earlier text said 14; that
number could not be re-confirmed). Closer to "AI agent with a crypto wallet" than "AI
agent trading your Coinbase portfolio."

## Safety / guardrails

**Coinbase for Agents** can place real orders. Controls Coinbase documents:

- Portfolio scoping at OAuth approval or in the API key's Accounts scope. Coinbase's
  advice is a dedicated portfolio funded only with what you will risk.
- **Server-side order spend limits (new since October).** At
  `coinbase.com/settings/agents` you can set a per-order maximum and a rolling 24-hour
  maximum, in USD. Coinbase refuses over-limit orders (create, and edits that change size or
  price), a limit of 0 pauses all agent orders, and cancels are never blocked. Limits cover
  spot, futures, equities and international derivatives, and ChatGPT confirmation-card
  orders. They do not apply to closing a position, attached TP/SL exits, converts or
  transfers. **If you set none, orders are uncapped** ("no default system spend cap"). The
  agent can read them via the remote-only `agent_controls_get` tool. Orders are valued at
  submission without fees, so a market order can fill above its estimate; use `quote_size`.
  The docs also say no tool can send funds outside your Coinbase account.
- Granular OAuth scopes advertised in the protected-resource metadata (re-fetched
  2026-12-07; the file grew since October): `mcp:portfolios:read/update`, `mcp:accounts:read`,
  `mcp:orders:read/create/delete`, `mcp:trades:read/create`, `mcp:transfers:create`,
  `mcp:products:read`, plus `retail:subaccount:{general,trade,transfer}:{read,write}`.
  A read-only grant is possible in principle; the docs tell agents not to restrict scopes
  unless asked.
- API-key Transfer permission moves funds between your own portfolios only, no external
  withdrawals.
- `orders_preview` and `client_order_id` idempotency exist but are **not forced**.
  Equity previews can be unavailable, and Global Derivatives have no preview at all. There is no documented draft-then-approve step or
  per-order size cap. Confirmation behaviour is up to the client: Coinbase's own testing
  notes say Claude previews and asks in chat, ChatGPT creates the order in one turn, and
  some hosted high-reasoning modes draft but do not execute.
- x402 payments are irreversible; Coinbase enforces server-side x402 payment limits (separate
  from order spend limits), but any session or daily research budget you give the agent in a
  prompt is only an instruction.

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
  come from Coinbase's docs (`coinbase-mcp` markdown export, `coinbase-for-agents/skill.md`,
  `cdp-cli-mcp`), the OAuth protected-resource metadata, and an unauthenticated probe of the
  endpoint (401). The coinbase-mcp docs page ballooned from 22 KB to 425 KB in HTML since
  October because it now embeds per-client setup tabs, not because of a new product.
  The authoritative tool list is whatever `tools/list` returns on your connection.
- Aggregators that list Coinbase (Trade It and others) are a separate path from the above.

## Sources

Checked directly on 2026-12-07:

- <https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/coinbase-mcp> (markdown export)
- <https://docs.cdp.coinbase.com/coinbase-for-agents/skill.md>
- <https://docs.cdp.coinbase.com/get-started/tools/cdp-cli-mcp> (markdown export)
- <https://docs.cdp.coinbase.com/cdp-cli/skill.md> (now routes Coinbase-account requests to coinbase.com/skill.md)
- <https://docs.cdp.coinbase.com/llms.txt>
- <https://agents.coinbase.com/.well-known/oauth-protected-resource> (scopes)
- `POST https://agents.coinbase.com/mcp` unauthenticated returns 401; `POST https://wallet-mcp.coinbase.com/mcp` also 401 (Wallet MCP still only skimmed)
