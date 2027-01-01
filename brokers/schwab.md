---
name: Charles Schwab
region: US
status: official + community
trading: true
server_type: remote + local
trading_via: official      # agent.schwab.com/mcp; community servers also trade
paper_mode: unknown
confirm_step: unknown      # official: client "in-the-loop", mechanism undocumented
auth: oauth
asset_classes: []          # not enumerated for the official server; community: stocks, options
bracket_orders: unknown  # the community server (jkoelker) lists bracket orders; the official server's tools are not published
oco_close: unknown  # the community server (jkoelker) lists OCO; the official server's tools are not published
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://natlawreview.com/press-releases/schwab-announces-platform-enhancements-including-mcp-server-connect-clients
last_verified: 2027-01-01
confidence: medium
---

# Charles Schwab

## Overview

**Schwab has announced an official hosted MCP server, in pilot.** Its 2026-11-12
[press release](https://natlawreview.com/press-releases/schwab-announces-platform-enhancements-including-mcp-server-connect-clients)
(Business Wire copy) says the Schwab MCP Server is "currently available in pilot to a select group of
clients using Anthropic's Claude", with wider access and more AI platforms over the coming months.
An earlier version of this page said no official server existed.

The community server [`jkoelker/schwab-mcp`](https://github.com/jkoelker/schwab-mcp) remains the
self-hosted option with documented approval controls (73 stars at 2026-12-12, last commit on `main` 2026-11-19).

## How to connect

**Official (pilot).** The release gives no URL or setup steps. `https://agent.schwab.com/mcp`
answered an MCP request with `401` and OAuth metadata (last probed 2026-12-12). Access is limited to
pilot clients, and order features need a thinkorswim-enabled account.

**Community (jkoelker):**

```
schwab-mcp auth --client-id YOUR_KEY --client-secret YOUR_SECRET --callback-url https://127.0.0.1:8182
```
via `uv tool install` or `pip`. OAuth through the Schwab Developer Portal opens a
browser login; token saved locally to `~/.local/share/schwab-mcp/token.yaml`.

**Advisors (read-only).** Schwab has a second official server, for advisors who custody with it: the
[Schwab Advisor Services](https://claude.com/connectors/schwab-advisor-services) connector at
`https://agent.schwabinstitutional.com/mcp` (listed October 2026, sign-in required). The listing calls
it "read-only access to information available through Schwab Advisor Center" and shows 29 tools, all
named get, list, ping or guide. A firm principal must approve activation by phone. It is not a route to
a personal Schwab account.

## Trading scope

**Official:** the release says clients can access market data and research and, on
thinkorswim-enabled accounts, "prepare, place, and manage trades, all with the client in-the-loop,
through their own AI platform". Tool names and tradable asset classes are not published.

**Community (jkoelker):** equities, options, complex strategies (bracket orders, OCO).

## Safety / guardrails

**Official:** the only stated guardrail is that the client is "in-the-loop". The release does not say
whether approval happens in a Schwab screen or only in your AI client, so do not assume a
Schwab-enforced gate. The OAuth metadata at `agent.schwab.com` advertises only `tos.quotes.read`
and `tos.positions.read` scopes. Not tested with an account.

**Community (jkoelker): read-only by default.** Trading requires explicit opt-in *plus* an approval backend: a Discord bot, or
Signal via a local signal-cli REST daemon (one backend, not both). This is an
approval workflow — an unusual extra layer versus every other server in this
directory. Two-step order flow: preview first, then place by ID, specifically to
prevent an LLM from hallucinating a different order than what was previewed. A
bypass flag (`--jesus-take-the-wheel`) exists and is marked "DANGER" in the repo's
own docs — skips the approval layer entirely.

The approval text is rendered from the exact order spec that will be
sent, unknown tool arguments are refused, at most 3 approvals can be pending, and `cancel_order`
goes through the same approval. A `--http` streamable-HTTP transport is documented.

## Caveats

- The Discord-bot-approval requirement is a real setup cost most other brokers in
  this directory don't have — factor that in before assuming "connect and go."

## Other community servers

Not endorsed by Schwab; same credential-trust caveat as above. READMEs read 2026-11-11; stars and last push as of that date.

- [`sudowealth/schwab-mcp`](https://github.com/sudowealth/schwab-mcp): TypeScript, Cloudflare Workers with Durable Objects, OAuth 2.0 with PKCE (87 stars, last push 2025-06-02, no license file, not archived). README calls itself unofficial and "may be incomplete or unstable". Covers accounts, orders, quotes, options chains, movers. Stale for 5 months.
- [`itsmostafa/schwab-mcp`](https://github.com/itsmostafa/schwab-mcp): Go single-binary stdio server for the Trader API; README says it reads accounts, pulls market data and places trades (5 stars, v0.2.4 on 2026-12-03, MIT, not archived). Order tools exist only with `SCHWAB_ALLOW_TRADING=true`; market and other uncapped order types need a second flag, and limit prices are checked against a live quote. Its README says nothing enforces confirmation.
- `major/schwab-agent` and `major/schwab-agent-rs`: ARCHIVED agent-oriented Schwab CLI (last pushes 2026-05-18 and 2026-06-01), superseded by `major/schwab-rs`. Not read; listed so nobody builds on the archived repos.

## More community repos (checked 2026-11-11)

READMEs read 2026-11-11; stars and last push as of that date. All are unofficial, run with your own Schwab developer app secret and OAuth tokens, and we read READMEs, not source. The small ones are unvetted code with credentials that can trade. Many "schwab agent" search hits are unrelated "agentic SDLC" assessment repos and were ignored.

- [`pashpashpash/schwab-cli`](https://github.com/pashpashpash/schwab-cli): Rust, agent-first CLI (not MCP): OAuth, balances, positions, quotes, option chains, orders, streaming. 28 stars, last push 2026-05-21, MIT. Order preview is free; live place, replace and cancel need `SCHWAB_CLI_ALLOW_LIVE_TRADING=1` plus `--yes-live-order`. Installed by piping a script from GitHub raw to `sh`, so read it first.
- [`weig/schwab_cli`](https://github.com/weig/schwab_cli): CLI plus optional MCP server (`schwab server --enable-mcp`), quotes, option chains, positions, orders (place, preview, cancel, replace). 2 stars, last push 2026-10-26, MIT. We did not find a documented confirmation gate for order tools. Also offers an unauthenticated REST proof of concept.
- [`k1xme/schwab-mcp`](https://github.com/k1xme/schwab-mcp): 18 tools over Streamable HTTP (includes `place_order`, `replace_order`, `cancel_order`, `preview_order`) plus a Claude Code plugin with 6 `SKILL.md` skills. `place_order` uses `confirmed=False` as a dry run and the plugin tells Claude to submit only after explicit approval; that is convention, not an external approval channel. 0 stars, last push 2026-03-30, no license file.
- [`chensirui2008/schwab-mcp`](https://github.com/chensirui2008/schwab-mcp): TypeScript on Cloudflare Workers, self-hosted. Per-client `read_only` (default) or `full_access` scope, global `ENABLE_TRADING` killswitch defaulting to false, two-phase confirmation with verbatim phrase repetition, GitHub user ID allowlist. 1 star, last push 2026-11-06, Apache-2.0. Its 5 `SKILL.md` files are Cloudflare dev skills, not broker skills.
- [`tomasgesino/schwab-mcp`](https://github.com/tomasgesino/schwab-mcp): wheel-strategy tools (`sell_covered_call`, `sell_cash_secured_put`, `place_order`, `cancel_order`). Write tools default to `dry_run=true`. 4 stars, last push 2026-03-23, MIT.
- [`vsoneji/schwab-mcp`](https://github.com/vsoneji/schwab-mcp): TypeScript, looks like a copy of `sudowealth/schwab-mcp` (same README text), with `placeOrder` and `replaceOrder` marked "Experimental". 1 star, last push 2025-12-16, no license file.
- Smaller: `psonhoang/schwab-mcp` (local server on schwabdev, accounts, quotes, orders, transactions; 1 star, 2026-08-02, no license file; order tool surface not enumerated), `ronnotel/SchwabMCP` (.NET, 0 stars, 2026-07-15, MIT), `andrew-farrell-101/schwab-mcp` (**read-only**, 0 stars, 2026-05-22, MIT).
- [`dcsoft4/schwab_cli`](https://github.com/dcsoft4/schwab_cli): Python scripts with quotes, buy/sell orders and breakout entry helpers. 3 stars, last push 2026-07-11, license NOASSERTION.
- `major/schwab-agent` (Go CLI with 1 `SKILL.md`, 4 stars, MIT) is **archived**, last push 2026-05-18, and points to the also archived `schwab-agent-rs`. It had a `"i-also-like-to-live-dangerously": true` config flag and a 15-minute preview digest flow before order placement. Do not build on it.

## Sources

Checked 2027-01-01: the Business Wire release as republished (still the latest first-party statement we
could open), the Schwab Advisor Services connector listing, and the jkoelker and itsmostafa repos. The
`agent.schwab.com` OAuth metadata was last read 2026-12-12. Schwab's own product and press pages could not be re-verified. Other repos above
carry their own 2026-11-11 dates.
