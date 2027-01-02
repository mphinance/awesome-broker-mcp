<h1 align="center">Awesome Broker MCP</h1>

<p align="center">
  <b>Which brokers can an AI actually trade through?</b><br>
  <sub>97 brokers checked at the source. Including the ones with nothing.</sub>
</p>

<p align="center">
  <a href="https://awesome.re"><img src="https://awesome.re/badge-flat2.svg" alt="Awesome"></a>
  <img src="https://img.shields.io/badge/entries-97-1f6feb" alt="97 entries">
  <img src="https://img.shields.io/badge/official%20servers-70-3fb950" alt="70 official">
  <img src="https://img.shields.io/badge/confirmed%20no%20route-11-f85149" alt="11 confirmed none">
  <img src="https://img.shields.io/badge/last%20verified-2027--01--01-3fb950" alt="Last verified 2027-01-01">
  <a href="license"><img src="https://img.shields.io/badge/license-CC0--1.0-8957e5" alt="CC0-1.0"></a>
</p>

<p align="center">
  <sub><b>The mphinance AI trading stack</b></sub><br>
  <sub>🧠 <b>Brain</b> · <a href="https://github.com/mphinance/alpha-skills">alpha-skills</a> — 133 analysis skills that decide <i>what</i> to trade &nbsp;•&nbsp; 🖐️ <b>Hands</b> · this list — <i>where</i> an AI can actually place the order &nbsp;•&nbsp; 📡 <b>Intelligence</b> · <a href="https://tradermatrix.pro/?ref=MPHINANCE">TraderMatrix Pro</a> &nbsp;•&nbsp; 🔧 <b>Free Tools</b> · <a href="https://github.com/mphinance/momentum-mcp">momentum-mcp</a> — 73 open MCP tools, no paid feed required &nbsp;•&nbsp; 🤖 <b>Agent</b> · <a href="https://github.com/mphinance/trading-agent">Vesper</a> — a LangGraph trading agent for Webull; its vendored <code>broker-mcp-selector</code> skill is backed by this directory</sub>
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
corrections are documented in place, not quietly edited.

## 🚀 Start here

**Just tell me what to use:**

| If you want…                               | Use                                     | Why                                                                                                                                                                              |
| ------------------------------------------ | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🛡️ **The safest thing that still trades** | Interactive Brokers                     | The server *cannot* submit. You approve every order in IBKR's own UI. Architectural, not a setting.                                                                              |
| 🧪 **To experiment without risking money** | Alpaca (local server) or Kraken         | Paper/sandbox is the **default**, and you can leave trading tools off entirely, server-side. Alpaca's hosted endpoint has no such default: its live URL is live.                 |
| 📊 **Analysis only, no execution**         | SnapTrade (portfolio server) / Truthifi | Connect SnapTrade's read-only portfolio endpoint, not its trading one; Truthifi has a few write tools. Most people wiring up an LLM want analysis — that needs no trading scope. |
| 🌍 **Crypto**                              | Kraken, OKX, Bybit, Gemini              | All official, all trade, and many more now (Bitget, Gate, MEXC, Luno and others, see the Crypto table). Crypto is years ahead of traditional brokerage here.                     |
| 🇮🇳 **India**                             | Zerodha, Upstox                         | Both official. Zerodha trades, with per-order approval by default; Upstox is read-only.                                                                                          |
| 🏦 **Fidelity / Vanguard / M1**            | *Nothing good*                          | No account route. Vanguard's official MCP is advisor-only public model-portfolio data (read-only, no accounts). See confirmed no MCP route.                                      |

**🧰 Agent skills catalog:** see [docs/skills/](docs/skills/README.md) for what each broker's official and community agent skills do, and which guardrails are code versus prompt text.

**🛡️ Is this broker safe to give my AI?** The [`broker-safety-check`](skills/broker-safety-check/SKILL.md) skill answers that from this directory: can it trade, is there a paper mode, who approves an order, and how that approval gets skipped.

**🍳 Cookbook:** see [docs/cookbook/](docs/cookbook/README.md) for broker-published recipes (ConnectTrade's API cookbook, Kraken's CLI walkthroughs, Public's templates and more), community demos and bots with live or paper marked, and the curated lists that already link these repos.

**🔎 Ask the sources directly:** the [awesome-broker-mcp source pack](https://notebook.google.com/notebook/7764266e-a289-4224-9cca-d0b278f7b7ca) is a public NotebookLM notebook of the primary docs behind these entries (broker MCP docs, API references, server repos). Chat with it, or open its briefing, mind map, infographic and audio overview. It answers from the sources and says "unconfirmed" when none back a claim.

**⚠️ Read before you connect one to real money first.** Some of these place live
orders on a tool call, and one has no paper mode at all.

![Every entry compared: status, trading capability, server type, and the caveat that matters most for each](images/broker-mcp-full-comparison.png)

<sub>Generated from the tables below by `node scripts/build-chart.mjs`, so it can't
drift from them — regenerate it whenever an entry changes.</sub>

**The pattern worth noticing:** the official integrations trend conservative — hosted
plus draft-approval (IBKR,
Trade It), or hosted with no execution path at
all (Kalshi's official connector, SnapTrade's portfolio endpoint), or
hosted where an order is only a queued instruction a human confirms in the broker's own app
(Webull's Cloud MCP, Questrade). The brokers with the most compliance exposure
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
- [🤖 Query this list from your agent](#-query-this-list-from-your-agent)
- [📡 Watch for broker updates](#-watch-for-broker-updates)
- [🤝 Contributing](#-contributing)
- [🧠 The brain that decides what to trade](#-the-brain-that-decides-what-to-trade)

## 🧭 How to read this

**The legend.** Two things decide almost everything: *who wrote it* and *can it actually
place an order*.

|     | Means                                                                                  |
| --- | -------------------------------------------------------------------------------------- |
| ✅   | **Trades.** Places a real order on its own tool call.                                  |
| 📝  | **Draft only.** Builds an order; *you* submit it in the broker's UI. The server can't. |
| 👁️ | **Read-only.** Cannot place an order. Some of these are official and deliberate.       |
| 🔀  | **Both.** Ships two servers — one reads, one trades.                                   |
| ⚠️  | **Caveat that changes the answer.** Read the page before acting.                       |
| 💀  | **Dead upstream.** The repo is gone; only mirrors remain.                              |
| ❌   | **No MCP route.** Checked, confirmed nothing exists.                                   |

> The "official" count is first-party routes: hosted servers, local servers, and a few first-party CLI or skills packs with no MCP server (marked **No MCP** in the tables). It does not mean every one is production-ready; check the entry.

### Status — who wrote it

**Official** — first-party, built or hosted by the broker.

**Community** — a third-party repo. Not endorsed by the broker. Some are excellent.
You are still handing broker credentials to a stranger's code.

**Aggregator-only** — no direct server; reachable only through an aggregator such as SnapTrade, Truthifi or ConnectTrade.

**None** — checked, confirmed nothing exists.

**"Has an MCP server" and "can trade" are different claims**, and the gap between them is
where most of the confusion lives. Webull ships two servers; the cloud one can only queue
instructions that you confirm in the Webull app. IG, Upstox and
Crypto.com's hosted server are official but deliberately read-only (Crypto.com's separate local `cdcx-cli` server can trade).
eToro's official server used to be docs-only and now trades, through signed two-step prepare/place tokens.

### Three traps worth knowing before you read the tables

> **1. official/community ≠ local/remote.** Who wrote it and where it runs are
> *independent* axes. Alpaca and Kraken are
> official **and** local. We shipped that error ourselves — Alpaca sat under "community"
> because it runs locally, which slandered a broker who built and stands behind it.
>
> **2. A README claiming MCP doesn't make it MCP.** We verify the tool surface, not the
> marketing. `davdunc/mcp_etrade` has `place_order` in its library but never registers
> it as an MCP tool — it *cannot* trade, whatever the listings say.
> One "OANDA MCP server" (since removed) had no MCP SDK in its
> dependencies at all; it was a FastAPI app claiming MCP in prose. It cuts both ways: a Trade
> Republic server says orders are "coming soon" while its code already registers `place_order`.
>
> **3. Safe defaults are not the norm.** A few ship paper/sandbox by default. One has
> no paper mode at all. Most sit in between, and the difference is
> one env var you have to know about.

### 🛡️ Safety posture at a glance

The most useful sort order in this whole directory — what happens if you connect it and
say something careless:

| Posture                             | Who                                                                                    | What it means                                                                                                                                                                                                                                                                                                           |
| ----------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Cannot execute, by design**       | IBKR                                                                                   | The server physically can't submit. No env var turns it on.                                                                                                                                                                                                                                                             |
| **Draft-first, tool-flow enforced** | Trade It · ConnectTrade                                                                | Must draft, show you, then a second tool call executes (ConnectTrade adds a 2-minute expiry and read/trade token scopes). A server-side step, but the confirm is still a tool call the assistant makes, so it is only as strong as your client's human-in-the-loop.                                                     |
| **Paper / sandbox by default**      | Alpaca (local server only; hosted paper is a separate URL) · Kraken · Webull           | Live trading is opt-in via an env var or scope. Server-side.                                                                                                                                                                                                                                                            |
| **Live on a tool call**             | Robinhood · Tradier · tastytrade (defaults to **production**) · most community servers | No approval step the broker enforces by default (Robinhood has an opt-in toggle, off for MCP accounts). Your client config is the only guardrail.                                                                                                                                                                       |
| **Live, and no paper mode exists**  | Public.com                                                                             | Preflight tools plus your client's approval prompt, OAuth scopes on the hosted server, and dedicated accounts as the real safeguard. The local server (v0.11.0) adds a server-side preflight, elicitation confirm and optional `PUBLIC_COM_MAX_ORDER_*` caps. Every confirmation is real money. Nothing to practise on. |

**Two axes people conflate:** official/community is about *who wrote it*. local/remote
is about *where it runs*. They're independent — Alpaca and Kraken are official **and**
local. We shipped that error ourselves; see alpaca.md.

**A README claiming MCP doesn't make it MCP.** We verify the tool surface, not the
marketing. `davdunc/mcp_etrade` has `place_order` in its library but never registers
it as an MCP tool — it cannot trade, whatever the listings say.
One "OANDA MCP server" (since removed) had no MCP SDK in its
dependencies at all.

**Where the landscape actually is:** crypto exchanges are well ahead of traditional
brokers. Kraken, OKX, Bybit and Gemini all ship first-party servers with real
execution. So does India (Zerodha, Dhan) and Asia broadly (Longbridge, Tiger). Most
of the big US retail names (Fidelity, M1, Betterment) have nothing at all,
and Vanguard's only official server is advisor-only public model data.

## 🏛️ Official servers

First-party. Built or hosted by the broker themselves.

### 📈 Equities & multi-asset

| Broker                                                                    | Trades?       | What it trades                                                                                                                                                                                                                                                                                                                       | Type                                  |
| ------------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------- |
| [Alpaca](brokers/alpaca.md)                                               | ✅ Yes         | Equities, ETFs, crypto, multi-leg options; fixed income quotes only. 🛡️ **Paper by default on the local server**; hosted OAuth endpoints exist with separate live and paper URLs                                                                                                                                                    | Local (`uvx`) + Remote (hosted OAuth) |
| [Interactive Brokers](brokers/interactive-brokers.md)                     | 📝 Draft only | Global, multi-asset. 🛡️ The server *cannot* submit — you approve every order in IBKR's own UI                                                                                                                                                                                                                                       | Remote                                |
| [Robinhood](brokers/robinhood.md)                                         | ✅ Yes         | Stocks, options, crypto (futures not listed). Dedicated MCP account; trade approvals exist but are **off by default** for external agents                                                                                                                                                                                            | Remote                                |
| [Tradier](brokers/tradier.md)                                             | ✅ Yes         | Equities + multi-leg options                                                                                                                                                                                                                                                                                                         | Remote                                |
| [tastytrade](brokers/tastytrade.md)                                       | ✅ Yes         | Quotes, option chains, order entry. ⚠️ **Defaults to production**; sandbox is opt-in. Dry-run-gated orders, `READ_ONLY` switch. A community server (`tasty-agent`) also exists                                                                                                                                                       | Local                                 |
| [Webull](brokers/webull.md)                                               | 🔀 Both       | Cloud MCP queues order instructions you confirm in the Webull app; `webull-openapi-mcp` (local) places orders directly. 🛡️ **Sandbox by default**                                                                                                                                                                                   | Remote + local                        |
| [TradeStation](brokers/tradestation.md)                                   | ✅ Yes         | Stocks and options. Needs a funded, qualifying account; request access in HUB. Says it confirms before orders, but not where that is enforced                                                                                                                                                                                        | Remote                                |
| [Public.com](brokers/public.md)                                           | ✅ Yes         | Stocks, ETFs, options, crypto, bonds; brokerage + IRA + business. Hosted OAuth server at `mcp.public.com/mcp`. The local server (v0.11.0) preflights and confirms every order and can also buy event contracts; whether the hosted one exposes that is unconfirmed. ⚠️ **No paper mode, all orders live**                            | Remote + local                        |
| [Charles Schwab](brokers/schwab.md)                                       | ✅ Yes         | Official MCP server in **pilot** (select Claude clients): prepare, place and manage trades on thinkorswim-enabled accounts with you in the loop. Approval mechanism undocumented. A separate advisor-only server is read-only. Community servers: equities, options, bracket/OCO, opt-in                                             | Remote + local                        |
| [Scalable Capital](brokers/scalable-capital.md)                           | 📝 Draft only | EU stocks, ETFs and savings plans. Agent prepares the order, and 🛡️ every one must be **confirmed in the Scalable app with 2FA**. Orders need "Full access"; payments never exposed                                                                                                                                                 | Remote                                |
| [Questrade](brokers/questrade.md)                                         | 📝 Draft only | Canada. Stocks, ETFs and single-leg options, 33 tools. 🛡️ Every order, change or cancel must be **approved in the Questrade app**, including orders from automated Flows. Community servers are read-only                                                                                                                           | Remote                                |
| [eToro](brokers/etoro.md)                                                 | ✅ Yes         | Official MCP opens and closes positions via two-step `prepare-*` / `place-*` tokens (about 2 min expiry), demo or real account chosen explicitly. Generic `execute-write` has no server-side confirm. Agent Portfolios is still **REST, not MCP**                                                                                    | Remote                                |
| [Longbridge](brokers/longbridge.md)                                       | ✅ Yes         | US + HK equities, options, warrants. 205 tools, OAuth 2.1. Since v0.18.0 every money-moving write (orders, multi-leg, DCA, alerts) needs confirmation: an elicitation form on capable clients, otherwise a dry-run code (a mistake guard, not human approval)                                                                        | Remote                                |
| [Tiger Brokers](brokers/tiger-brokers.md)                                 | ✅ Yes         | Stocks, options, futures across US/HK/CN/SG. Local server's only guardrail is `TIGERMCP_READONLY`; hosted OAuth server is read-only                                                                                                                                                                                                  | Local (`uvx`) + remote (read-only)    |
| [moomoo / Futu](brokers/moomoo.md)                                        | ✅ Yes         | Official hosted MCP at `mcp.moomoo.com/mcp` (OAuth, selectable scopes; real orders need `trade:write` and the trade password), plus official **Agent Skills** driven by the `moomoo` CLI (no OpenD). The `moomoo-agent-plugin` skills are query-only by instruction. Only some orders need a second confirm call; no caps documented | Remote + Local                        |
| [TradeZero](brokers/tradezero.md)                                         | ✅ Yes         | Official hosted MCP (launched 2026-08-08): 21 tools (14 read, 7 write), OAuth, no market data. Guardrails are client-side only                                                                                                                                                                                                       | Remote                                |
| [NinjaTrader](brokers/ninjatrader.md) / [Tradovate](brokers/tradovate.md) | ✅ Yes         | Futures. One official hosted server (OAuth 2.1, 29 tools) covers both; can place orders, including brackets and trailing stops                                                                                                                                                                                                       | Remote                                |
| [Kalshi](brokers/kalshi.md)                                               | 👁️ No        | Event contracts. Official hosted connector is read-only; order placement via community servers or Coinbase's official MCP (eligible US accounts)                                                                                                                                                                                     | Remote                                |
| [Vanguard](brokers/vanguard.md)                                           | 👁️ No        | Official advisor tools MCP: one tool, `get_model_portfolios`, public US model-portfolio data, no sign-in, no client or account data. Handshake unconfirmed (endpoint did not answer us). Account access only via SnapTrade / Truthifi, read-only                                                                                     | Remote                                |
| [Korea Investment & Securities](brokers/korea-investment.md)              | ✅ Yes         | Korean stocks, futures/options, bonds, plus overseas stocks. 8 dispatcher tools over about 166 operations. ⚠️ **Demo is the default, but real vs demo is a per-call parameter and only a prompt restricts live; no confirm step or order caps. Fetches code from the repo's main branch at run time**                                | Local                                 |
| [Zerodha](brokers/zerodha-kite-connect.md)                                | ✅ Yes         | Indian equities, F&O, commodities. 🛡️ Each order needs approval in a client form or signed-in Kite page unless you opt out; ⚠️ GTT and alert-to-order changes skip that                                                                                                                                                             | Remote + local                        |
| [Upstox](brokers/upstox.md)                                               | 👁️ No        | Read-only by design                                                                                                                                                                                                                                                                                                                  | Remote                                |
| [Groww](brokers/groww.md)                                                 | ✅ Yes         | Indian stocks and F&O: portfolio analysis, F&O analysis and order placement. Hosted, OAuth (announced 2025-08-04)                                                                                                                                                                                                                    | Remote                                |
| [Dhan](brokers/dhan.md)                                                   | ✅ Yes         | Hosted `mcp.dhan.co/mcp` (OAuth). Official docs name 9 tools including live place/modify/cancel and alerts that fire orders; no server-side confirm stated                                                                                                                                                                           | Remote                                |
| [5paisa](brokers/5paisa.md)                                               | ✅ Yes         | "5paisa MCP" via Claude Desktop on the XStream APIs. Low confidence: no repo or license found                                                                                                                                                                                                                                        | Local                                 |
| [FYERS](brokers/fyers.md)                                                 | 👁️ No        | Hosted read-only server (`mcp.fyers.in/mcp`): portfolio and market data                                                                                                                                                                                                                                                              | Remote                                |
| [Kotak Neo](brokers/kotak-neo.md)                                         | 👁️ No        | Hosted read-only server: holdings, portfolio, order book, research                                                                                                                                                                                                                                                                   | Remote                                |
| [Woodstock](brokers/woodstock.md)                                         | ✅ Yes         | Japan. Hosted MCP (`mcp.app.woodstock.co/mcp`, OAuth). ⚠️ The page warns orders may go through without a confirmation step                                                                                                                                                                                                           | Remote                                |
| [Freedom24](brokers/freedom24.md)                                         | ✅ Yes         | Tradernet API MCP, 61 tools, API-key auth (`tradernet.com/mcp/tn`). ⚠️ No server-side confirm on orders                                                                                                                                                                                                                              | Remote                                |

### ₿ Crypto

*Crypto is years ahead of traditional brokerage here: a dozen first-party routes that trade, from hosted servers to local CLIs, plus skills-only packs (HTX, Revolut X, BingX) with no MCP server.*

| Exchange                            | Trades?                         | What it trades                                                                                                                                                                                                                                 | Type                                |
| ----------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| [Kraken](brokers/kraken.md)         | ✅ Yes                           | Spot (1,400+ pairs), futures, tokenized stocks (xStocks not in the USA), forex. 🛡️ **Paper built in**; live is opt-in per scope                                                                                                               | Local                               |
| [OKX](brokers/okx.md)               | ✅ Yes                           | Spot, swap, futures, options, grid bots                                                                                                                                                                                                        | Local                               |
| [Bybit](brokers/bybit.md)           | ✅ Yes                           | Spot, derivatives, options, positions. 🛡️ Order writes need approval through an MCP form                                                                                                                                                      | Local                               |
| [Gemini](brokers/gemini.md)         | ✅ Yes                           | Full Gemini trading API surface (local server). A hosted `api.gemini.com/mcp` also exists and calls itself read-only                                                                                                                           | Local (+ hosted, read-only)         |
| [Coinbase](brokers/coinbase.md)     | ✅ Yes                           | Coinbase for Agents (hosted, OAuth): spot crypto, US equities, futures and Kalshi event contracts (eligible US accounts) on your real account. Portfolio scoping and OAuth scopes, no forced confirm. Plus the onchain `cdp mcp` wallet server | Remote + local                      |
| [Binance](brokers/binance.md)       | ✅ Yes                           | Official hosted `agent.binance.com/mcp/agentic` (OAuth): spot, margin, convert and futures in a separate sub-account, no withdrawal scope. The agent asks before orders; no server-side gate documented                                        | Remote                              |
| [Crypto.com](brokers/crypto-com.md) | ✅ Yes (local) / 👁️ No (hosted) | Hosted server is market data only. First-party local `cdcx-cli` (95 tools) trades; its `acknowledged` flag is model-supplied, and the CLI never prompts in JSON mode                                                                           | Remote (read-only) + Local (trades) |
| [Bitget](brokers/bitget.md)         | ✅ Yes                           | Spot, futures and more via 14 tools over 89 operations on the Unified Trading Account. 🛡️ `--read-only` and `--paper-trading` flags. Ordinary orders execute with no confirm                                                                  | Local                               |
| [Gate](brokers/gate-io.md)          | ✅ Yes                           | Official hosted servers split by function (`api.gatemcp.ai`), plus `gate-cli` and a skills marketplace. Trading endpoints answered HTTP 404 when probed on 2026-12-12 (research endpoints were up), so check before relying on it              | Remote + local                      |
| [MEXC](brokers/mexc.md)             | ✅ Yes                           | Official CLI with a local MCP server, 309 operations (63 need no key). 🛡️ `--read-only`, `--dry-run`. Pre-1.0                                                                                                                                 | Local                               |
| [Luno](brokers/luno.md)             | ✅ Yes                           | Luno exchange API as an MCP server (Go, MIT). Writes off by default                                                                                                                                                                            | Local                               |
| [HTX](brokers/htx.md)               | ✅ Yes                           | **No MCP:** official CLI plus 17 agent skills (`htx-skills-hub`) driving a local `htx-cli`. Order writes are dry runs until `--confirm`                                                                                                        | Local (skills)                      |
| [Revolut X](brokers/revolut-x.md)   | ✅ Yes                           | **No MCP:** 7 official agent skills for the Revolut X API, technical preview                                                                                                                                                                   | Skills                              |
| [BingX](brokers/bingx.md)           | ✅ Yes                           | **No MCP:** 34 official skill modules. 🛡️ Simulated VST environment, CONFIRM required for live writes                                                                                                                                         | Skills                              |

### 💱 Forex / CFD

| Broker                                            | Trades?      | What it trades                                                                                                                                                                 | Type                  |
| ------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| [cTrader (Spotware)](brokers/ctrader-spotware.md) | ✅ Yes        | Whatever your cTrader broker offers — FX, indices, commodities, crypto CFDs. The public OAuth URL is read-only; trading needs the per-account token config or the local server | Remote + local        |
| [ThinkMarkets](brokers/thinkmarkets.md)           | ✅ Yes        | CFDs on ThinkTrader — place, modify, close. Read-only or full-access scope, demo accounts, 7-day connections. Claude is the only confirmed client                              | Remote (per-user URL) |
| [TraderEvolution](brokers/traderevolution.md)     | ✅ Yes        | 31 tools per the vendor: market/limit/stop + complex orders                                                                                                                    | Unknown               |
| [IG](brokers/ig.md)                               | 👁️ No       | Strictly read-only: prices, positions, P&L, margin. ⚠️ **ChatGPT app only (AU)**; Claude is "coming soon"                                                                      | Remote                |
| [Axi](brokers/axi.md)                             | ✅ Yes        | MT5 accounts, live or demo, via a first-party hosted connector (`mcp.axi.com/mcp`, OAuth). Page says every action needs your approval                                          | Remote                |
| [Capital.com](brokers/capital-com.md)             | ✅ Yes        | CFDs via the open-source `capital-mcp` (MIT). 🛡️ Demo default, two-phase confirm to open or amend (closes and cancels have no preview)                                        | Local                 |
| [XBTFX](brokers/xbtfx.md)                         | ✅ Yes        | FX, metals, indices, crypto, stocks on XBTFX MT5 accounts. 18 tools (8 read, 10 trade), MIT                                                                                    | Local                 |
| [Dukascopy](brokers/dukascopy.md)                 | ✅ Demo only  | JForex **demo** accounts only today; live "coming soon", no live endpoint. Experimental                                                                                        | Remote                |
| [Axiory](brokers/axiory.md)                       | ⚠️ Announced | Axiory.ai beta platform with an MCP server. No endpoint or tool list published and its own pages disagree on execution                                                         | Remote (unpublished)  |
| [FundedNext](brokers/fundednext.md)               | 👁️ No       | Prop firm. Official hosted MCP (`mcp.fundednext.com`, OAuth) for account data. States it cannot place trades                                                                   | Remote                |
| [The5ers](brokers/the5ers.md)                     | 👁️ No       | Prop firm. Official hosted MCP (`mcp.the5ers.com/mcp`), read-only per its own handshake                                                                                        | Remote                |

*Not a broker, but worth knowing: TradingView ships an official MCP (`mcp.tradingview.com/mcp`, beta, paid plans) for charts, watchlists, alerts and data. It does not trade.*

## 👥 Community servers

Third-party. **Not endorsed by the broker.** Check the last commit before trusting one
with an account — abandonment is a live risk here, and several below are already
effectively dead.

| Broker                                      | Trades?              | What it trades                                                                                                                                                                                                                       | Type                   |
| ------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| moomoo / Futu                               | ✅ Yes                | `moomoo-api-mcp` — the genuine standalone MCP server. 🛡️ SIMULATE-only until you set trade creds + `unlock_trade`                                                                                                                   | Local + OpenD gateway  |
| eToro                                       | ✅ Yes                | 35 tools against your own account. Defaults to `demo`. Community alternative to the official server                                                                                                                                  | Local (`npx`)          |
| [Saxo Bank](brokers/saxo-bank.md)           | ✅ Yes                | Equities, FX, CFDs, futures, options. 🛡️ Writes are triple-gated, SIM by default                                                                                                                                                    | Local                  |
| [Angel One](brokers/angel-one.md)           | ✅ Yes                | Indian equities + F&O via SmartAPI                                                                                                                                                                                                   | Local                  |
| NinjaTrader                                 | ✅ Yes                | Futures, via a connected NT8 desktop install (community alternative to the official hosted server)                                                                                                                                   | Local (bridges to NT8) |
| Tradovate                                   | ✅ Yes                | Futures — market/limit, configurable TIF (community alternative to the official hosted server)                                                                                                                                       | Local                  |
| Kalshi                                      | ✅ Yes                | Event contracts — create/amend/cancel orders (the official connector cannot trade)                                                                                                                                                   | Local                  |
| [Polymarket](brokers/polymarket.md)         | ✅ Yes                | Outcome tokens — market + limit orders                                                                                                                                                                                               | Local                  |
| [Hyperliquid](brokers/hyperliquid.md)       | ✅ Yes                | Perpetuals and spot on the Hyperliquid DEX                                                                                                                                                                                           | Local                  |
| [Fidelity](brokers/fidelity.md)             | ✅ Yes                | ⚠️ Drives Fidelity's website with Playwright — your password + 2FA. `dry_run` defaults true on orders, but `fidelity_transfer` moves cash with no guard. ⚠️ Original repo deleted; a copy survives                                   | Local                  |
| [Trading 212](brokers/trading212.md)        | ✅ Yes                | Market/limit/stop + cancel, on the official beta API. ⚠️ KyuRish server's quickstart config hardcodes `live` (Rohan's defaults to `demo` and has a `TRADING212_READ_ONLY` switch)                                                    | Local                  |
| [XTB](brokers/xtb.md)                       | 💀 Dead              | **Upstream repo is deleted.** Survives only as mirrors and unaudited npm packages. ⚠️ The code includes a tool that runs shell commands                                                                                              | Local                  |
| Interactive Brokers                         | ⚠️ Varies            | Superseded by the official connector — use that instead                                                                                                                                                                              | Local                  |
| [E*TRADE](brokers/etrade.md)                | ✅ Yes, behind a flag | Community only. `sblattj/etrade-mcp` places orders with `ETRADE_ALLOW_ORDERS=1` (preview then place; default env is **prod**). `davdunc/mcp_etrade` cannot trade                                                                     | Local                  |
| [OANDA](brokers/oanda.md)                   | ✅ Yes                | Forex and CFDs via two community servers, practice by default. Live orders are opt-in by env var, with no per-order confirm                                                                                                          | Local                  |
| [Trade Republic](brokers/trade-republic.md) | ✅ Yes, unofficial    | ⚠️ Reverse-engineers a private API; **may violate ToS**. The visusnet README says orders are "coming soon", but its code registers a live `place_order` with no confirm step (untested)                                              | Local                  |
| [Fineco](brokers/fineco.md)                 | 👁️ No               | Read-only                                                                                                                                                                                                                            | Local                  |
| [Wealthsimple](brokers/wealthsimple.md)     | ✅ Yes, unofficial    | ⚠️ Only via `noahchalifour/ws` (0 stars, created 2026-11-14): private GraphQL API, **ToS forbids API trading**, account-termination risk. Wealthsimple has no official MCP; the other servers are public help/marketing content only | Local                  |
| [Deriv](brokers/deriv.md)                   | 👁️ No               | Community repo: 2 read-only tools, upstream now 404. Official hosted `mcp-api.deriv.com/mcp` is docs and schema plus two read-only account tools, and cannot trade                                                                   | Local                  |
| [Wealthfront](brokers/wealthfront.md)       | 👁️ No               | Official remote MCP (OAuth): balances, holdings, tax lots. A help page suggests allocation changes; not yet verified                                                                                                                 | Remote                 |
| [DEGIRO](brokers/degiro.md)                 | ✅ Yes, behind a flag | ⚠️ **No official API.** `jaenster/degiro-mcp` uses DEGIRO's private web API (may breach terms, days old); order tools exist only with `DEGIRO_TRADING=true`. `ivanrad07/degiro-mcp` is read-only                                     | Local                  |

## 🔗 Aggregators

One endpoint, many brokers. **Most are read-only** — good for "what do I hold
everywhere," not a substitute for a broker's own trading server.

| Aggregator                                                          | Trades?                                                                                                                                                   | Covers                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Trade It](aggregators/trade-agent.md) *(was Trade Agent)*          | ✅ Yes — 🛡️ draft-first by default; auto-execute can be switched on                                                                                       | Robinhood, Schwab, E*TRADE, Moomoo, Webull, Public, tastytrade, TradeStation, Coinbase, Kraken                                                                                                                                                                                                                                                                                                                                     |
| [ConnectTrade](aggregators/connecttrade.md)                         | ✅ Yes — 🛡️ mandatory two-step confirm, scoped tokens. B2B: needs platform credentials                                                                    | 24 brokers; 14 trade (Alpaca, Clear Street, eToro, IBKR, Lightspeed, NinjaTrader, Public, Sterling, tastytrade, TradeStation, Tradier, TradeZero, Tradovate, Webull), 10 read-only (Schwab, Fidelity, 8 banks)                                                                                                                                                                                                                     |
| [SnapTrade](aggregators/snaptrade.md)                               | 🔀 Both: read-only portfolio endpoint plus a separate trading endpoint (preview token, 5 min)                                                             | Not enumerated on the MCP docs page (ask `list_supported_brokerages`); the older list of Robinhood, Schwab, Fidelity and others is unverified                                                                                                                                                                                                                                                                                      |
| [Truthifi](aggregators/truthifi.md)                                 | 👁️ No — reads only; 3 non-financial write tools                                                                                                          | 18,000+ institutions                                                                                                                                                                                                                                                                                                                                                                                                               |
| [Plaid](aggregators/plaid.md)                                       | 👁️ No                                                                                                                                                    | Official, but developer diagnostics and Sandbox only, no account data                                                                                                                                                                                                                                                                                                                                                              |
| [Teller](aggregators/teller.md)                                     | 👁️ No                                                                                                                                                    | Community, read-only                                                                                                                                                                                                                                                                                                                                                                                                               |
| [Parlay](aggregators/parlay.md)                                     | 👁️ No — read-only prediction-market data                                                                                                                 | Polymarket, Kalshi, Limitless, Manifold. Research only, not a broker route                                                                                                                                                                                                                                                                                                                                                         |
| [Match-Trader](aggregators/match-trader.md)                         | ✅ Yes                                                                                                                                                     | Platform vendor with two hosted MCPs. **For Traders** (`mcp.match-trader.com/mcp`, per-account Bearer token with scoped functions, probe 401): read plus open, close and pending orders, usable only if your broker or prop firm runs Match-Trader and allows API access. **For Brokers**: staff-only, read-only today, no endpoint published. A separate read-only server (`mcp-read.match-trader.com/mcp`) has no trading tools. |
| [Leverate](aggregators/leverate.md)                                 | ✅ Yes, B2B                                                                                                                                                | MCP for Traders (broker enables it; live or demo) plus a back-office MCP for brokers. No endpoint published. For traders at brokers using Leverate                                                                                                                                                                                                                                                                                 |
| [Fortex 7](aggregators/fortex.md)                                   | ⚠️ Claimed, B2B                                                                                                                                           | Broker-tech vendor with built-in MCP servers per marketing posts. Low confidence, trade claim on one page only. For brokerages using Fortex                                                                                                                                                                                                                                                                                        |
| [MetaTrader 5 (MetaQuotes)](aggregators/metaquotes-metatrader-5.md) | ✅ Yes                                                                                                                                                     | MetaQuotes help page describes MCP for MT5. Build that introduced it unclear (6030 vs 6060). A community mql5 server also exists. For MT5 brokers                                                                                                                                                                                                                                                                                  |
| [B2Trader (B2Broker)](aggregators/b2trader.md)                      | ✅ Yes, B2B                                                                                                                                                | Broker-tech vendor docs list 23 read-only tools and 39 full-access tools. No confirmation step. For brokers on B2Broker's platform                                                                                                                                                                                                                                                                                                 |
| [Your Bourse](aggregators/yourbourse.md)                            | ✅ Yes                                                                                                                                                     | `trade-server-mcp` (Apache-2.0, v2.2.0): plan then commit to open or close. ⚠️ Order changes and cancels run at once. Self-hosted                                                                                                                                                                                                                                                                                                  |
| [LuxAlgo Broker SDK](aggregators/luxalgo-broker-sdk.md)             | 👁️ No — MCP `broker_*` tools are read-only; the SDK's separate experimental orders module (Alpaca, Tradier, Binance testnet) is not exposed through them | 22 brokers + CSV import (Alpaca, Schwab, TradeStation, E*TRADE, Coinbase, Kraken, IBKR Flex, tastytrade and others). Community, MIT, keys stay local. Type: Remote + local (broker tools local-only)                                                                                                                                                                                                                               |
| [Tickwire](aggregators/tickwire.md)                                 | ✅ Yes — no server-side preview token; read-only scopes, kill switches and optional pre-trade hooks                                                                   | Any broker offering MT4 or MT5; hosted remote MCP with a free simulated sandbox                                                                                                                                                                                                                                                                                                                                                   |
| [Bitpont](aggregators/bitpont.md)                                   | ✅ Yes — relays wallet-signed transactions for a specific execution ticket                                                                                 | On-chain crypto swaps and bridges                                                                                                                                                                                                                                                                                                                                                                                                  |

Read-only is the norm for a reason. An aggregator already holds delegated credentials
to every account you've linked; giving an LLM write access *through* that layer stacks
two trust boundaries. Most vendors draw the line at reads and leave execution to the
broker.

## 🚧 Reachable only via an aggregator

No direct server, official or community.

| Broker                              | Route                                   | Trading                 |
| ----------------------------------- | --------------------------------------- | ----------------------- |
| [Lightspeed](brokers/lightspeed.md) | ConnectTrade MCP (platform credentials) | ✅ Yes, via ConnectTrade |

> Fidelity and Trading 212 used to sit here. Both were wrong — each has a direct
> community server that places real orders. They're in
> Community servers now, with the caveats that route deserves.

## ❌ Confirmed no MCP route

Checked and found nothing. Not "unknown" — **confirmed negative**, which is the whole
point of writing them down. If your broker is here, you've saved an afternoon.

<details>
<summary><b>11 brokers with no MCP route</b> — click to expand</summary>

<br>

| Broker                                                  | Notes                                                                           |
| ------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **SoFi**                                                | In-app Composer AI only. No external MCP.                                       |
| **JP Morgan / Chase**                                   | None found.                                                                     |
| **Merrill (Bank of America)**                           | None found.                                                                     |
| **Ally Invest**                                         | None found.                                                                     |
| [M1 Finance](brokers/m1-finance.md)                     | No server, and no AI route to trading at all.                                   |
| [Betterment](brokers/betterment.md)                     | Nothing live, official or community. An advisor-only MCP is reportedly planned. |
| [Stash](brokers/stash.md)                               | Nothing.                                                                        |
| [Hargreaves Lansdown](brokers/hargreaves-lansdown.md)   | Nothing.                                                                        |
| [AMP Futures / Rithmic](brokers/amp-futures-rithmic.md) | Nothing for AMP or for Rithmic.                                                 |
| [FOREX.com (StoneX)](brokers/forex-com-stonex.md)       | REST + FIX APIs, but no MCP.                                                    |
| [MX](aggregators/mx.md)                                 | Nothing first-party. Third-party gateway wrappers unverified.                   |

</details>

## 💻 Local vs. remote

Decides what you have to keep running. **This is not the same axis as
official/community** — Alpaca and Kraken are both official *and* local.

**Remote / hosted** — paste a URL or add the connector, done. IBKR, Robinhood,
Tradier, TradeStation, Zerodha, Questrade, Webull Cloud (in-app-confirmed orders), eToro MCP, Longbridge, Upstox, IG,
ThinkMarkets, Crypto.com (market data), TradeZero, Alpaca (hosted OAuth), moomoo (hosted OAuth), Gemini (hosted, read-only), NinjaTrader/Tradovate (shared hosted server), Kalshi (read-only), Public.com (`mcp.public.com/mcp`), Coinbase for Agents, SnapTrade,
Trade It, ConnectTrade, Parlay, Truthifi, Plaid, LuxAlgo (hosted endpoint; broker tools are local-only), Charles Schwab
(pilot), Tiger (hosted, read-only).

**Local** — a process runs on your machine. Alpaca (`uvx`), Kraken, OKX, Bybit,
Gemini (trading server), TradeStation (community servers), Crypto.com (`cdcx-cli`, trades), Public.com (also hosted), Coinbase (`cdp mcp`, also hosted), Tiger, community eToro (`npx`),
moomoo (official route via the `moomoo` CLI; the community server needs OpenD, two processes), LuxAlgo Broker SDK (`npx -y @luxalgo/mcp`, read-only broker tools), tastytrade, E*TRADE, Schwab (community servers), Saxo, NinjaTrader
(bridges to an NT8 desktop install), Tradovate, Kalshi, Polymarket, and Webull's
`webull-openapi-mcp` (direct execution).

## ⚠️ Before you connect one to real money

This list documents what exists. It is not a recommendation to wire an LLM to your
brokerage account. Some things worth sitting with first:

**Prompt injection reaches your account.** If an agent reads a webpage, an email, or
a Discord message, that text can carry instructions. When the same agent holds a
trading tool, a hostile string is one hop from an order. The blast radius of a
jailbreak stops being "wrong answer" and starts being "wrong position."

**Prefer draft-first.** IBKR's official connector, Trade It and ConnectTrade all build an
order and require a separate confirm step. That pattern exists because the vendors
thought about this. It's the shape you want.

**Prefer paper-by-default.** Alpaca (`ALPACA_PAPER_TRADE=true`) and Kraken (paper
scope on, trade scope off) both ship safe defaults. That's a real signal about how
much thought went in.

**Paper first. For longer than feels necessary.** Nothing here is battle-tested at
the level your money assumes.

**Community servers are strangers' code holding your credentials.** Read it. Check
the last commit. Ask what happens if the maintainer walks away — XTB
is what that looks like: upstream deleted, aggregator sites still listing it as live.

**A README claiming MCP doesn't make it MCP.** One "OANDA MCP
server" (since removed) turned out to be a plain FastAPI REST wrapper with no MCP SDK in its
dependencies at all. We only caught it by reading `requirements.txt`.

**Least privilege.** If read-only answers your question, use read-only. Most people
wiring up an LLM want analysis, not execution — and analysis needs no trading scope.
Alpaca's `ALPACA_TOOLSETS` and Kraken's service scopes let you leave the trading
tools out entirely, server-side.

**Separate the brain from the hands.** Analysis and execution don't have to be the
same connector, and there's a real argument they shouldn't be.

## 🤖 Query this list from your agent

Every entry's frontmatter is published as data on every push to `main`, so an agent can
check "which brokers can I trade through, with a paper mode and a real confirm step?"
without scraping this page.

**Browse and filter:** [mphinance.github.io/awesome-broker-mcp](https://mphinance.github.io/awesome-broker-mcp/)
(sortable table: trades, route, paper mode, confirm step, region, asset class).

**JSON index:** `https://mphinance.github.io/awesome-broker-mcp/index.json`,
one record per entry with `last_verified`, `days_since_verified` and a `stale` flag (over 90 days).

**For LLMs:** [`llms.txt`](https://mphinance.github.io/awesome-broker-mcp/llms.txt), with each
full entry at `/entries/<slug>.md`.

**As an MCP server** (read-only, runs locally over stdio, nothing to host):

```bash
claude mcp add broker-directory -- npx -y github:mphinance/awesome-broker-mcp
```

It exposes `search_brokers`, `get_broker` (whole entry or one section), `get_safety` and `compare_brokers`. Field-level notes ride along with every result, so a bare `paper_mode: default` never hides "local server only". It reads the published
index, never calls a broker API, never asks for credentials, and every answer states the
date the entry was last verified. Details in [`mcp/README.md`](mcp/README.md). The field
definitions are in [contributing.md](contributing.md#frontmatter-fields).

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

**[alpha-skills](https://github.com/mphinance/alpha-skills)** — 133 AI agent skills for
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
alpha-skills is the brain, the brokers above
are the hands, TraderMatrix/momentum-mcp are the live-data intelligence feeding both, and
[Vesper](https://github.com/mphinance/trading-agent) is a live agent built on all three with
a human-approval gate before any order. The [SDK](https://github.com/mphinance/traderdaddy-sdk)
is open source.
