---
name: Polymarket
region: Global
status: community
trading: true
server_type: local
source_url: https://github.com/BrainDAO/mcp-polymarket
last_verified: 2026-12-07
confidence: medium
---

# Polymarket

## Overview

No first-party Polymarket MCP server was found (re-checked 2026-12-07). The official
`Polymarket` GitHub org has a `polymarket-cli` (2,925 stars, v0.1.5 2026-03-10, last push
2026-05-26) and an `agent-skills` repo (207 stars, last push 2026-02-19); neither mentions MCP in
its README (grep), and `docs.polymarket.com/llms.txt` has no MCP mention. Its older `agents` repo
is archived. The community field is large but fragmented.
`BrainDAO/mcp-polymarket` (formerly IQAIcom; npm `@iqai/mcp-polymarket`, 22 stars, v0.1.0 released
2026-08-10, last push 2026-11-12, not archived) is trading-capable via an optional
`POLYMARKET_PRIVATE_KEY`. Read-only alternatives exist for data-only use.

## How to connect

```bash
npx @iqai/mcp-polymarket  # set POLYMARKET_PRIVATE_KEY to enable trading tools; omit for read-only
```

## Trading scope

Polymarket outcome tokens: market and limit orders, open-order management, portfolio/position
tracking, and an approvals tool that grants the pUSD and Conditional Token approvals needed for
Polymarket V2 trading (README; V2 and pUSD notation is new since v0.0.18). Trading tools only
activate when a wallet private key is supplied; without it the server is read-only market data.

## Safety / guardrails

- New in the current README: `POLYMARKET_MAX_ORDER_USD` (per-order pUSD notional cap) and
  `POLYMARKET_MAX_SESSION_USD` (cumulative cap while the server runs). Over-limit orders return
  `ORDER_LIMIT_EXCEEDED` and are never signed. Both default to no limit, so they only help if you
  set them. The README says to set them whenever trading is enabled and notes hosts that
  auto-approve tool calls.
- Trading tools carry the MCP `destructiveHint` annotation, so hosts that respect it will ask first.
- There is no exchange-side revocation for a leaked wallet key. Use a dedicated wallet with only
  the funds you are willing to risk.

## Caveats

- NOT official: IQAI/BrainDAO is a third party, not Polymarket. The IQAIcom URL redirects to
  BrainDAO/mcp-polymarket (the API now reports that name); the npm package name
  `@iqai/mcp-polymarket` is the stable identifier.
- Trading requires handing a wallet private key to a third-party hobby server that
  signs on-chain orders. This is a materially higher risk posture than an API-key
  broker integration — key compromise means direct loss of wallet funds, with no
  exchange-side revocation.
- For read-only use, aryankeluskar/polymarket-mcp is confirmed and claims high usage
  (self-reported '#6 on Smithery, 50k+ tool calls/month'); it needs no Polymarket
  auth. That usage claim is self-reported and unverified.
- Repos claiming very large tool counts (demwick/polymarket-agent-mcp '48 tools',
  caiovicentino/polymarket-mcp-server '45 tools' with 'enterprise-grade safety')
  appeared in search results but I did NOT fetch them — do not list their specifics
  without verification.
- Region marked Global; I did not verify Polymarket's current US retail availability
  or regulatory status, so do not present a US-eligibility claim from this entry.
- Confidence medium, not high: the negative on an official server rests on search
  absence, and I verified only two of the six community repos.

## Sources

Checked directly on 2026-12-07:

- <https://github.com/BrainDAO/mcp-polymarket> (README, releases) and npm registry (`latest` 0.1.0)
- <https://github.com/Polymarket> (org repo list, `polymarket-cli`, `agent-skills`, `agents`)
- <https://docs.polymarket.com/llms.txt>

Earlier (2026-07-16): <https://github.com/aryankeluskar/polymarket-mcp> (not re-checked now).
