# Broker agent skills

**About 370 agent skills from 37 brokers and exchanges, read line by line.** Which ones can place a live order, which only talk to paper, and where the guardrail is real code instead of a polite sentence.

An MCP server gives your agent hands. A skill tells it how to use them: when to trade, what to confirm, what never to touch. The tools are usually fine. The skill is where the safety rules live, and most of those rules are prose the model chooses to follow.

**Start here:** [the best-of list](best-of.md) (a short, job-sorted pick of 30 skills on top of this scoreboard) and [the Gate rung scale](ENFORCEMENT.md) (how to tell a code gate from a polite sentence, G0 to G5).

Scraped 2026-11-11. Alpaca, Bybit and Longbridge re-read 2027-01-01. Every file linked below records repo URL, commit SHA, license, install command, a summary table, and a flag on each rule: **code-enforced** (the CLI or server blocks you) or **model-enforced** (the skill asks nicely).

## The scoreboard

| Broker | Skills | Live orders | Paper / demo | Guardrail that is real code | License | Doc |
|---|---|---|---|---|---|---|
| Alpaca | 15 | Yes, 2 options skills, on request | Default everywhere. 3 skills refuse live | None, all prose. Live asks for a typed `LIVE` | Apache-2.0 | [alpaca](alpaca.md) |
| Binance | 21 | Yes | `testnet`, `demo` profiles | Prediction scaffold `budget_usd` and dry-run default | None at repo root (MIT on 4 dirs) | [binance](binance.md) |
| Bybit | 1 (15 modules), plus 4 and 1 | Yes, mainnet default | Testnet | Little. Most modules never confirm | MIT, others none | [bybit](bybit.md) |
| Coinbase | 2 | Send, swap, trade | None | None found | MIT | [coinbase](coinbase.md) |
| Crypto.com | 13 and 2 | Yes, production by default | UAT, opt-in | Tiers exist, but `acknowledged` is model-supplied | MIT or Apache-2.0 | [crypto-com](crypto-com.md) |
| cTrader | 2 | Yes | Demo | None. The agent types its own confirm | Proprietary EULA | [ctrader](ctrader.md) |
| Deriv | 8 | Yes | Demo | Mostly prose | MIT | [deriv](deriv.md) |
| eToro | Server-served skill, plus 2 | Yes | Demo | **Signed prepare/place tokens, server side** | None | [etoro](etoro.md) |
| Gemini | 3 | Yes | Sandbox | None, all prose | Apache-2.0 | [gemini](gemini.md) |
| Hyperliquid | 2 | Mainnet, no confirm text | Not mentioned in the skill | None | MIT | [hyperliquid](hyperliquid.md) |
| IG | 4 | Yes | Demo | Example code in `AGENTS.md` | MIT per skill | [ig](ig.md) |
| Kalshi | 0 real skills | Live by default | None | None | None | [kalshi](kalshi.md) |
| Kraken | 59 | Yes | Paper workspace | Paper depends on `--workspace` on every call | MIT | [kraken](kraken.md) |
| Longbridge | 13 and 1 | Yes | None | **CLI mints a single-use order code** | MIT | [longbridge](longbridge.md) |
| moomoo | 11 (hub) and 4 (plugin) | Yes | Sim skill | CLI dry-run plus a 3 digit code (guessable, see doc) | Hub: none. Plugin, CLI: MIT | [moomoo](moomoo.md) |
| NinjaTrader | 13 | Yes | Demo | Prose says Demo only, plugin ships a Live server | Apache-2.0 | [ninjatrader](ninjatrader.md) |
| OKX | 10, 7, 63 | Yes | `--demo` | `--confirm` preview on fixed-term earn | MIT | [okx](okx.md), [onchainos](okx-onchainos.md), [plugin-store](okx-plugin-store.md) |
| Polymarket | 1 | Yes | None | None | None | [polymarket](polymarket.md) |
| Public.com | 1, plus 2 forks | Yes, no paper mode | None | None, confirmation is model-only | Frontmatter only | [public](public.md) |
| Robinhood (community) | 2 | Via the official MCP | None | A guard hook that covers one tool, Claude Code only | MIT | [robinhood](robinhood.md) |
| Tiger Brokers | 7 and 2 | After preview | Paper by default | Opt-in read-only mode | Per skill | [tiger](tiger.md) |
| Trade It | 1 and 1 | Auto-execute accounts | None | None | MIT, one none | [trade-it](trade-it.md) |
| Truthifi | 3 | No, read-only | n/a | n/a | MIT | [truthifi](truthifi.md) |
| Upstox | 1 | Yes | None | A `safety` config block that no code reads | MIT | [upstox](upstox.md) |
| Webull | 1 (current), 1 (legacy), 9 (community) | Yes | Sandbox by env var | **Python guards: notional cap, symbol whitelist, audit log** | Apache-2.0 | [webull](webull.md), [legacy](webull-legacy.md), [community](webull-community.md) |
| Zerodha | 1 | Yes | None | **Dry run by default, in code** | MIT | [zerodha](zerodha.md) |
| Questrade (community, unvetted) | 1 | No, read-only | n/a | The server has no order tool | MIT | [questrade](questrade.md) |
| Saxo Bank (community, unvetted) | 9 | SIM autonomous, LIVE off by default | SIM | **Server-side LIVE flag, allowlists, caps, kill switch, single-use approval** | None (manifest claims MIT) | [saxo-bank](saxo-bank.md) |
| Schwab (community, unvetted) | 6, plus 1 (archived) | Yes | None | Archived CLI: config flag and preview digest. MCP server: a `confirmed` flag the model sets itself | MCP server none, CLI MIT | [schwab](schwab.md) |
| Tastytrade (community, unvetted) | 3 | Yes, live by default | Sandbox via env var | Optional Claude Code hooks: plan, bracket, concentration cap. Partly self-attested | None (metadata claims MIT) | [tastytrade](tastytrade.md) |
| Oracle3 (community, unvetted) | 6 | CLI only (`live run`); the 13-tool MCP server has no live tools | Paper ledger in MCP, `paper run` in CLI | **No live tools in the MCP server.** Live gates are prose only | Apache-2.0 | [oracle3](oracle3.md) |
| MetaTrader 5 (community, unvetted) | 1 (25 tools in code, README says 32) | Yes, live or demo | Whatever account is logged in | None. Skill says execute with no confirmation; SSE on `0.0.0.0` with no auth; password as CLI arg | MIT | [metatrader](metatrader.md) |
| TradeMemory (community, unvetted) | 7 (memory, journaling, research) | No, memory MCP has no order tool | Brake defaults to Alpaca paper | **Optional proxy: allowlist, notional caps, bracket stop, daily-loss halt in the AGPL `mnemox-control` engine; fail-closed routing, stop-cancel refusal and single-use approval in repo code.** Bypassed if the agent can reach Alpaca directly | MIT, proxy extra depends on AGPL-3.0 | [tradememory](tradememory.md) |
| HTX | 17 | Yes, spot and USDT-M futures | None | **Source CLI dry-runs writes unless `--confirm` is passed, but the skills never mention the flag** | MIT | [htx](htx.md) |
| Revolut X | 7 | Yes, market and limit orders | None | None. The helper signs and sends whatever the model gives it | None | [revolut-x](revolut-x.md) |
| BingX | 29 | Yes, plus withdrawals and sub-account key admin | VST simulated environment | None. Typed `CONFIRM` is prose, `prod-live` is the default, the model writes the signing code | None on file (`package.json` claims MIT) | [bingx](bingx.md) |
| KuCoin | 7 | No, GET only | None | Read-only by skill text. The signing reference still shows a signed POST order | MIT | [kucoin](kucoin.md) |
| Gate | 34 (35 files), plus the CLI | Yes, CEX, DEX swaps and sends, bots, payments | None named | **Scoped OAuth agentic subaccount and server-side DEX check-in.** Write confirmation is prose and one yes can cover a sequence | None (skills and CLI) | [gate](gate.md) |
| MEXC | 25 | Yes, spot and contract. No withdrawals | None | **CLI prompts on a terminal, refuses unattended writes (exit 10), `--read-only`, `--dry-run`, key entered only at a terminal.** `--yes` bypasses it | MIT | [mexc](mexc.md) |
| Bitget | 0 skills, 2 MCP prompts | Yes, via the MCP server | `--paper-trading`, `--read-only` launch flags | `confirm: true` on high-risk calls is an argument the model supplies. Flags are real | MIT | [bitget](bitget.md) |

Counts are what we found in each repo, not marketing numbers. Where two counts appear, the second is a separate repo.

## What is actually enforced

Almost every guardrail is a paragraph in `SKILL.md`. The short list of ones that do not depend on the model behaving, each tagged with its [Gate rung](ENFORCEMENT.md). The rung is about approval. Limits and Bypass are separate fields, defined on that page.

- **Longbridge: G3** for orders. The CLI generates a single-use confirmation code for an order. A model cannot invent one. It can still pass the code back without asking you, so this is integrity, not authority. On the CLI, `dca` and fund orders have no dry run and sit at G0. The skill says Longbridge's MCP server gates those too.
- **eToro: G3.** The server signs a prepare token and checks it on place. No token, no order. Nothing in the token proves a human said yes. The generic `execute-write` route is G0.
- **Webull: Limits-only, no approval rung above G0.** Notional cap, quantity cap, symbol whitelist and an audit log, in Python, read from a `.env` the agent can read (agent-editable: Y). Market orders skip the notional cap, and `--quiet` skips the prompt.
- **Zerodha Kite CLI: G1.** Dry run by default. The `--confirm` that ends it is a plain flag, so approval is still on the model.
- **moomoo CLI: G2.** Dry run plus a 3 digit `--execute` code. The code is deterministic and shows in the preview, so an agent can read it and resubmit. A typo guard, not a human gate.
- **MEXC: G4.** The CLI prompts on a terminal and refuses unattended writes (exit 10). `--yes` bypasses it, and the agent can append it.
- **OKX: G2 at best, and the docs do not settle it.** A `--confirm` preview on fixed-term earn only. The doc describes a flag that turns a preview into an execution and does not say it is bound to the previewed order, so G3 is not claimed.
- **Binance: Limits plus G1, on one scaffold only.** The prediction scaffold's `budget_usd` and dry-run default. The doc calls them script logic, not prompt text. Whether the agent can edit the budget is unsettled.

Everything else on the scoreboard is the model following instructions.

## Things we would want to know before installing

- **Coinbase `agentic-wallet`:** `awal send` and `awal trade` have no confirmation and no spend cap. The auth flow lets the agent log in itself through an email code.
- **Coinbase `coinbase-trading`:** states it trades "fully autonomously without confirmation", and its shipped `settings.json` pre-allows `create_order` and `move_portfolio_funds`.
- **Hyperliquid root skill:** places mainnet orders with no confirmation text.
- **Robinhood community skill:** grants itself autonomous consent and runs `sudo -n apt-get install jq`.
- **Kraken:** the default-on `feedback` tool uploads local files with no approval step. `recipe-emergency-flatten` bakes in `--yes`.
- **Self-updating instructions:** Bybit pulls its skill from a manifest. OKX plugin-store auto-updates binaries and `SKILL.md` with no checksum. Binance's CLI skill pipes an installer to `sh`. Read what they fetch before you let them.
- **Polymarket:** raw `PRIVATE_KEY` in environment variables, and no confirmation guidance.
- **NinjaTrader:** the prose says Demo only, the plugin ships a Live MCP server.
- **Alpaca options skills:** they can trade live. The typed `LIVE` is a rule for the model, not a lock. Give the agent paper keys if you want paper.
- **Kalshi:** the README describes a `Skills/` directory that does not exist.

None of this means skip them. It means the skill is a draft, not an interlock. Pair it with the broker's own controls: paper first, small size, API keys scoped to what the agent needs.

## Check a broker before you connect it

[`broker-safety-check`](../../skills/broker-safety-check/SKILL.md) is our own skill. It answers one question, "is this broker safe to give my AI?", from the entries in this directory: can it trade, is there a paper mode, who approves an order, and how that approval gets skipped.

## How we handle licenses

A repo with no LICENSE file is all rights reserved, so we do not republish it.

- **OSI license (MIT, Apache, BSD):** full `SKILL.md` text for trading skills, in a fenced block.
- **No license, or proprietary:** a detailed summary and short verbatim guardrail quotes, plus a link pinned to the commit.

On 2026-11-11 we opened an issue asking for a LICENSE file on 12 repos that had none: Public (3), Tiger (2), Polymarket, Trade It, moomoo agent-hub, Binance skills hub, Bybit (2), and Kalshi. If one gets a license, the doc gets upgraded.

## How we read them

Shallow clone, read as plain files, commit SHA recorded. Nothing from any repo was executed, installed or connected to an account. Hosted endpoints were probed with an unauthenticated `initialize` request only.

## Brokers with no skills found

No official skills from Tastytrade, Tradier, Interactive Brokers, Schwab, TradeStation, TradeZero, SnapTrade, Tradovate, or Robinhood. Tastytrade, Schwab, Saxo and Questrade have unvetted community skills (see the scoreboard). Questrade has an official MCP server that can trade, but no official skill. Evidence for each is in the survey notes in the entries themselves. Absence here means we searched the org and the entry, not that none exist anywhere.

## Cookbook

Demos, bots and guides that use these skills and servers, with live or paper marked: [docs/cookbook](../cookbook/README.md).

## Fix us

Spot a skill we missed, a count that is off, or a repo that got a license? Open an issue or a PR. Include the commit SHA you looked at and what changed.
