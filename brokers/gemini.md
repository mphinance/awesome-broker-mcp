---
name: Gemini
region: US (regulated US exchange)
status: official
trading: true
server_type: remote + local
source_url: https://developer.gemini.com/tools/mcp-server
last_verified: 2026-12-07
confidence: high
---

# Gemini

## Overview

Gemini has **two official MCP surfaces**, and the earlier version of this page only described one.

1. **Local open-source server** (gemini/developer-platform, `packages/mcp-server`): API-key
   based, can place orders, move funds and stake. Runs on your machine over stdio.
2. **Hosted "Gemini MCP"** at `https://api.gemini.com/mcp` (streamable HTTP, OAuth): public
   market data plus OAuth-protected account reads. Its own initialize response says
   "read-only access", and Gemini's docs list it as read-only (no order or transfer tools).
   A live JSON-RPC `initialize` on 2026-12-07 returned 200 as `gemini-mcp` v0.1.0; no tool
   was called and no auth was attempted. The repo's `mcp-plugin` points at this URL.

Gemini also ships modular agent skills and a TypeScript SDK (`@gemini-markets/sdk`); the
Gemini API CLI is "in development" per the docs.

## How to connect

Local server (can trade). Node 22.4+ per the docs:

```bash
git clone https://github.com/gemini/developer-platform.git
cd developer-platform/packages/mcp-server && npm install && npm run build
claude mcp add gemini -s user -e GEMINI_API_KEY=<key> -e GEMINI_API_SECRET=<secret> -- node <repo_root>/packages/mcp-server/dist/index.js
```

Add `GEMINI_ACCOUNT=primary` for a Master key (`master-...`), and
`GEMINI_API_NONCE_MODE=time-based` for keys created with "Uses a time based nonce" (keys from
Agentic onboarding are time-based). For the sandbox set `GEMINI_API_BASE_URL=https://api.sandbox.gemini.com`,
`GEMINI_SDK_ENV=sandbox` and `GEMINI_WS_URL=wss://ws.sandbox.gemini.com` with sandbox keys.

Hosted read-only server: add `https://api.gemini.com/mcp` as a remote HTTP MCP server and
complete the OAuth flow. Protected-resource metadata advertises scopes `addresses:read`,
`balances:read`, `history:read`, `orders:read` (all read scopes). The `claude mcp add` syntax
for it was not run here.

## Trading scope

Local server: the README says 50+ tools; grepping the source registered 89 `gemini_*`
tool names (includes alert tools). Categories: market data, orders (place, cancel,
cancel-all, status, active orders, history, volume), funds (balances, transfers, internal
transfer, deposit addresses, **withdrawals** crypto and fiat, bank accounts), account and
sub-accounts, margin, staking (stake/unstake), prediction markets (place/cancel orders, read
events and contracts, `GEMI-` symbols), clearing-order tools, and a persistent native-OS
alerts daemon (launchd, systemd --user, Task Scheduler). Includes a sandbox and per-agent
subaccounts with isolated balances.

Hosted server: market data (ticker, symbols, order book, candles, trades), prediction-market
event reads, network/asset metadata, and account reads (balances, orders, trades, derivative
positions). No write tools documented.

## Safety / guardrails

- Local server: tools tagged destructive (per the server instructions: orders, transfers, withdrawals, stake/unstake, mass-cancel; I did not enumerate every tag) carry `destructiveHint`, and the
  server refuses the call unless the arguments include `confirm: true` (source:
  `server.ts`, `requiresConfirmation`). The `confirm` flag is set by the calling model, so
  like Kraken's `acknowledged` it is a speed bump and not human approval; rely on your
  client's tool-approval prompt too. Server instructions tell the model to present a summary
  and get explicit user confirmation first.
- All tool output is wrapped in `<tool-output server="gemini-mcp">` markers and described
  to the model as untrusted data (prompt-injection mitigation), with control characters
  stripped.
- API-key roles are the real limit: do not give the key withdrawal rights unless needed.
  Subaccounts with isolated balances remain the recommended blast-radius control.

## Caveats

- Severe name collision: 'Gemini MCP' overwhelmingly returns Google Gemini LLM wrapper
  servers (bsmi021/mcp-gemini-server, philschmid/gemini-mcp-server,
  jamubc/gemini-mcp-tool). None of those are the exchange. The directory entry should
  disambiguate explicitly.
- Note that GEMINI_API_KEY in this context is a Gemini *exchange* credential, not a
  Google AI Studio key — a genuine footgun given the identical env var name.
- Local install requires cloning and building the repo; no one-line npx/global npm install
  was found in the README or docs.
- Repo (gemini/developer-platform): 8 stars, not archived, last push 2026-12-02, no
  GitHub releases. Tool counts are from source grep and the README, not a running server.
- Subaccounts with isolated balances are the recommended blast-radius control for
  agent trading here.
- Notable as the first regulated US exchange to offer direct AI agent trading
  integration.

## Sources

Checked directly on 2026-12-07:

- <https://developer.gemini.com/tools/mcp-server.md>, <https://developer.gemini.com/build/agent.md>,
  <https://developer.gemini.com/llms.txt>
- <https://github.com/gemini/developer-platform> (mcp-server README, `src/server.ts`,
  `src/tools`, `packages/mcp-plugin/mcp.json`)
- `POST https://api.gemini.com/mcp` initialize (no auth, no tool call) and
  `/.well-known/oauth-protected-resource/mcp`

Earlier (2026-07-16): the developer.gemini.com/agentic/agentic page, Gemini launch blog post
(re-fetched upstream-hash change was marketing churn, not re-read) and The Block coverage.
