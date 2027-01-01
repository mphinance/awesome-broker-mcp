---
name: HTX
region: Global
status: official
trading: true
server_type: n/a  # no MCP server; official htx-cli plus skills pack
trading_via: official     # htx-cli driven by official skills
paper_mode: none          # no paper or testnet mode found
confirm_step: tool-flow   # spot and futures writes are dry runs until --confirm, which the agent can add itself
auth: api-key             # HTX_API_KEY and HTX_SECRET_KEY
asset_classes: [crypto, futures]  # spot and USDT-M futures
bracket_orders: unknown  # take-profit/stop-loss is a separate futures command
oco_close: unknown
cancel_replace: unknown
close_position: partial  # futures lightning-close-cross only
trailing_stop: unknown
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://github.com/htx-exchange/htx-skills-hub
last_verified: 2027-01-01
confidence: medium
---

# HTX

## Overview

HTX (formerly Huobi) publishes an official CLI plus skills pack for AI agents: `htx-exchange/htx-skills-hub` (MIT, 19 stars, repo created 2026-03-12, last push 2026-10-26; stars from 2026-11-11). There is no MCP server; agents drive a local `htx-cli` binary through `SKILL.md` skills (the README says 16; the tree has 17).

## How to connect

```bash
curl -fsSL https://github.com/htx-exchange/htx-skills-hub/releases/latest/download/install.sh | bash
htx-cli skill install all
```

Auth: `HTX_API_KEY` and `HTX_SECRET_KEY` environment variables, or `htx-cli config set-key` and `set-secret`. The README says the key never leaves the machine. The installer checks the binary against `SHA256SUMS`; `HTX_REQUIRE_ATTESTATION=1` also verifies build provenance.

## Trading scope

Skills: spot market, account and trading; futures market, account and trading; funding rate, open interest, elite positioning, liquidation stream, mark price, settlement; technical, derivatives and sentiment analysis; market overview. Spot and USDT-M futures order execution, including cross-margin commands for take-profit/stop-loss on a position (`tpsl-cross`) and a market close (`lightning-close-cross`).

## Safety / guardrails

- **Dry run by default.** In the CLI source, the spot and futures trading writes only print the request they would send. They execute when `--confirm` is passed or `HTX_CONFIRM_WRITES` is set. Spot account transfers are refused without confirmation.
- The output and the skills tell the agent to show the parameters and get explicit confirmation first, but the agent types `--confirm` itself, so this is a speed bump and not human approval. Never set `HTX_CONFIRM_WRITES` for an unattended agent.

## Caveats

- No MCP endpoint, so no probe. We read the source and did not run the CLI.
- No paper or testnet mode found.
- Community MCP servers for HTX exist (keyless ticker and depth only); prefer the org repo.

## Sources

Checked directly on 2027-01-01:

- <https://github.com/htx-exchange/htx-skills-hub> (README, `src/commands`, trading and account skills)
