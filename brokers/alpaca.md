---
name: Alpaca
region: US
status: official
trading: true
server_type: remote + local  # hosted OAuth MCP + open-source local server (API keys)
source_url: https://docs.alpaca.markets/us/docs/agentic
last_verified: 2026-12-07
---

# Alpaca

## Overview

**Official, first-party.** Alpaca ships this themselves — it has a product page on
[alpaca.markets](https://alpaca.markets/mcp-server) under their Trading API products,
and the repo's own README opens with "Alpaca's **official** MCP Server." It lives in
Alpaca's own GitHub org, [`alpacahq`](https://github.com/alpacahq/alpaca-mcp-server).

**Two ways in, as of December 2026.** Alpaca now runs **hosted, OAuth-protected MCP
endpoints** (docs page "AI Agent Tools", updated 2026-11-24; repo
[`alpacahq/agentic`](https://github.com/alpacahq/agentic), created 2026-06-25), and the
open-source `alpaca-mcp-server` is still the local, API-key route. Earlier versions of
this page said Alpaca had no hosted endpoint; that is out of date. Those are independent
axes of official/community and local/remote, and both Alpaca routes are official.

The local package's README still says Claude Mobile and ChatGPT need a remote MCP server
and that the package "does not configure remote MCP authentication", so do not expose
the local server to the public internet with your Alpaca keys. For mobile, use the hosted
endpoints instead of self-hosting.

> Earlier versions of this page filed Alpaca under *community*. That was wrong. The
> `alpacahq` org is Alpaca's own, and the server is first-party. Kept visible here
> because the correction is the useful part: **check whether the GitHub org belongs to
> the broker** before calling a server third-party.

## How to connect

**Hosted (OAuth, no API keys).** Four endpoints, each answering `401` with a
`WWW-Authenticate` OAuth resource-metadata header to an unauthenticated POST (probed
2026-12-07, so they are live):

| Server | Endpoint |
|---|---|
| Trading (live) | `https://api.alpaca.markets/mcp` |
| Trading (paper) | `https://paper-api.alpaca.markets/mcp` |
| Broker API (live) | `https://broker-api.alpaca.markets/mcp` |
| Broker API (sandbox) | `https://broker-api.sandbox.alpaca.markets/mcp` |

Easiest is the plugin: `claude plugin marketplace add alpacahq/agentic`, then `/plugin`,
install `alpaca-trading` (or `alpaca-broker`) from the `alpaca-plugins` marketplace,
`/reload-plugins`, then `/mcp` to start a server and sign in with Alpaca. Cursor and
Codex plugins exist too. Or paste the URL into `.mcp.json` as `"type": "http"`. The
README says hosted access "currently supports Cursor, Claude Code, and Codex through
plugins"; other clients are by request. Both Trading servers also expose the Market Data
API tools. The **Broker API MCP** is for broker partners (beta, rolling out to select
partners, only Broker Dashboard super users can authorize it); it is not a
personal-account trading server.

**Local (API keys, toolset filtering).**

```bash
uvx alpaca-mcp-server
```

Or as a Claude MCP entry: `"command": "uvx", "args": ["alpaca-mcp-server"]`. A Docker
build (clone the repo, `docker build`) is also documented; Docker defaults to stdio.
Requires Python 3.10+ and `uv`. Current release is v2.4.1 (2026-11-04).

Auth is API keys from the Alpaca dashboard — two env vars, `ALPACA_API_KEY` and
`ALPACA_SECRET_KEY`. No `.env` file or extra init required.

## Trading scope

Equities and ETFs, crypto, and options (single-leg and multi-leg spreads). The docs
page for the local server says it exposes 65 tools (`place_stock_order`,
`place_crypto_order`, `place_option_order`, `close_all_positions` etc.). Order types
per the README's tool list: stocks/ETFs take market, limit, stop, stop-limit,
trailing-stop and brackets; crypto takes market, limit and stop-limit; options take
single- or multi-leg orders, and since v2.4.0 single-leg options also accept `stop` and
`stop_limit` with a `stop_price` and `gtc` time-in-force (multi-leg stays market/limit).
Also account, positions (close, liquidate, exercise options), watchlists, real-time and
historical data, corporate actions, news, and short-sale locate requests (not available
in paper trading). Fixed income is a quotes-only data toolset (by ISIN), not a trading
route. Index data tools were dropped in the August 2026 spec sync, so "indices" no longer
applies.

## Safety / guardrails

**Hosted servers:** paper and live are *separate endpoints* (`paper-api.` vs `api.`), so
connecting only the paper URL cannot touch live money. Alpaca's docs say "Start in paper
or sandbox" and "Review orders... Review what your agent proposes before you confirm it."
We did not find a documented per-order confirmation step. The hosted tool list is behind
OAuth and was **not enumerated**: the docs describe account, orders, positions, portfolio
history, market data, screeners, news and watchlists, and the marketing page says "place
trades", but we could not confirm exact tool names, toolset filtering, or whether the
hosted server exposes `close_all_positions` / `cancel_all_orders`.

**Local server: paper trading is the default.** `ALPACA_PAPER_TRADE` defaults to `true` — you set it
to `false` to trade live. You get $100k in simulated funds to exercise a workflow
before any of it is real.

`ALPACA_TOOLSETS` restricts which tool groups are exposed, and the filtering happens
server-side rather than merely being hidden in the client. Eleven toolsets are
available (`account`, `trading`, `watchlists`, `assets`, `stock-data`, `crypto-data`,
`options-data`, `corporate-actions`, `news`, `fixed-income-data`, `locates`), so if
you only want analysis, you can leave `trading` off entirely and the tool simply isn't
there. (`index-data` from our earlier check is gone; `locates` is new.)

Other things the README and repo document: tool outputs are wrapped in a trust-boundary
envelope that separates server metadata from untrusted API data, as a mitigation for
prompt injection (news text is flagged as the riskiest); Streamable HTTP mode binds to
localhost by default and validates `Host` and `Origin` headers (DNS-rebinding
protection); and there is no MCP OAuth, so binding to `0.0.0.0` gives you no
authentication. The README's own security notice: the server "can place real trades."
We found no per-order confirmation step in the docs, and the `trading` toolset includes
`cancel_all_orders` and `close_all_positions`.

That combination — paper by default, server-side toolset filtering — is among the
better safety postures in this list.

## Caveats

- **This is v2, a complete rewrite.** "None of the V1 tools exist in V2 — tool names,
  parameters, and schemas have changed." An old v1 tutorial will not match current
  behavior.
- Alpaca's own marketing page says you "switch to live trading by just updating your
  API keys," which reads as though keys alone decide. The repo is clearer and is what
  we follow: the `ALPACA_PAPER_TRADE` env var is the switch, defaulting to paper.
  Verify your own config rather than trusting either sentence.
- The hosted OAuth servers are new and thinly documented: no tool list, no scopes
  (`scopes_supported` is empty in the OAuth resource metadata), and the `agentic` repo
  has 11 stars. Treat the local server's documented guardrails (paper default, server-side
  toolsets) as not necessarily carried over. Not tested with an account.
- Self-hosting the local server for mobile/ChatGPT means running a trading-capable server
  on a cloud box, your operational problem. The hosted endpoints are the intended answer
  now, but the docs only list Cursor, Claude Code and Codex plugins plus raw URLs.
- Alpaca also ships an **Alpaca CLI** (`alpacahq/cli`, Go, "Alpha Preview", can submit
  orders) and agent skills (`alpacahq/alpaca-skills`); neither is an MCP server and
  neither was opened beyond the docs page.
- `alpaca.markets/mcp-server` now serves the same content as `/agentic` (rewritten,
  5.5 KB, hosted MCP, CLI and Broker API MCP). Alpaca's `llms.txt` shrank from 375 KB to
  8 KB and `llms-full.txt` is gone (404); the docs-site index
  (`docs.alpaca.markets/llms.txt`) is the useful one now.
- Distributed via PyPI/uvx and, since the repo moved to publishing from GitHub Releases,
  tagged releases exist (v2.3.2 on 2026-09-15, v2.4.0 on 2026-10-12, v2.4.1 on
  2026-11-04). v2.4.1 is a spec sync plus certificate-trust and dependency bumps, no new
  tool surface noted in the release notes; last push 2026-11-24 (Python 3.12 Docker image,
  no archive). 1,162 stars at last check.
- The server sends a versioned `APCA-MCP-TRADING/<version>` User-Agent; set
  `ALPACA_MCP_USER_AGENT` to an empty string to opt out.
- Not checked first-hand: the product page's "no minimum deposit" and $100k paper-fund
  claims (the page is client-rendered; the $100k and "switch to live by updating your
  API keys" wording was read from the page text), and live-trading behavior itself.
  We read docs and source, we did not place orders.

## Sources

Checked directly on 2026-12-07:

- <https://docs.alpaca.markets/us/docs/agentic> and `/trading-api-mcp`, `/broker-api-mcp`,
  `/alpacas-cli` (markdown versions)
- <https://github.com/alpacahq/agentic> (README, plugin README, commit log) and
  <https://github.com/alpacahq/alpaca-mcp-server> (README, v2.4.1 release notes, commits)
- <https://alpaca.markets/agentic> (and `/mcp-server`, same content), `alpaca.markets/llms.txt`
- Unauthenticated POST `initialize` to the two Trading hosted endpoints (401 + OAuth metadata)

Carried over from the 2026-10-12 check: the v2.3.2/v2.4.0 release notes and PRs #90,
#109, #126, #131 (trust-boundary envelope, index-tool removal, option stop orders), and
the PyPI page. PyPI was not re-opened on 2026-12-07.
