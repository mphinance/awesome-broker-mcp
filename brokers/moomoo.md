---
name: moomoo / Futu
region: HK, US, CN, SG, JP (varies by Futu entity)
status: official + community
trading: true
server_type: remote + local  # official hosted MCP; official Skills + CLI and community MCP over OpenD
source_url: https://open.moomoo.com/mcp-docs/overview.md
last_verified: 2026-12-07
---

# moomoo / Futu

## Overview

**Update 2026-12-07: moomoo now has an official hosted MCP server.** Our July version of this
page said the official offering was Agent Skills only and the sole MCP server was
community. Both halves have moved. moomoo's OpenAPI docs (`open.moomoo.com`) now publish an
MCP section and list `https://mcp.moomoo.com/mcp` as the MCP endpoint; the OpenAPI
`llms.txt` lists it too. Three routes now:

1. **Official hosted MCP** at `https://mcp.moomoo.com/mcp`, OAuth 2.1, no OpenD.
2. **Official Agent Skills**, [Futu Agent Hub](https://github.com/MoomooOpen/moomoo-agent-hub)
   (11 skills, last push 2026-12-02), now built on the `moomoo` CLI with OAuth. **OpenD and
   the old `moomooapi` skill were removed.**
3. **Community** [`moomoo-api-mcp`](https://github.com/Litash/moomoo-api-mcp), explicitly
   **not affiliated with Moomoo Inc.**, still an OpenD-based local server.

## How to connect

**Official hosted MCP.** Per moomoo's quick start:

```bash
claude mcp add moomoo-mcp --transport http https://mcp.moomoo.com/mcp
```

Claude Desktop and Cursor take a plain `{"url": "https://mcp.moomoo.com/mcp"}` entry. First
use opens a browser to moomoo's OAuth consent page where you pick scopes: `quote:read`,
`quote:write` (watchlist), `trade:read` (balance, positions, order history) and
`trade:write` (submit and cancel orders). Access tokens last about 2 hours and refresh; a
token idle for 14 days needs re-authorization. Tokens can be revoked from the dashboard.
Verified live 2026-12-07: an unauthenticated `initialize` returns `401`, and
`/.well-known/oauth-protected-resource` lists those four scopes plus `accid:*`. The docs
say trading also needs the trade password.

**Official Agent Skills (Futu Agent Hub).** `npx skills add -y -g
MoomooOpen/moomoo-agent-hub --skill <slug>` for Claude Code, Cursor, Claude Desktop, VS
Code or JetBrains. 11 skills: `moomoo-quote` (no orders), `moomoo-trading` (live stock
account), `moomoo-sim-trading` (paper account), `moomoo-crypto`, three `moomoo-unusual-*`
signal skills, news, digest and sentiment content skills (public HTTP, no login), and
`moomoo-grid-strategy` (paper by default). The quote/trade skills drive the local `moomoo`
CLI ([`MoomooOpen/moomoo-cli`](https://github.com/MoomooOpen/moomoo-cli), v0.8.0,
2026-12-04), which the skill offers to install; auth is `moomoo auth login` (OAuth). It is
Skills plus a CLI, not an MCP server process, though the README badges it MCP-compatible.

**Community `moomoo-api-mcp`.** Needs **Moomoo OpenD**, a separate local gateway app
(`127.0.0.1:11111`) you launch with your account credentials.
- Quick start: `uvx --refresh moomoo-api-mcp`
- Permanent: `uv tool install moomoo-api-mcp`
- Dev: clone + `uv run moomoo-api-mcp`

## Trading scope

Hosted MCP: the docs promise quotes, candlesticks, watchlist management, balances,
positions, order history, and placing and canceling orders. **The tool list is rendered
client-side on moomoo's page and we could not read it without authenticating**, so exact
tool names, count, order types and whether modify is exposed are unverified.

Skills/CLI and community server: full execution (market / limit / conditional orders, plus
modify and cancel), positions, funds/buying power, order and trade history, and live
market data (quotes, K-lines, order book, tick-by-tick, snapshots, options chains).
Markets: **HK, US, CN A-shares, SG, JP** (the OpenAPI llms.txt also lists AU, CA and MY),
stocks, ETFs, options, futures, warrants/CBBCs and indices, varying by market. Crypto
accounts are covered by the `moomoo-crypto` skill.

## Safety / guardrails

- **Official hosted MCP:** OAuth scopes let you grant read without `trade:write`, per the
  docs; a trade password is required for trading. Whether the server adds its own
  preview/confirm step on orders is **not documented** (and not exercised by us), so keep
  your client's per-tool approval on.
- **Official Skills/CLI:** the CLI's real-account order writes (securities and crypto) are
  **dry-run by default**: the first call previews and returns a three-digit confirmation
  code, and you re-run with `--execute <code>` to place, modify or cancel (CLI README, not
  a secret and not human approval by itself). Simulated trading (`moomoo sim order`) is not
  gated. The skills also tell the agent to confirm account, symbol, side, quantity and
  price with you first, which is a prompt rule.
- **Community:** without `MOOMOO_TRADE_PASSWORD` + `MOOMOO_SECURITY_FIRM` (broker region,
  e.g. FUTUSG / FUTUINC) the server runs **SIMULATE-only** (paper trading) — real trading
  is opt-in, not default. A real account additionally requires an explicit `unlock_trade`
  call before the agent can execute anything real.

## Caveats

- **Hosted MCP not exercised.** We did not authenticate, so scopes, the tool list and any
  guardrails come from moomoo's docs and the OAuth metadata, not a live `tools/list`. The
  docs page does not say which account regions or entities (moomoo US, SG, AU, etc.) the
  MCP supports; "certain markets or features may be limited by account tier or region".
- Agent Hub and CLI move fast: Agent Hub pushed 2026-12-02 (26 stars, MIT, no tagged
  releases); `moomoo-cli` v0.6.0 (2026-11-20) to v0.8.0 (2026-12-04). The skill auto-installs
  the CLI with a `curl | sh` script after asking; read it first.
- Old advice that said "No OpenD, no trading" now applies **only** to the community
  server.
- Community server (Litash): v0.1.8 (2026-04-12, still latest on PyPI), last push
  2026-05-03, ~42 stars, single maintainer, Apache-2.0, self-classified alpha, not
  affiliated with moomoo. Quiet for 7 months; the official routes make it less necessary.
  Its SIMULATE-only default and `unlock_trade` gate are from our July read and were not
  re-verified.

## Sources

Checked directly on 2026-12-07:

- <https://open.moomoo.com/mcp-docs/overview.md>, `quick-start.md`, `authentication.md`,
  `available-tools.md` (tool list is a client-side component, unreadable), `faq.md`
- <https://open.moomoo.com/llms.txt> (MCP endpoint row, MCP doc links)
- `https://mcp.moomoo.com/mcp` (unauthenticated `initialize`: 401) and
  `https://mcp.moomoo.com/.well-known/oauth-protected-resource`
- <https://github.com/MoomooOpen/moomoo-agent-hub> (README, 11 skills) and
  <https://github.com/MoomooOpen/moomoo-cli> (README, releases, dry-run wording)
- <https://github.com/Litash/moomoo-api-mcp> (releases, push date) and PyPI
