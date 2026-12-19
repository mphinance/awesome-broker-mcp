---
name: Bitget
region: Global
status: official
trading: true
server_type: local
trading_via: official
paper_mode: available    # --paper-trading flag; live is the default
confirm_step: client-only  # ordinary orders execute immediately; only high-risk ops need confirm: true
auth: api-key            # API key, secret and passphrase
asset_classes: [crypto, futures]   # spot and futures; tokenized US stocks per Agent Hub README
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [cancelAll]
has_safety: true
source_url: https://github.com/Bitget-AI/agent-mcp
last_verified: 2026-12-12
confidence: high
---

# Bitget

## Overview

Bitget publishes an official MCP server, `@bitget-ai/bitget-agent-mcp`, in the Bitget-AI GitHub organization (MIT, repo created 2026-05-29, last push 2026-09-01). It runs as a local stdio process on the Bitget Unified Trading Account (UTA v3) API: 89 operations exposed through 14 tools (12 intent verbs plus `discover` and `raw`) rather than one tool per endpoint (`--surface full` additionally emits one tool per endpoint). It is part of Bitget Agent Hub, which also ships a `bgc` CLI, an SDK and Markdown skills.

## How to connect

```bash
npx -y @bitget-ai/bitget-agent-mcp
```

Auth: a Bitget API key, secret and passphrase in `BITGET_API_KEY`, `BITGET_SECRET_KEY` and `BITGET_PASSPHRASE`. Requests are signed locally with HMAC-SHA256 and go straight to Bitget. The `market` verb is public and needs no keys.

## Trading scope

Spot, futures, account and funds management (including internal transfers), sub-accounts, crypto loans and tax. The Agent Hub README also describes tokenized US stock trading. Modules: `account,trade,market` by default; `strategy`, `cryptoloans` and `tax` on demand.

## Safety / guardrails

- `--read-only` rejects every write (orders, transfers, cancels, withdrawals) before it reaches Bitget.
- `--paper-trading` routes signed requests to Bitget Demo Trading with a separate demo API key. Mutually exclusive with `--read-only`.
- **Ordinary writes, including placing an order, execute immediately** (README). Only high-risk or irreversible operations (for example `cancelAll`, `withdraw`) require `confirm: true`. Any write accepts `dryRun: true` for a no-network preview, but nothing forces it.
- Live trading is the default when neither flag is passed.

## Caveats

- Not run or tool-listed by us; tool count is from the README. No hosted endpoint, so nothing to probe.
- Terminal agents can use the sibling `Bitget-AI/agent-cli` (`bgc`) plus `Bitget-AI/agent-skill` (both MIT) instead of MCP. The hub repo `Bitget-AI/agent_hub` has 234 stars; the MCP repo itself had 2 (2026-12-12).
- The MCP registry lists the server as `io.github.Bitget-AI/bitget-agent-mcp`. Community keyless price-only servers also exist; ignore them for trading.

## Sources

Re-read 2026-12-12: the `agent-mcp` README (89 operations, 14 tools, flags, write-safety text) and the MCP registry entry.

Checked directly on 2026-11-11:

- <https://github.com/Bitget-AI/agent-mcp>
- <https://github.com/Bitget-AI/agent_hub>
- <https://registry.modelcontextprotocol.io> (search "bitget")
