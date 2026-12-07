---
name: Tiger Brokers
region: Asia (Singapore/HK/China) — multi-market
status: official
trading: true
server_type: local  # stdio, uvx
source_url: https://docs.itigerup.com/docs/mcp
last_verified: 2026-12-07
confidence: high
---

# Tiger Brokers

## Overview

Tiger Brokers ships an official MCP server called tigermcp, documented on Tiger's own docs
site ([docs.itigerup.com/docs/mcp](https://docs.itigerup.com/docs/mcp), markdown source `updatedAt` 2026-08-11, page footer "Updated 2 months ago")
and in their first-party openapi-python-sdk repo, and published to PyPI under TigerBrokers
authorship (openapi@itiger.com). It runs locally via uvx tigermcp and supports trading
operations against Tiger Open API, with an opt-in read-only mode via
TIGERMCP_READONLY=true. Integrates with Claude Code, Cursor and Trae.

## How to connect

```bash
uvx tigermcp — with env vars TIGEROPEN_TIGER_ID, TIGEROPEN_PRIVATE_KEY, TIGEROPEN_ACCOUNT. Set TIGERMCP_READONLY=true to disable order placement.
```

## Trading scope

Stocks, options and futures across US, HK, CN and SG markets via Tiger Open API.

Tool surface (read from `server.py` on the SDK repo's main branch, re-read 2026-12-07): about
23 registered tools, unchanged in shape since October. Market data (quotes, depth, ticks, K-lines, intraday, capital flow,
option expirations/chains, market status), account (positions, assets, asset analysis),
contract lookup, and order tools: `preview_order`, `place_order`, `cancel_order`,
get orders, get order detail, get transactions. Order types: the helper code handles MKT, LMT, STP,
STP_LMT, TRAIL, TWAP and VWAP, but the `preview_order` and `place_order` tool schemas
constrain `order_type` to `MKT|LMT|STP|STP_LMT` by regex, so TRAIL/TWAP/VWAP look
unreachable through the MCP tools (read from the schema, not exercised). Optional
time-in-force, outside-RTH flag and `trading_session_type`; the quote tools list
PreMarket/Regular/AfterHours/OverNight sessions.
There is **no modify/replace-order tool**. The repo is ahead of the PyPI release in
time (main last pushed 2026-12-06, SDK release v3.9.5 on 2026-12-06; PyPI `tigermcp` is
still 0.1.7 from 2026-03-03, re-checked), so the published package may differ from the
source read here. The SDK version bump (v3.7.0 to v3.9.5) that tripped the upstream check
is the whole SDK, not specifically the MCP server.

## Caveats

- Local stdio server, not a hosted endpoint — you run it yourself and it holds your
  Tiger private key.
- Auth is a Tiger ID + RSA private key + account number in env vars, not OAuth. Key
  material sits on the host machine.
- PyPI package is at v0.1.7 (released 2026-03-03, still the latest on 2026-12-07) — early version numbering despite
  official authorship; expect API churn.
- Officiality is stated on Tiger's own docs site and the package is authored by
  TigerBrokers (openapi@itiger.com). The server code lives inside the SDK package; there
  is no dedicated MCP repo in the `tigerfintech` org.
- **Guardrails are thin.** The only control is `TIGERMCP_READONLY=true` (also accepts `1`
  or `yes`), which disables `place_order` and `cancel_order`; confirmed in source, where
  those two are the only functions that check the flag and return an error. It defaults to
  off, so trading is enabled unless you set it. Tiger's example config ships it set to `true`, but with
  it unset or `false` there is no draft or confirm step (`preview_order` exists, nothing
  forces it) and no per-order limits are documented.
- **Paper account support for the MCP: unconfirmed.** Tiger OpenAPI has paper accounts, but
  no MCP page says you can point `TIGEROPEN_ACCOUNT` at one.
- HK (TBHK) clients also need a 2FA token (`TIGEROPEN_TOKEN`). Real-time quotes need a
  separately purchased API quote permission. Docs run it as
  `uvx --python 3.13 tigermcp`.
- Institutional accounts additionally need TIGEROPEN_SECRET_KEY and TIGEROPEN_TOKEN.
- Do not confuse with 'Tiger MCP' from Tiger Data / TigerData (the TimescaleDB
  company) — unrelated product, appears in the same searches. Also distinct from the
  community repo luxiaolei/tiger-mcp.

## Sources

Checked directly on 2026-10-12, re-opened 2026-12-07 (docs page `.md` still `updatedAt`
2026-08-11 and Chinese-language, so its config is unchanged; `server.py`, PyPI JSON and
release list re-read):

- <https://docs.itigerup.com/docs/mcp> and its `.md` export (config JSON, TIGERMCP_READONLY wording, env vars)
- `tigeropen/examples/ai/mcp_server/tigermcp/server.py` in <https://github.com/tigerfintech/openapi-python-sdk> (tool list, read-only gating, order types)
- <https://pypi.org/pypi/tigermcp/json> (still 0.1.7, 2026-03-03)

Checked directly on 2026-10-09:

- <https://docs.itigerup.com/docs/mcp>

Checked directly on 2026-07-16:

- <https://github.com/tigerfintech/openapi-python-sdk>
- <https://pypi.org/project/tigermcp/>
