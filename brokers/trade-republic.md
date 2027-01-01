---
name: Trade Republic
region: EU (Germany)
status: community
trading: true               # visusnet source registers place_order, though its README says "coming soon"
server_type: local
trading_via: community
paper_mode: none            # no demo or dry-run switch in the source
confirm_step: client-only   # place_order sends at once
auth: password              # phone + PIN + 2FA on reverse-engineered WebSocket API
asset_classes: []           # orders take any ISIN; classes not tested
bracket_orders: no  # place_order takes market, limit, stopMarket only
oco_close: no
cancel_replace: no  # modify_order is registered but always throws NOT_SUPPORTED
close_position: no
trailing_stop: no
extended_hours: unknown
order_tools: [place_order, cancel_order]
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://github.com/visusnet/trade-republic-mcp-server
last_verified: 2027-01-01
confidence: medium
---

# Trade Republic

> ⚠️ **The visusnet server can place real orders even though its README says it can't yet.**
> The README lists orders as "coming soon", but the source registers a live `place_order`
> tool with no confirmation step. Treat it as trading-capable before you hand it your PIN.

## Overview

No official MCP server and no official public API. Two community MCP servers exist and
were verified: visusnet/trade-republic-mcp-server (21 stars, portfolio, market data,
order books, asset search, order tools) and j0nl1/trade-republic-mcp (7 stars, Rust,
portfolio/market data/search/bond analytics, no order tools). Both
authenticate with a real Trade Republic phone number + PIN + SMS/app 2FA and work by
reverse-engineering Trade Republic's internal WebSocket API, which the visusnet README
warns may violate Trade Republic's Terms of Service.

## How to connect

```bash
git clone https://github.com/visusnet/trade-republic-mcp-server && npm install  (requires TRADE_REPUBLIC_PHONE_NUMBER + TRADE_REPUBLIC_PIN; read-only alternative: https://github.com/j0nl1/trade-republic-mcp, prebuilt binaries or cargo build --release, uses TR_PHONE_NUMBER + TR_PIN)
```

## Trading scope

- **visusnet** registers 22 tools, including `place_order` (buy or sell by ISIN; market, limit or
  stop-market; good for day, till date or till cancelled; fractional sells) and `cancel_order`.
  `place_order` sends Trade Republic's `simpleCreateOrder` message directly; its own description warns that it
  "creates REAL live trades with actual money". `modify_order` exists but always returns an
  error. We read the code and did not run it, so whether Trade Republic accepts the order
  message is untested.
- **j0nl1** exposes no order tools at all.

## Caveats

- No flag turns visusnet's order tools off: they are registered on every start. The only gate
  is your MCP client's approval prompt. If you want read-only, use j0nl1 or mattiad19 (below).
- visusnet's position and daily-loss limits appear only as advice in a prompt; `place_order` checks
  none of them.
- The visusnet README's install snippet is a copy-paste artifact ('git clone
  https://github.com/your-username/trade-republic-bot') that does not resolve — the
  install line given here uses the real verified repo URL instead.
- README explicitly states 'Trade Republic does NOT provide a public API' and that the
  project reverse-engineers their internal WebSocket API from community research;
  using it may violate ToS and risk account action.
- Requires handing full account credentials (phone + PIN) and live 2FA to a
  third-party binary. Sessions cached at ~/.trade-republic-mcp/session.json.
- Both repos are low-traction (21 and 7 stars as of 2026-12-12; the visusnet repo's last push was 2026-02-03 and j0nl1's 2026-02-18, so neither has moved in ~10 months).

## More community repos (checked 2026-11-11)

READMEs read 2026-11-11; stars and last push as of that date. Neither repo is endorsed by Trade Republic, and both rely on the same undocumented web API as the servers above, with phone number, PIN and 2FA handed to a hobby project. Trade Republic has no GitHub org with MCP, skills or agent repos (the `TradeRepublic` org holds only iOS CI and UI libraries).

- [`mattiad19/trade-republic-mcp`](https://github.com/mattiad19/trade-republic-mcp): local **read-only** MCP server, German README, macOS only (Keychain). Nine tools: auth status, portfolio, cash, existing orders, asset search and info, price, price history, order book. No buy, sell, cancel, transfer or savings-plan tools, and the README says that restriction is enforced at runtime. Phone, PIN and 2FA code are prompted in the terminal and not stored; only the cookie session is saved. 0 stars, last push 2026-11-01, MIT. New and unvetted.
- [`wdaniel1993/tr-cli`](https://github.com/wdaniel1993/tr-cli): unofficial Python CLI (not MCP): push-approval login, portfolio, history, timeline, quotes, instrument details. No order commands listed. README warns never to script repeated logins and notes `429 TOO_MANY_REQUESTS` cooldowns. 0 stars, last push 2026-08-18, no license file. Its 11 `SKILL.md` files are OpenSpec dev-workflow tooling, not broker skills.

## Sources

Re-checked 2027-01-01: visusnet, j0nl1 and mattiad19 cloned and their tool registrations read. None has a new commit. visusnet's order tools were found in `src/server/tools/ExecutionToolRegistry.ts` and `src/server/services/OrderService.ts`; earlier checks relied on its README. Web search found no official Trade Republic server.

Checked directly on 2026-11-11 (stars and push dates re-pulled via GitHub API, no new pushes; earlier README check 2026-10-12: visusnet README re-read: orders still 'coming soon', the 'Autonomous Trading Agent' still 'Coming Soon', your-username install artifact still present; j0nl1 README shows no order tools; stars and push dates re-pulled via GitHub API):

- <https://github.com/visusnet/trade-republic-mcp-server>
- <https://github.com/j0nl1/trade-republic-mcp>
- <https://api.github.com/search/repositories?q=%22trade+republic%22+mcp&sort=stars&order=desc>
- <https://www.openbankingtracker.com/agentic-banking-and-mcp>
