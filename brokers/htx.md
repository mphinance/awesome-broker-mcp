---
name: HTX
region: Global
status: official
trading: true
server_type: n/a  # no MCP server; official htx-cli plus skills pack
trading_via: official     # htx-cli driven by official skills
paper_mode: none          # no paper or testnet mode found
confirm_step: tool-flow   # README claims mandatory manual confirmation on writes, unverified
auth: api-key             # HTX_API_KEY and HTX_SECRET_KEY
asset_classes: [crypto, futures]  # spot and USDT-M futures
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://github.com/htx-exchange/htx-skills-hub
last_verified: 2026-12-12
confidence: medium
---

# HTX

## Overview

HTX (formerly Huobi) publishes an official CLI plus skills pack for AI agents: `htx-exchange/htx-skills-hub` (MIT, 19 stars, repo created 2026-03-12, last push 2026-10-26). There is no MCP server; agents drive a local `htx-cli` binary through 16 `SKILL.md` skills.

## How to connect

```bash
curl -fsSL https://github.com/htx-exchange/htx-skills-hub/releases/latest/download/install.sh | bash
htx-cli skill install all
```

Auth: `HTX_API_KEY` and `HTX_SECRET_KEY` environment variables, or `htx-cli config set-key` and `set-secret`. The README says the key never leaves the machine. The installer checks the binary against `SHA256SUMS`; `HTX_REQUIRE_ATTESTATION=1` also verifies build provenance.

## Trading scope

Skills: spot market, account and trading; futures market, account and trading; funding rate, open interest, elite positioning, liquidation stream, mark price, settlement; technical, derivatives and sentiment analysis; market overview. Spot and USDT-M futures order execution.

## Safety / guardrails

The README states all write operations require mandatory manual confirmation. We did not verify this in the skill files.

## Caveats

- No MCP endpoint, so no probe. The README claim of confirmation on writes is unverified beyond the README.
- No paper or testnet mode found.
- Community MCP servers for HTX exist (keyless ticker and depth only); prefer the org repo.

## Sources

Checked directly on 2026-11-11:

- <https://github.com/htx-exchange/htx-skills-hub>
