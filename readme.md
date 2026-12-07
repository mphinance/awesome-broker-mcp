<h1 align="center">Awesome Broker MCP</h1>

<p align="center">
  <b>Which brokers can an AI actually trade through?</b><br>
  <sub>66 brokers checked at the source. Including the ones with nothing.</sub>
</p>

<p align="center">
  <a href="https://awesome.re"><img src="https://awesome.re/badge-flat2.svg" alt="Awesome"></a>
  <img src="https://img.shields.io/badge/entries-66-1f6feb" alt="66 entries">
  <img src="https://img.shields.io/badge/official%20servers-35-3fb950" alt="35 official">
  <img src="https://img.shields.io/badge/confirmed%20no%20route-13-f85149" alt="13 confirmed none">
  <img src="https://img.shields.io/badge/last%20verified-2026--12--07-3fb950" alt="Last verified 2026-12-07">
  <a href="license"><img src="https://img.shields.io/badge/license-CC0--1.0-8957e5" alt="CC0-1.0"></a>
</p>

<p align="center">
  <sub><b>The mphinance AI trading stack</b></sub><br>
  <sub>🧠 <b>Brain</b> · <a href="https://github.com/mphinance/alpha-skills">alpha-skills</a> — 129 analysis skills that decide <i>what</i> to trade &nbsp;•&nbsp; 🖐️ <b>Hands</b> · this list — <i>where</i> an AI can actually place the order &nbsp;•&nbsp; 📡 <b>Intelligence</b> · <a href="https://tradermatrix.pro/?ref=MPHINANCE">TraderMatrix Pro</a> &nbsp;•&nbsp; 🔧 <b>Free Tools</b> · <a href="https://github.com/mphinance/momentum-mcp">momentum-mcp</a> — 73 open MCP tools, no paid feed required &nbsp;•&nbsp; 🤖 <b>Agent</b> · <a href="https://github.com/mphinance/trading-agent">Vesper</a> — a LangGraph trading agent for Webull; its vendored <code>broker-mcp-selector</code> skill is backed by this directory</sub>
</p>

---

[MCP](https://modelcontextprotocol.io) is how an AI assistant connects to outside tools.
Brokers have started shipping MCP servers — which means "ask Claude to place the trade"
is now a real sentence, and a real risk.

Working out **who actually has one** is annoyingly hard. Brokers bury it, many servers
are unofficial, several are read-only while implying otherwise, and the roundups you find
are mostly recycled from each other. So this is a directory that checks.

> **Every entry was opened and read at the source** — the broker's own docs or the
> server's own repo, never another list. Each page carries a `last_verified` date, says
> plainly what it can and can't do, and keeps its hedges where something couldn't be
> confirmed. Entries checked and found to have **nothing** are listed too: a confirmed
> "no" is a real answer, and it saves you the same afternoon.

Then a second pass re-checked all of it with a mandate to **refute** the first.
**11 of 19 original entries needed correcting** — two brokers we wrongly said had no
route, one server we said trades that can't, one we said doesn't that does. Those
corrections are [documented in place](brokers/etrade.md), not quietly edited.

**2026-12-07 refresh:** found four first-party servers the list had missed (TradeZero, NinjaTrader/Tradovate, moomoo hosted, Crypto.com `cdcx`), plus Kalshi (read-only) and a Schwab pilot.

## 🚀 Start here

**Just tell me what to use:**

| If you want… | Use | Why |
|---|---|---|
| 🛡️ **The safest thing that still trades** | [Interactive Brokers](brokers/interactive-brokers.md) | The server *cannot* submit. You approve every order in IBKR's own UI. Architectural, not a setting. |
| 🧪 **To experiment without risking money** | [Alpaca](brokers/alpaca.md) or [Kraken](brokers/kraken.md) | Paper/sandbox is the **default**, and you can leave trading tools off entirely, server-side. |
| 📊 **Analysis only, no execution** | [SnapTrade's portfolio server](aggregators/snaptrade.md) / [Truthifi](aggregators/truthifi.md) | Read-only by design. Most people wiring up an LLM want analysis — that needs no trading scope. |
| 🌍 **Crypto** | [Kraken](brokers/kraken.md), [OKX](brokers/okx.md), [Bybit](brokers/bybit.md), [Gemini](brokers/gemini.md), [Coinbase](brokers/coinbase.md), [Crypto.com](brokers/crypto-com.md) | All official, all trade. Crypto is years ahead of traditional brokerage here. |
| 🇮🇳 **India** | [Zerodha](brokers/zerodha-kite-connect.md), [Upstox](brokers/upstox.md) | Both official. Zerodha trades on the self-hosted build (hosted status unverified); Upstox MCP is read-only. |
| 🏦 **Fidelity / Vanguard / M1 / Wealthfront** | *Nothing good* | No official route for retail accounts (Schwab has an invite-only pilot). See [confirmed no MCP route](#-confirmed-no-mcp-route). |

**🔎 Ask the sources directly:** the [awesome-broker-mcp source pack](https://notebook.google.com/notebook/7764266e-a289-4224-9cca-d0b278f7b7ca) is a public NotebookLM notebook of the primary docs behind these entries (broker MCP docs, API references, server repos). Chat with it, or open its briefing, mind map, infographic and audio overview. It answers from the sources and says "unconfirmed" when none back a claim.

**⚠️ Read [before you connect one to real money](#-before-you-connect-one-to-real-money) first.** Some of these place live
orders on a tool call, and [one has no paper mode at all](brokers/public.md).

![Every entry compared: status, trading capability, server type, and the caveat that matters most for each](images/broker-mcp-full-comparison.png)

<sub>Generated from the tables below by `node scripts/build-chart.mjs`, so it can't
drift from them — regenerate it whenever an entry changes.</sub>

**The pattern worth noticing:** the official integrations trend conservative — hosted
plus draft-approval ([IBKR](brokers/interactive-brokers.md),
[Trade It](aggregators/trade-agent.md)), or hosted with genuinely no execution path at
all ([SnapTrade](aggregators/snaptrade.md)'s portfolio server, [Truthifi](aggregators/truthifi.md)), or
hosted where an order is only a queued instruction a human confirms in the broker's own app
([Webull](brokers/webull.md)'s Cloud MCP). The brokers with the most compliance exposure
chose the most cautious posture, and that isn't an accident. Community servers mostly
skip straight to direct execution with no platform-level approval step; there, the
guardrail is whatever *you* configure client-side, not something the broker enforces.

## Contents

- [🧭 How to read this](#-how-to-read-this)
- [🏛️ Official servers](#-official-servers)
- [👥 Community servers](#-community-servers)
- [🔗 Aggregators](#-aggregators)
- [🚧 Reachable only via an aggregator](#-reachable-only-via-an-aggregator)
- [❌ Confirmed no MCP route](#-confirmed-no-mcp-route)
- [💻 Local vs. remote](#-local-vs-remote)
- [⚠️ Before you connect one to real money](#-before-you-connect-one-to-real-money)
- [📡 Watch for broker updates](#-watch-for-broker-updates)
- [🤝 Contributing](#-contributing)
- [🧠 The brain that decides what to trade](#-the-brain-that-decides-what-to-trade)

## 🧭 How to read this

**The legend.** Two things decide almost everything: *who wrote it* and *can it actually
place an order*.

| | Means |
|---|---|
| ✅ | **Trades.** Places a real order on its own tool call. |
| 📝 | **Draft only.** Builds an order; *you* submit it in the broker's UI. The server can't. |
| 👁️ | **Read-only.** Cannot place an order. Some of these are official and deliberate. |
| 🔀 | **Both.** Ships two servers — one reads, one trades. |
| ⚠️ | **Caveat that changes the answer.** Read the page before acting. |
| 💀 | **Dead upstream.** The repo is gone; only mirrors remain. |
| ❌ | **No MCP route.** Checked, confirmed nothing exists. |

**Status — who wrote it:**

- **Official** — first-party, built or hosted by the broker.
- **Community** — a third-party repo. Not endorsed by the broker. Some are excellent.
  You are still handing broker credentials to a stranger's code.
- **Aggregator-only** — no direct server; reachable only through an aggregator such as SnapTrade, Truthifi or ConnectTrade.
- **None** — checked, confirmed nothing exists.

**"Has an MCP server" and "can trade" are different claims**, and the gap between them is
where most of the confusion lives. [Webull](brokers/webull.md) ships two servers; the cloud one can only queue
instructions that you confirm in the Webull app. [IG](brokers/ig.md), [Upstox](brokers/upstox.md) and
[Kalshi](brokers/kalshi.md) are official but deliberately read-only (Crypto.com's hosted server is read-only, but its local `cdcx` trades).
[eToro](brokers/etoro.md)'s official server used to be docs-only and now trades, through signed two-step prepare/place tokens.

### Three traps worth knowing before you read the tables

> **1. official/community ≠ local/remote.** Who wrote it and where it runs are
> *independent* axes. [Alpaca](brokers/alpaca.md) and [Kraken](brokers/kraken.md) are
> official **and** local. We shipped that error ourselves — Alpaca sat under "community"
> because it runs locally, which slandered a broker who built and stands behind it.
>
> **2. A README claiming MCP doesn't make it MCP.** We verify the tool surface, not the
> marketing. [E\*TRADE](brokers/etrade.md)'s `davdunc` server had `place_order` in its
> library but never registered it as an MCP tool, so it *could not* trade, whatever the
> listings said (newer community servers do trade).
> [OANDA](brokers/oanda.md)'s old "order-capable" repo had no MCP SDK in its
> dependencies at all; it was a FastAPI app claiming MCP in prose. It has since
> disappeared, and the newer community servers are real MCP.
>
> **3. Safe defaults are not the norm.** A few ship paper/sandbox by default. One has
> [no paper mode at all](brokers/public.md). Most sit in between, and the difference is
> one env var you have to know about.

### 🛡️ Safety posture at a glance

The most useful sort order in this whole directory — what happens if you connect it and
say something careless:

| Posture | Who | What it means |
|---|---|---|
| **Cannot execute, by design** | [IBKR](brokers/interactive-brokers.md) | The server physically can't submit. No env var turns it on. |
| **Draft-first, tool-flow enforced** | [Trade It](aggregators/trade-agent.md) · [ConnectTrade](aggregators/connecttrade.md) | Must draft, show you, then a second tool call executes (ConnectTrade adds a 2-minute expiry and read/trade token scopes). A server-side step, but the confirm is still a tool call the assistant makes, so it is only as strong as your client's human-in-the-loop. |
| **Paper / sandbox by default** | [Alpaca](brokers/alpaca.md) · [Kraken](brokers/kraken.md) · [Webull](brokers/webull.md) | Live trading is opt-in via an env var or scope. Server-side. |
| **Live on a tool call** | [Robinhood](brokers/robinhood.md) · [Tradier](brokers/tradier.md) · [tastytrade](brokers/tastytrade.md) (defaults to **production**) · most community servers | No approval step the broker enforces by default (Robinhood has an opt-in toggle, off for MCP accounts). Your client config is the only guardrail. |
| **Live, and no paper mode exists** | [Public.com](brokers/public.md) | Local server v0.11.0 enforces preflight, an elicitation confirm and optional order caps itself; the hosted server relies on your client's approval prompt and OAuth scopes. Dedicated accounts are the real safeguard. Every confirmation is real money. Nothing to practise on. |

**Two axes people conflate:** official/community is about *who wrote it*. local/remote
is about *where it runs*. They're independent — Alpaca and Kraken are official **and**
local. We shipped that error ourselves; see [alpaca.md](brokers/alpaca.md).

**A README claiming MCP doesn't make it MCP.** We verify the tool surface, not the
marketing. [E\*TRADE](brokers/etrade.md)'s `davdunc` server had `place_order` in its
library but never registered it as an MCP tool, so it could not trade, whatever the
listings said (newer community servers do trade).
[OANDA](brokers/oanda.md)'s old "order-capable" repo had no MCP SDK in its
dependencies at all; it has since disappeared, and newer community servers are real MCP.

**Where the landscape actually is:** crypto exchanges are well ahead of traditional
brokers. Kraken, OKX, Bybit, Gemini, Coinbase and Crypto.com all ship first-party servers with real
execution. So does India (Zerodha; Upstox is read-only) and Asia broadly (Longbridge, Tiger, moomoo's hosted MCP).
Official newcomers since October: TradeZero, NinjaTrader and Tradovate (futures), Kalshi
(read-only), and a Schwab pilot (invite-only, no public endpoint). Most of the big US
retail names — Fidelity, Vanguard, M1, Wealthfront, Betterment — have nothing that reaches a retail account (Vanguard's advisor connector serves model portfolios only).

## 🏛️ Official servers

First-party. Built or hosted by the broker themselves.

### 📈 Equities & multi-asset

| Broker | Trades? | What it trades | Type |
|---|---|---|---|
| [Alpaca](brokers/alpaca.md) | ✅ Yes | Equities, ETFs, crypto, multi-leg options; fixed income quotes only. 🛡️ **Local server: paper by default**. New hosted OAuth MCP (separate live and paper URLs); hosted tool list and guardrails unverified | Remote + local (`uvx`) |
| [Interactive Brokers](brokers/interactive-brokers.md) | 📝 Draft only | Global, multi-asset. 🛡️ The server *cannot* submit — you approve every order in IBKR's own UI | Remote |
| [Robinhood](brokers/robinhood.md) | ✅ Yes | Stocks, options, crypto (futures not listed). Dedicated MCP account; trade approvals exist but are **off by default** for external agents. 101 tools for external agents; no multi-leg options | Remote |
| [Tradier](brokers/tradier.md) | ✅ Yes | Equities, single and multi-leg options, OCO/OTO/OTOCO; 22 tools. Paper-trading token supported | Remote |
| [tastytrade](brokers/tastytrade.md) | ✅ Yes | Quotes, option chains, order entry. ⚠️ **Defaults to production**; sandbox is opt-in. Dry-run-gated orders, `READ_ONLY` switch. 84 tools; community `tasty-agent` v7 (TypeScript, npm or Cloudflare) | Local |
| [Webull](brokers/webull.md) | 🔀 Both | Cloud MCP queues order instructions you confirm in the Webull app; `webull-openapi-mcp` (local) places orders directly. 🛡️ **Sandbox by default** | Remote + local |
| [TradeStation](brokers/tradestation.md) | ✅ Yes | Equities + more. Needs Claude Pro or ChatGPT Plus and a $10k balance | Remote |
| [Public.com](brokers/public.md) | ✅ Yes | Stocks, ETFs, options, crypto, bonds, event contracts (local server); brokerage + IRA + business. Hosted OAuth at `mcp.public.com/mcp`; local v0.11.0 has a server-side preflight + confirm gate and optional order caps. ⚠️ **No paper mode, all orders live** | Remote + local |
| [eToro](brokers/etoro.md) | ✅ Yes | Official MCP opens and closes positions via two-step `prepare-*` / `place-*` tokens (about 2 min expiry), demo or real account chosen explicitly. Generic `execute-write` has no server-side confirm. Agent Portfolios is still **REST, not MCP** | Remote |
| [Longbridge](brokers/longbridge.md) | ✅ Yes | US + HK equities, options, warrants. ~203 tools, OAuth 2.1. Every money-moving write (orders, multi-leg, grid, DCA, alerts) is dry-run until a confirmation code or client form; the Claude and ChatGPT directory connectors are read-only | Remote |
| [Charles Schwab](brokers/schwab.md) | ⚠️ Pilot | Official MCP announced 2026-11-12: invite-only pilot for select Claude users; "prepare, place, and manage trades ... with the client in-the-loop" on thinkorswim-enabled accounts. No public endpoint, tool list or guardrail docs | Remote |
| [Tiger Brokers](brokers/tiger-brokers.md) | ✅ Yes | Stocks, options, futures across US/HK/CN/SG. Only guardrail is the `TIGERMCP_READONLY` env var | Local (`uvx`) |
| [TradeZero](brokers/tradezero.md) | ✅ Yes | Equities, options (incl. multi-leg), short locates; 21 tools, no market data. Hosted OAuth at `webapi.tradezero.com/mcp`. Only documented guardrail is client-side write approval | Remote |
| [moomoo / Futu](brokers/moomoo.md) | ✅ Yes | Trading + data across HK/US/CN/SG/JP. Official hosted MCP at `mcp.moomoo.com/mcp` (OAuth scopes incl. `trade:write`; tool list not verified), plus Agent Skills on the `moomoo` CLI (live orders dry-run until `--execute`) | Remote + local |
| [Zerodha](brokers/zerodha-kite-connect.md) | ✅ Yes | Indian equities, F&O, currency, commodities. Hosted endpoint was documented read-only; the newer `develop` branch adds order approvals and drops that note, so hosted trading is unverified. Self-host to be sure | Remote + local |
| [Upstox](brokers/upstox.md) | 👁️ No | Read-only by design (17 read tools in the official repo); trading lives in a separate skill, not MCP | Remote |

### ₿ Crypto

*Crypto is years ahead of traditional brokerage here: six official servers that trade.*

| Exchange | Trades? | What it trades | Type |
|---|---|---|---|
| [Kraken](brokers/kraken.md) | ✅ Yes | Spot (1,400+ pairs), futures, tokenized stocks (170+ xStocks, not in the USA), forex. 🛡️ **Paper built in**; live is opt-in per scope; dangerous calls need MCP elicitation approval | Local (`kraken-mcp`) |
| [OKX](brokers/okx.md) | ✅ Yes | Spot, swap, futures, options, event contracts, earn, grid/DCA bots (174 tools). `--read-only` flag | Local |
| [Bybit](brokers/bybit.md) | ✅ Yes | Spot, derivatives, options, margin, bots, loans, earn, P2P (403 tools). ⚠️ No confirm gate or read-only flag; withdrawals not exposed | Local |
| [Gemini](brokers/gemini.md) | ✅ Yes | Local server: full trading API (orders, withdrawals, staking, prediction markets), `confirm:true` on destructive tools. Also a hosted read-only MCP (`api.gemini.com/mcp`, OAuth) | Remote + local |
| [Coinbase](brokers/coinbase.md) | ✅ Yes | Coinbase for Agents (hosted, OAuth): spot crypto, US equities and futures, plus international perps for eligible accounts, on your real account via Advanced Trade. Portfolio scoping, OAuth scopes and optional server-side spend limits (uncapped by default); no forced confirm. Plus the onchain `cdp mcp` wallet server | Remote + local |
| [Crypto.com](brokers/crypto-com.md) | ✅ Yes | Local `cdcx mcp` (95 tools; market-only by default, `acknowledged` for orders, `--allow-dangerous` for withdrawals). Plus a hosted read-only market-data MCP | Remote + local |
| [Kalshi](brokers/kalshi.md) | 👁️ No | Official hosted MCP: market and perps data, portfolio reads, price alerts. Cannot place orders. ⚠️ Community servers (e.g. `mcp-server-kalshi`) can trade | Remote |

### 📉 Futures

| Broker | Trades? | What it trades | Type |
|---|---|---|---|
| [NinjaTrader](brokers/ninjatrader.md) | ✅ Yes | Futures and event contracts. 29 tools, OAuth scopes, separate Demo and Live URLs, platform risk checks. Beta | Remote |
| [Tradovate](brokers/tradovate.md) | ✅ Yes | Same official server as NinjaTrader (shared tradovateapi.com endpoints, Demo and Live). Beta | Remote |

### 💱 Forex / CFD

| Broker | Trades? | What it trades | Type |
|---|---|---|---|
| [cTrader (Spotware)](brokers/ctrader-spotware.md) | ✅ Yes | Whatever your cTrader broker offers — FX, indices, commodities, crypto CFDs | Remote + local |
| [ThinkMarkets](brokers/thinkmarkets.md) | ✅ Yes | CFDs on ThinkTrader — place, modify, close. Read-only or full-access scope, demo accounts, 7-day connections. Claude is the only confirmed client | Remote (per-user URL) |
| [TraderEvolution](brokers/traderevolution.md) | ✅ Yes | 31 tools per the vendor: market/limit/stop + complex orders | Unknown |
| [IG](brokers/ig.md) | 👁️ No | Strictly read-only: prices, positions, P&L, margin. ⚠️ **ChatGPT app only (AU)**; Claude is "coming soon" | Remote |

## 👥 Community servers

Third-party. **Not endorsed by the broker.** Check the last commit before trusting one
with an account — abandonment is a live risk here, and several below are already
effectively dead.

| Broker | Trades? | What it trades | Type |
|---|---|---|---|
| [Charles Schwab](brokers/schwab.md) | ✅ Yes | Community server (jkoelker): equities, options, brackets/OCO; read-only unless you set up Discord or Signal approval. ⚠️ Schwab announced an official MCP server 2026-11-12, invite-only Claude pilot, no public endpoint | Local |
| [moomoo / Futu](brokers/moomoo.md) | ✅ Yes | `moomoo-api-mcp`, community server (needs OpenD; last push 2026-05). 🛡️ SIMULATE-only until you set trade creds + `unlock_trade` | Local + OpenD gateway |
| [eToro](brokers/etoro.md) | ✅ Yes | 35 tools against your own account. Defaults to `demo`. Community alternative to the official server | Local (`npx`) |
| [Saxo Bank](brokers/saxo-bank.md) | ✅ Yes | Equities, FX, CFDs, futures, options. 🛡️ Writes are gated, SIM by default. A second order-capable community server exists | Local |
| [Angel One](brokers/angel-one.md) | ✅ Yes | Indian equities + F&O via SmartAPI | Local |
| [Polymarket](brokers/polymarket.md) | ✅ Yes | Outcome tokens, market + limit orders (community server, wallet private key; optional USD caps, off by default) | Local |
| [Binance](brokers/binance.md) | ✅ Yes | ⚠️ Varies by repo — no single canonical server. Official `binance-cli` and Skills Hub exist but are not MCP | Local |
| [Hyperliquid](brokers/hyperliquid.md) | ✅ Yes | Perpetuals and spot on the Hyperliquid DEX (community only; reference repo stale since 2025-03) | Local |
| [Fidelity](brokers/fidelity.md) | ✅ Yes | ⚠️ Drives Fidelity's website with Playwright — your password + 2FA. `dry_run` defaults true on orders, but `fidelity_transfer` moves cash with no guard. ⚠️ Original repo deleted; a copy survives. Newer variants: `jaketuring999` (read-only), `jiaweitang22` (Playwright, transfers dry-run by default) | Local |
| [Trading 212](brokers/trading212.md) | ✅ Yes | Market/limit/stop + cancel, on the official beta API. ⚠️ KyuRish server's quickstart config hardcodes `live` (Rohan's defaults to `demo`) | Local |
| [XTB](brokers/xtb.md) | 💀 Dead | **Upstream repo is deleted.** Survives only as mirrors and an unaudited npm republish | Local |
| [Interactive Brokers](brokers/interactive-brokers.md) | ⚠️ Varies | Superseded by the official connector — use that instead | Local |
| [E*TRADE](brokers/etrade.md) | ✅ Yes (newer servers) | `davdunc`'s MCP never registers `place_order`. Newer community servers do: `sblattj/etrade-mcp` (opt-in `ETRADE_ALLOW_ORDERS=1`, preview then place), `kerryjiang/OpenEtradeMcp` (confirm gate off by default). Single-maintainer, unaudited | Local |
| [OANDA](brokers/oanda.md) | ✅ Yes | No official server. Small community servers with order tools gated off by default, practice by default. The old non-MCP "order-capable" repo is gone. 0 to 2 stars | Local |
| [Questrade](brokers/questrade.md) | 👁️ No | Read-only, every server found | Local |
| [Trade Republic](brokers/trade-republic.md) | 👁️ No | ⚠️ Reverse-engineers a private API; **may violate ToS** | Local |
| [Fineco](brokers/fineco.md) | 👁️ No | Read-only | Local |
| [DEGIRO](brokers/degiro.md) | ✅ Yes | Unofficial, private web API, weeks old. One server has opt-in order tools with check-then-confirm; another is read-only. ⚠️ ToS risk | Local |
| [Wealthsimple](brokers/wealthsimple.md) | ⚠️ Unofficial only | No official server; the named server is public help/promo content only. An unofficial server (`noahchalifour/ws`, Nov 2026, 0 stars) can place orders over a private API Wealthsimple's ToS forbids | Remote + local |

## 🔗 Aggregators

One endpoint, many brokers. **Most are read-only** — good for "what do I hold
everywhere," not a substitute for a broker's own trading server.

| Aggregator | Trades? | Covers |
|---|---|---|
| [Trade It](aggregators/trade-agent.md) *(was Trade Agent)* | ✅ Yes, 🛡️ draft-first, explicit confirm. ⚠️ Account auto-execution settings can make create submit immediately | Robinhood, Schwab, E*TRADE, Webull, Public, tastytrade, Moomoo, TradeStation (+ Paper), Coinbase, Kraken. Futures at Robinhood, tastytrade, TradeStation |
| [ConnectTrade](aggregators/connecttrade.md) | ✅ Yes — 🛡️ mandatory two-step confirm, scoped tokens. B2B: needs platform credentials (self-serve Builder tier $19/mo; live trading only at tastytrade on that tier) | 21 brokers; 11 trade (Alpaca, IBKR, Lightspeed, moomoo, Public, tastytrade, TradeStation, Tradier, TradeZero, Webull, Sterling), 10 read-only (Schwab, Fidelity, 8 banks) |
| [SnapTrade](aggregators/snaptrade.md) | 🔀 Two servers: portfolio is read-only; a separate trading server places orders (preview-token flow; the token does not prove a human confirmed) | 40+ institutions; trading on tastytrade only (equities, options, futures; no crypto). Personal accounts only |
| [Truthifi](aggregators/truthifi.md) | 👁️ No, reads only; 3 non-financial write tools (30 tools, credit-metered) | 18,000+ institutions (July figure, not re-confirmed) |
| [Plaid](aggregators/plaid.md) | 👁️ No | Official, but developer diagnostics and Sandbox only, no account data |
| [Teller](aggregators/teller.md) | 👁️ No | Community, read-only |
| [Parlay](aggregators/parlay.md) | 👁️ No — read-only prediction-market data | Polymarket, Kalshi, Limitless, Manifold. Research only, not a broker route |

Read-only is the norm for a reason. An aggregator already holds delegated credentials
to every account you've linked; giving an LLM write access *through* that layer stacks
two trust boundaries. Most vendors draw the line at reads and leave execution to the
broker.

## 🚧 Reachable only via an aggregator

No direct server, official or community.

| Broker | Route | Trading |
|---|---|---|
| [Vanguard](brokers/vanguard.md) | SnapTrade / Truthifi for accounts. Official advisor connector serves public model-portfolio data only, no accounts | ❌ None |
| [Lightspeed](brokers/lightspeed.md) | ConnectTrade MCP (platform credentials) | ✅ Yes, via ConnectTrade |

> Fidelity and Trading 212 used to sit here. Both were wrong — each has a direct
> community server that places real orders. They're in
> [Community servers](#-community-servers) now, with the caveats that route deserves.

## ❌ Confirmed no MCP route

Checked and found nothing. Not "unknown" — **confirmed negative**, which is the whole
point of writing them down. If your broker is here, you've saved an afternoon.

<details>
<summary><b>13 brokers with no MCP route</b> — click to expand</summary>

<br>

| Broker | Notes |
|---|---|
| **SoFi** | In-app Composer AI only. No external MCP. |
| **JP Morgan / Chase** | None found. |
| **Merrill (Bank of America)** | None found. |
| **Ally Invest** | None found. |
| [M1 Finance](brokers/m1-finance.md) | No server, and no AI route to trading at all. |
| [Wealthfront](brokers/wealthfront.md) | Nothing. No public API either. |
| [Betterment](brokers/betterment.md) | Nothing, official or community. |
| [Stash](brokers/stash.md) | Nothing. |
| [Deriv](brokers/deriv.md) | No MCP server; the only community repo was deleted (404). |
| [Hargreaves Lansdown](brokers/hargreaves-lansdown.md) | Nothing. |
| [AMP Futures / Rithmic](brokers/amp-futures-rithmic.md) | Nothing for AMP or for Rithmic. |
| [FOREX.com (StoneX)](brokers/forex-com-stonex.md) | REST + FIX APIs, but no MCP. |
| [MX](aggregators/mx.md) | Nothing (docs-search MCP only). |

</details>

## 💻 Local vs. remote

Decides what you have to keep running. **This is not the same axis as
official/community** — Alpaca and Kraken are both official *and* local.

- **Remote / hosted** — paste a URL or add the connector, done. IBKR, Robinhood,
  Tradier, Webull Cloud (in-app-confirmed orders), eToro MCP, Longbridge, Upstox, IG,
  ThinkMarkets, Crypto.com (hosted, read-only), Public.com (`mcp.public.com/mcp`), Coinbase for Agents, TradeZero, NinjaTrader/Tradovate, Kalshi (read-only), moomoo (hosted), SnapTrade,
  Trade It, ConnectTrade, Parlay, Truthifi, Plaid.
- **Local** — a process runs on your machine. Alpaca (`uvx`), Kraken, OKX, Bybit,
  Gemini, Crypto.com (`cdcx mcp`), TradeStation, Public.com (also hosted), Coinbase (`cdp mcp`, also hosted), Tiger, community eToro (`npx`),
  moomoo (community server needs OpenD, two processes), tastytrade, E*TRADE (newer community servers), Schwab (community), Saxo, community Kalshi, Polymarket, and Webull's
  `webull-openapi-mcp` (direct execution).

## ⚠️ Before you connect one to real money

This list documents what exists. It is not a recommendation to wire an LLM to your
brokerage account. Some things worth sitting with first:

- **Prompt injection reaches your account.** If an agent reads a webpage, an email, or
  a Discord message, that text can carry instructions. When the same agent holds a
  trading tool, a hostile string is one hop from an order. The blast radius of a
  jailbreak stops being "wrong answer" and starts being "wrong position."
- **Prefer draft-first.** IBKR's official connector, Trade It and ConnectTrade all build an
  order and require a separate confirm step. That pattern exists because the vendors
  thought about this. It's the shape you want.
- **Prefer paper-by-default.** Alpaca (`ALPACA_PAPER_TRADE=true`) and Kraken (paper
  scope on, trade scope off) both ship safe defaults. That's a real signal about how
  much thought went in.
- **Paper first. For longer than feels necessary.** Nothing here is battle-tested at
  the level your money assumes.
- **Community servers are strangers' code holding your credentials.** Read it. Check
  the last commit. Ask what happens if the maintainer walks away — [XTB](brokers/xtb.md)
  is what that looks like: upstream deleted, aggregator sites still listing it as live.
- **A README claiming MCP doesn't make it MCP.** The old order-capable "OANDA MCP
  server" turned out to be a plain FastAPI REST wrapper with no MCP SDK in its
  dependencies at all. We only caught it by reading `requirements.txt`. (That repo is
  gone now; newer OANDA community servers are real MCP.)
- **Least privilege.** If read-only answers your question, use read-only. Most people
  wiring up an LLM want analysis, not execution — and analysis needs no trading scope.
  Alpaca's `ALPACA_TOOLSETS` and Kraken's service scopes let you leave the trading
  tools out entirely, server-side.
- **Separate the brain from the hands.** Analysis and execution don't have to be the
  same connector, and there's a real argument they shouldn't be.

## 📡 Watch for broker updates

Brokers ship MCP servers and APIs quietly. `scripts/check-upstream.mjs` probes every
entry's `/llms.txt`, `/llms-full.txt`, `/openapi.json`, cited docs pages, MCP endpoints
and GitHub repos, then diffs them against a committed snapshot.

```bash
node scripts/check-upstream.mjs            # what changed since the last snapshot
node scripts/check-upstream.mjs robinhood  # one broker
node scripts/check-upstream.mjs --update   # accept the new state (after reading it)
./scripts/install-hooks.sh                 # run it automatically after every git pull
```

A 403 is checked against a canary path so "no such file" is not mistaken for a bot wall.
Output is tagged `CHANGED`, `NEW` (a broker just published an llms.txt or OpenAPI spec),
`GONE` (surface vanished or repo archived) and `DEAD` (endpoint 404s). It ships as an
agent skill too: [`skills/broker-upstream-check`](skills/broker-upstream-check/SKILL.md).

A [weekly GitHub Action](.github/workflows/upstream.yml) runs the same check every Monday and
opens one tracking issue with the diff. It reports; it never edits entries on its own,
because a hash change is a lead, not a verdict.

## 🤝 Contributing

Corrections are the most valuable thing you can send — this space moves fast, and a
stale entry is how a list like this becomes worthless.

The one rule: **every claim traces to a source you actually opened.** Not a roundup,
not "pretty sure." If you couldn't verify it, say so in Caveats — a hedge is useful, a
confident wrong answer isn't.

See [contributing.md](contributing.md). `node scripts/check-freshness.mjs` shows which
entries are aging.

---

## 🧠 The brain that decides what to trade

This list is the **hands** — it tells you *where* an AI agent can place an order. It says
nothing about *what* to trade. That's a separate job, and there's a free, open-source
answer for it:

**[alpha-skills](https://github.com/mphinance/alpha-skills)** — 114 AI agent skills for
quant research: screeners (VCP, CANSLIM, PEAD), regime detectors, an edge-research
pipeline, options and risk tooling. It ships a **`broker-mcp-selector`** skill built
directly on this directory, so once a skill produces a plan, the agent can pick a broker
from here and execute it safely (paper-by-default, least-privilege).

The pattern the skills enforce is the same one this list argues for: **separate the brain
from the hands.** Analysis needs no trading scope; keep the connector that decides *what*
apart from the one that can *submit*.

---

Maintained alongside [TraderMatrix Pro](https://tradermatrix.pro/?ref=MPHINANCE) — an MCP
*intelligence* layer (screeners, options flow, technicals) that deliberately doesn't place
trades — and its free, credential-light sibling [momentum-mcp](https://github.com/mphinance/momentum-mcp)
(73 open MCP tools, no subscription required). So the full stack:
[alpha-skills](https://github.com/mphinance/alpha-skills) is the brain, the brokers above
are the hands, TraderMatrix/momentum-mcp are the live-data intelligence feeding both, and
[Vesper](https://github.com/mphinance/trading-agent) is a live agent built on all three with
a human-approval gate before any order. The [SDK](https://github.com/mphinance/traderdaddy-sdk)
is open source.
