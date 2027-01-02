---
name: Bitpont
region: Availability depends on jurisdiction and route provider
status: official
trading: true
server_type: remote
trading_via: official
paper_mode: unknown
confirm_step: tool-flow  # prepared ticket plus a wallet signature; an agent-held wallet can sign by itself
auth: none  # public; private workspace secret for tickets, optional partner API keys
asset_classes: [crypto]
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [bitpont_executionPrepare, bitpont_executionSubmit, bitpont_sessionRun]
has_safety: true
source_url: https://www.bitpont.com/help/ai-agents/connect-bitpont-mcp/
last_verified: 2027-01-02
confidence: medium
---

# Bitpont

## Overview

Bitpont is an on-chain aggregator for swaps, bridges, perpetuals and lending. Its hosted MCP server quotes
routes, prepares transactions and relays them once a wallet has signed. It is not a broker.

## How to connect

```bash
claude mcp add --transport http bitpont https://www.bitpont.com/api/v1/mcp
```

Public lookups need no key, account or wallet. Preparing and submitting uses a private workspace secret, which
should stay out of the conversation. Partner API keys are optional and raise limits. See the
[connection guide](https://www.bitpont.com/help/ai-agents/connect-bitpont-mcp/) and
[authentication](https://www.bitpont.com/developers/authentication/).

## Trading scope

The server opens with 15 tools. `bitpont_discoverTools` searches a catalog the vendor puts at 1,253 operations,
and `bitpont_callTool` runs them, **reads and writes alike**.

To trade, `bitpont_executionPrepare` creates a ticket, the wallet signs it, and `bitpont_executionSubmit` sends
it. `bitpont_sessionRun` submits actions from a session the owner already approved.

## Safety / guardrails

**The signature is the gate, so what matters is who holds the wallet.** Bitpont cannot move funds without one,
and an API key cannot sign. But its [trading docs](https://www.bitpont.com/developers/agent-execution/)
describe several ways an agent can trade without asking you each time:

- **Agent wallet:** the agent signs with its own funded wallet. No person is involved.
- **Customer session:** you sign up to 12 exact tickets at once and the agent submits them. Lasts 90 seconds at most.
- **Hyperliquid trading key:** you delegate a key for 1 to 60 minutes. The docs say it carries the venue's
  trading authority, and agent-side settings cannot narrow it.
- **Recurring actions:** an unattended signer repeats one reviewed call within a run count, deadline and gas ceiling.

For a person in the loop, use your own wallet and approve each transaction. Check the network, recipient, fees,
minimum output and expiry before signing.

## Caveats

- If a submission times out, it may still have been sent. Look it up with `bitpont_resumeExecution` before retrying.
- Revoking an API key does not revoke wallet allowances already granted.
- Allowlisting `bitpont_callTool` in your client allows writes too, because everything runs through it.
- Submitted by the vendor ([#30](https://github.com/mphinance/awesome-broker-mcp/pull/30)). We listed the live
  tools and read the public docs. We did not connect a wallet or submit a trade, and did not look for an independent audit.
- No paper mode was found. Stops, brackets and close-position tools were not checked.

## Sources

Read 2027-01-02: the three Bitpont pages linked above, and `tools/list`, `bitpont_discoverTools` and
`bitpont_getToolPermissions` on the live endpoint.
