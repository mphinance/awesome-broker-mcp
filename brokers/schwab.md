---
name: Charles Schwab
region: US
status: official + community
trading: true
server_type: local  # community; official pilot endpoint not public
source_url: https://pressroom.aboutschwab.com/news-details/2026/Schwab-Announces-Platform-Enhancements-Including-MCP-Server-to-Connect-Clients-AI-Platforms-With-Their-Schwab-Accounts/default.aspx
last_verified: 2026-12-07
---

# Charles Schwab

## Overview

**Changed since the last check: Schwab now has an official MCP server, but only as a
pilot.** Schwab's press release of **2026-11-12** (Business Wire, read on
pressroom.aboutschwab.com) says: "Schwab is introducing its own Model Context Protocol
(MCP) server", that once authorized clients can access market data and research, analyze
position performance, summarize a portfolio, create alerts and, "provided their account is
thinkorswim-enabled, prepare, place, and manage trades, all with the client in-the-loop,
through their own AI platform." It is "currently available in pilot to a select group of
clients using Anthropic's Claude", with more clients and AI platforms "over the coming
months." The release gives **no endpoint URL, no tool list, no guardrail details and no
signup path**; we found no public Schwab page (schwab.com/mcp and similar 404) or
connector-directory listing for it. So today it is not something a reader can connect to
unless Schwab has invited them. What "in-the-loop" means (draft-only vs confirm-then-place)
is not specified, so `trading: true` follows the press release's word "place" and is
unverified.

Separately, **Schwab Advisor Services** has a Claude connector (listed on the Claude
marketplace, added October 2026, made by Charles Schwab) at
`https://agent.schwabinstitutional.com/mcp`: read-only access to Schwab Advisor Center
data (positions, transactions, alerts) for advisors who custody with Schwab Advisor
Services, respecting user data permissions, sign-in required. That is an institutional
product for RIAs, not a retail trading route, and it does not trade.

The server you can actually run today is still the community one,
`jkoelker/schwab-mcp`, self-hosted, not Schwab-provided: 382 commits, 73 stars, 3
watchers, MIT, not archived, last push 2026-12-05 (dependency bumps, CI, and approval and
startup fixes in mid November).

## How to connect

```
schwab-mcp auth --client-id YOUR_KEY --client-secret YOUR_SECRET --callback-url https://127.0.0.1:8182
```
(the README now prefers `SCHWAB_CLIENT_ID` / `SCHWAB_CLIENT_SECRET` env vars over flags)
via `uv tool install 'schwab-mcp[ta] @ git+https://github.com/jkoelker/schwab-mcp.git'` or
`pip`; a container image is documented at `ghcr.io/jkoelker/schwab-mcp`. OAuth through the Schwab Developer Portal opens a
browser login; token saved locally to `~/.local/share/schwab-mcp/token.yaml`.

## Trading scope

Equities, options, complex strategies (bracket orders, OCO). Order tools in the README:
`preview_equity_order`, `preview_option_order`, `preview_bracket_order`,
`preview_replacement_order`, `place_previewed_order`, `replace_previewed_order`,
`cancel_order`; `cancel_order` is listed outside the "requires approval" ones. About 38
async tool functions in `src/schwab_mcp/tools/` (rough count, not a verified registry).
Also market data, quotes, option chains, movers, accounts, transactions and optional
technical-analysis tools.

## Safety / guardrails

**Read-only by default.** Trading requires explicit opt-in *plus* an out-of-band
approval backend: a **Discord bot** or, new since the last check, **Signal** (via a local
`signal-cli-rest-api` daemon; `schwab-mcp[ta,signal]`). Configure one, not both. That is
an unusual extra layer versus every other server in this directory. Also new: an
optional `--http` streamable-HTTP transport (default stays stdio), and
refusal of unknown tool arguments. Two-step order flow: preview first, then place by ID, specifically to
prevent an LLM from hallucinating a different order than what was previewed. A
bypass flag (`--jesus-take-the-wheel`) exists and is marked "DANGER" in the repo's
own docs — skips the approval layer entirely.

## Caveats

- The Discord-bot-approval requirement is a real setup cost most other brokers in
  this directory don't have — factor that in before assuming "connect and go."
- The README says the Discord/Signal approval is required for `place_previewed_order` and
  `replace_previewed_order`; the table does not mark `cancel_order` as requiring approval,
  so check that before relying on it. Not tested with a Schwab account.
- Another community repo, `sudowealth/schwab-mcp` (88 stars), was last pushed 2025-06-02
  and is not covered here.
- Re-checked 2026-12-07 against the press release, the jkoelker README and source tree,
  and the Claude marketplace listing. The official pilot's behavior is entirely unverified.
