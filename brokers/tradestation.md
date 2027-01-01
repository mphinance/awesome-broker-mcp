---
name: TradeStation
region: US
status: official
trading: true
server_type: remote
trading_via: official
paper_mode: unknown
confirm_step: unknown       # vendor says confirmation required; where enforced not stated
auth: oauth
asset_classes: [stocks, options]   # shown in TradeStation's Claude how-to; futures not mentioned for MCP
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://www.tradestation.com/platforms-and-tools/mcp/
last_verified: 2027-01-01
confidence: high
---

# TradeStation

## Overview

Official MCP server from TradeStation Securities (built by affiliate TradeStation
Technologies). **Remote/hosted** — the product page states it is *"a remote
integration—not locally hosted."*

**No longer Claude-only.** ChatGPT (Plus/Pro/Business/Enterprise/Edu) is live as of
TradeStation's 2026-07-16 setup article. Our earlier "other AI platforms coming soon"
line has shipped.

> ### This entry was wrong about the most basic fact
>
> We had `server_type: local (unconfirmed)`, justified by "configuration is via
> environment variables — client ID, client secret, refresh token, redirect URI — which
> is the signature of a locally-run OAuth-managing process."
>
> Those env vars belong to the **community** repo (`maven81g/tradestation_mcp`). We
> imported the community server's requirements into the official section and then
> *inferred* "local" from them. The official server is remote and needs no local
> process at all. A reminder that inference from adjacent evidence is not verification.

## How to connect

Hosted endpoint:

```
https://mcp.tradestation.com/v2/mcp
```

Request access in **TradeStation HUB** (my.tradestation.com → Platforms page), then
authorize via OAuth in your AI platform. In ChatGPT, choose **"Server URL (not
Tunnel)"** and enter the endpoint above. No local process, no Node.js.

**Who gets access (re-read 2027-01-01):**

- A funded account. TradeStation's [Claude how-to](https://www.tradestation.com/insights/2026/02/17/mcp-ai-brokerage-accounts/)
  says MCP is for clients "with funded brokerage accounts", and that the MCP option appears in HUB
  "for customers with qualifying accounts". What qualifies is not stated.
- An AI plan: that article says "a Claude.ai free subscription or higher"; the
  [ChatGPT how-to](https://www.tradestation.com/insights/2026/07/16/mcp-chatgpt/) lists ChatGPT Plus,
  Pro, Business, Enterprise or Edu.

Earlier versions of this page listed a **$10,000 minimum balance** and a required Claude Pro plan. Neither
is on the product page or in those two articles now; check HUB before you count on either.

## Trading scope

Real-time quotes, historical price data, option chains, account information and order placement. The
Claude how-to shows stock and option examples and names two tools (`get-balances-summary`,
`get-option-chain-snapshot`); no full tool list is published.

**It places orders directly** — the product page lists trade execution, and
TradeStation's ChatGPT article says "the AI can see account balances/positions and place
orders." An earlier version of this page hedged that "order previews" might mean
draft-then-manually-submit like [IBKR](interactive-brokers.md). It doesn't. This is
`trading: true`, not `draft-only`.

## Safety / guardrails

Now documented, where previously we found nothing: *"all actions remain subject to your
existing trading permissions and risk controls,"* with **confirmation required before
orders execute** and granular grant/deny per capability.

TradeStation does not say where that confirmation is enforced. Its Claude how-to says only that users
"are prompted the first time each tool is used" and "can grant access once or always", which is the AI
client's own permission prompt. If you choose "always" for an order tool, assume nothing else stops it.

Note the distinction from IBKR: IBKR cannot execute at all and makes you submit in the broker's own UI.
Confirmation-in-the-client is weaker — it's the same surface the agent is operating on.

## Caveats

- **Institutional MCP.** A separate "MCP for professional
  teams" section describes a permissioned layer between AI applications and TradeStation's
  execution, market data and account APIs, for firms. It links
  `institutional.tradestation.com/technology/institutional-ai-trading/`, which we could not open, so scope and endpoint for that product are unknown.
- **Product page wording (2027-01-01).** "Available today to TradeStation clients who use
  Claude or ChatGPT, with support for additional AI platforms in development." It repeats
  that explicit confirmations are required before orders are placed and that actions stay
  subject to your existing trading permissions and risk controls. That is the vendor's
  claim; where the confirmation is enforced is not stated.
- Endpoint probe (2026-11-11): an unauthenticated POST to
  `https://mcp.tradestation.com/v2/mcp` returns 401 "Bearer token required", so it is live and
  OAuth-gated. No token was sent and no tool was called.
- `tradestation.com/llms.txt` and `developer.tradestation.com/llms.txt` both link the MCP page and say
  nothing more about it. The developer file was rewritten in December 2026 around the v3 REST API,
  which has a simulator (`sim-api.tradestation.com/v3`); no page says the MCP server can use it.
- Community alternative if you cannot get official access:
  [`maven81g/tradestation_mcp`](https://github.com/maven81g/tradestation_mcp) — Node.js
  18+, local, OAuth env vars. Third-party, not independently verified.

## Other community repos (checked 2026-11-11)

READMEs read 2026-11-11; stars and last push as of that date. The `tradestation` GitHub org holds API docs and old C#/PHP samples only (13 repos, no MCP, skills or agent repo). All servers below are third-party and hold TradeStation API client secrets plus a refresh token that can trade your account, so treat them as unvetted. We read READMEs only, not source.

- [`theelderwand/tradestation-mcp`](https://github.com/theelderwand/tradestation-mcp): Python, on PyPI, 36 tools across market data, brokerage and order execution (`place_order`, confirm, replace, cancel, group OCO and bracket orders). 6 stars, last push 2026-02-07, MIT. **Trades.** The README states plainly that the `place_order` tool description tells the LLM to call `confirm_order` first, but "this is guidance, the tool itself does not enforce it." Its own example denies `place_order` and `place_group_order` in the client.
- [`jonathansudhakar1/tradestation-cli-mcp`](https://github.com/jonathansudhakar1/tradestation-cli-mcp): Python library, `ts` CLI and `ts-mcp` server for the v3 REST API. 0 stars, last push 2026-06-02, MIT. Default environment is SIM (paper). `ts order place --dry-run` previews; `ts-mcp --read-only` blocks all order tools. README says order placement is mock-tested, not live-verified. Tiny and new: unvetted.
- [`dersyshore7/tradestation-mcp-scanner`](https://github.com/dersyshore7/tradestation-mcp-scanner): TypeScript options scanner with an HTTP MCP server exposing two read-only tools (`scan_prompt_to_best_ticker`, `construct_trade_card`). The README also mentions separate paper and live automation lanes that apply a per-entry account cap before placement, so it is not purely a scanner. 0 stars, last push 2026-07-30, no license file. Unvetted.
- Not brokerage: `cambrar/cursor-tradestationcommunity-mcp` searches the TradeStation Community forum with your forum login, and `quantmonitornet/Tradestation-Agent` is unrelated.

## Sources

Checked directly on 2027-01-01 (the community repos were last read 2026-11-11; none has a newer commit):

- <https://www.tradestation.com/platforms-and-tools/mcp/>
- <https://www.tradestation.com/insights/2026/02/17/mcp-ai-brokerage-accounts/>
- <https://www.tradestation.com/insights/2026/07/16/mcp-chatgpt/>
- <https://www.tradestation.com/llms.txt>
- <https://developer.tradestation.com/llms.txt>
- <https://github.com/maven81g/tradestation_mcp>
