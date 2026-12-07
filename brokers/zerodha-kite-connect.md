---
name: Zerodha (Kite Connect)
region: India
status: official
trading: true
server_type: remote + local  # hosted + self-host Go binary
source_url: https://github.com/zerodha/kite-mcp-server
last_verified: 2026-12-07
confidence: high
---

# Zerodha (Kite Connect)

## Overview

Zerodha publishes an official first-party MCP server at
github.com/zerodha/kite-mcp-server, with a hosted endpoint at
https://mcp.kite.trade/mcp. The codebase includes place_order, modify_order and
cancel_order tools alongside holdings, positions, margins, mutual funds and live
quotes. The hosted endpoint explicitly excludes the destructive trading operations, so
placing orders through it requires self-hosting with your own Kite Connect API key and
secret.

> ### Update 2026-12-07: the hosted read-only claim is now contested
>
> The default branch (`master`, last commit 2026-07-10, 22 individual tools) still says
> *"The hosted version at mcp.kite.trade excludes potentially destructive trading
> operations."* But the repo's real work is on the **`develop` branch** (93 commits ahead,
> pushed 2026-11-23, tagged as pre-releases `v0.4.0-dev36`/`dev37`), and it has been
> rewritten: 7 grouped tools (`portfolio`, `orders`, `gtt`, `market`, `alerts`,
> `mutual_funds`, `session`) plus `help`, with a documented **order approval** flow. Its
> README no longer says the hosted server excludes trading; it says *"Tool availability
> depends on the deployment. Check `tools/list` for the server you connect to."* Its FAQ
> says the hosted connection is free and asks "Can the AI place orders without
> confirmation?", which only makes sense if hosted orders exist. **We could not tell which
> branch the hosted endpoint runs** (it answers `401` to an unauthenticated initialize, and
> we did not log in), so whether `mcp.kite.trade` can place orders today is **unverified**.
> Treat it as read-only until you check `tools/list` yourself.

## How to connect

```bash
Hosted (read-only): npx mcp-remote https://mcp.kite.trade/mcp — no API key needed, OAuth login to Kite. Self-host for trading: run the Go server with your own Kite Connect API key + secret.
```

## Safety / guardrails

From the `develop` branch docs (Order Approvals, FAQ), not exercised by us:

- `orders` place, modify and cancel need a client approval form or a browser approval
  link (valid 5 minutes, one submission), with the approval details checked against your
  Kite login. Nothing is sent while approval is pending.
- Optional, unchecked-by-default permission to let a client place orders without asking
  for a time-limited period; revocable.
- **GTT and Alerts/ATO mutations are outside this guard** and can create future trades
  (the FAQ says so).
- `EXCLUDED_TOOLS` now takes the grouped names, e.g. `EXCLUDED_TOOLS=orders,gtt,alerts`,
  for a read-only self-hosted instance. On `master`, the older names (`place_order`,
  etc.) apply.

## Trading scope

Indian equities, F&O, currency, commodities (NSE/BSE/MCX) — but order placement only
on a self-hosted instance; the official hosted endpoint excludes trading tools

## Caveats

- Hosted mcp.kite.trade is effectively read-only: the README states it 'excludes
  potentially destructive trading operations for security'. Order placement requires
  self-hosting.
- The README does not enumerate exactly which tools are stripped from the hosted
  version, and the claim is absent from the newer `develop` README (see the update note
  above). Zerodha's own wording on `master`, not a verified tool list.
- Only pre-release tags exist (latest `v0.4.0-dev37`, 2026-11-19). Repo has about 340 stars
  and is not archived.
- Self-hosting needs a paid Kite Connect subscription (API key + secret).
- Auth is Zerodha OAuth2 with TOTP 2FA; tokens are short-lived and require periodic
  re-login.
- An EXCLUDED_TOOLS env var (`place_order,modify_order,cancel_order` on `master`;
  `orders,gtt,alerts` on `develop`) lets self-hosters build their own read-only instance.

## Sources

Checked directly on 2026-07-16; repo (master and develop branches, README, docs/, releases)
and `mcp.kite.trade` (401 plus `/.well-known/oauth-protected-resource`) re-opened 2026-12-07:

- <https://github.com/zerodha/kite-mcp-server>
- <https://raw.githubusercontent.com/zerodha/kite-mcp-server/master/README.md>
