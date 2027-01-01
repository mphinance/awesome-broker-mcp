---
name: MEXC
region: Global
status: official
trading: true
server_type: local
trading_via: official
paper_mode: none           # no testnet or paper mode found in README
confirm_step: tool-flow    # confirmation_required then confirm=true when host has no dialog
auth: api-key              # API profiles under ~/.mexc
asset_classes: [crypto, futures]   # spot plus contract/futures
bracket_orders: yes  # spot place takes optional take-profit and stop-loss
oco_close: partial  # spot place-oco only
cancel_replace: yes  # spot modify is a cancel-and-replace; contract change-limit-order
close_position: partial  # contract close-all closes every futures position
trailing_stop: yes  # spot place-track, contract trackorder-place
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://github.com/mexcdevelop/mexc-cli
last_verified: 2027-01-01
confidence: medium
---

# MEXC

## Overview

MEXC publishes an official CLI for terminals and AI agents (`mexcdevelop/mexc-cli`, MIT, npm `@mexc-ai/cli`, 5 stars, latest release v0.0.26 on 2026-11-23, pre-1.0). The same operation registry generates Markdown skill documents and a local stdio MCP server. 309 operations across spot, contract, futures, earn and activity. The README says 63 need no credentials; the v0.0.26 release notes say 67.

## How to connect

```bash
npm install -g @mexc-ai/cli
mexc skills install --agent claude-code
claude mcp add-json -s user mexc-spot '{"type":"stdio","command":"mexc","args":["mcp","spot","--read-only"]}'
```

Auth: API profiles stored under `~/.mexc`, set by the user with `mexc profile set <name>` in their own terminal. The README tells agents not to configure keys themselves.

## Trading scope

MCP tools per domain: spot 125, contract 117, financial-openapi 51, activity 8. Uploads, downloads and WebSocket operations are not exposed.

Spot `place` takes optional take-profit and stop-loss, `place-oco` sends an OCO pair and `modify` is a cancel-and-replace. On contracts, `change-limit-order` changes price and volume and `close-all` closes every position. Trailing orders are `place-track` (spot) and `trackorder-place` (contract).

## Safety / guardrails

- `--read-only` removes write tools from the MCP server. The README's own MCP examples use it.
- Without it, a host with a confirmation dialog shows one; a host without one gets `confirmation_required` and must call again with `confirm=true`.
- CLI writes need confirmation; `--yes` skips it and agents are told not to add it unprompted. `--dry-run` loads no credentials and sends nothing. `MEXC_READ_ONLY=true` makes every command read-only.
- Since v0.0.26 (breaking), cancelling every open spot order needs an explicit `--all` (`all: true` over MCP), and spot order price, quantity and amount are validated locally before sending.

## Caveats

- No hosted endpoint, so no live probe. Tool counts are from the README, not from a tool listing.
- No testnet or paper mode found in the README.
- Pre-1.0: the README warns breaking changes are possible.

## Sources

Checked directly on 2027-01-01 (v0.0.26 is still the latest release):

- <https://github.com/mexcdevelop/mexc-cli> (README, v0.0.26 release notes, spot and contract `SKILL.md`)
