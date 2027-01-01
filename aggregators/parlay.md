---
name: Parlay
region: Global (prediction-market venues)
status: official
trading: false
server_type: remote
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: oauth                # bearer tokens also for Cursor/Claude Code/Cline
asset_classes: [prediction-markets]   # read-only market search
bracket_orders: no  # read-only by design
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: true
source_url: https://github.com/parlay-run/parlay-mcp
last_verified: 2027-01-01
confidence: medium
---

# Parlay

## Overview

Hosted, read-only prediction-market aggregator. It searches and compares live markets across
Polymarket, Kalshi and Limitless (real money), with Manifold as a separate sentiment-only
signal. It cannot place orders. Run by the parlay.run project; the legal operator is unconfirmed.

## How to connect

Endpoint: `https://mcp.parlay.run/mcp` (Streamable HTTP). A POST `initialize` answered 200 on
2026-12-12 (server v0.2.0, protocol 2025-11-25).

**Claude.ai**: Settings → Connectors → Add custom connector → paste the URL → OAuth.

**Cursor / Claude Code / Cline**: add the URL with header `Authorization: Bearer <token>`;
tokens come from parlay.run/settings/tokens. Claude Code needs `"type": "http"` in the JSON
entry, or it skips the server (fixed in the repo's v0.1.3 config, 2026-12-02). The Gemini CLI
extension signs in with OAuth since the same release.

You never give it venue API keys.

## Trading scope

None. Six tools, all annotated `readOnlyHint`: `search_markets`, `market_brief`,
`discover_markets`, `compare_markets`, `scan_discrepancies`, `inspect_platform`. Cross-venue
spread and discrepancy feeds are informational, not trade recommendations.

## Safety / guardrails

Read-only by design: no order placement, no positions, no custody, no venue credentials held.
Responses carry risk flags (settlement, liquidity, staleness), match confidence and a
non-recommendation disclaimer. Manifold is excluded from the real-money comparison tools.

## Caveats

- **Not a broker aggregator.** It informs prediction-market research and does not execute.
  To trade these venues use each venue's own tooling (see [Kalshi](../brokers/kalshi.md),
  [Polymarket](../brokers/polymarket.md)).
- The GitHub repo is a connection bundle only (MIT, 6 stars on 2026-12-12, created 2026-05-08,
  last commit 2026-12-29, docs only). The server itself is closed source, so its tool
  registration cannot be checked.
- Metered per its README: Free is 5 calls/month (cut from 15) on `search_markets` and
  `market_brief` only; Pro is $29/month for 150 calls on all six tools; a $9 pack adds 30
  credits.
- Young project from one org with one public repo; operator identity unconfirmed.

## Sources

Re-read on 2027-01-01: the repo README, terms and commits. The endpoint and parlay.run were not
reachable from the checking environment.

Checked directly on 2026-12-12:

- <https://github.com/parlay-run/parlay-mcp>
- <https://mcp.parlay.run/mcp>
- <https://parlay.run>
