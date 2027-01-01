---
name: Kraken
region: US / Global
status: official
trading: true
server_type: local
trading_via: official     # kraken-mcp binary from kraken-cli
paper_mode: default       # default scopes include paper; trade/futures scopes are opt-in
confirm_step: tool-flow   # MCP elicitation for dangerous tools, or acknowledged flag; off with --allow-dangerous
auth: api-key             # Kraken API key, kraken auth login mints a restricted key
asset_classes: [crypto, futures, stocks, etfs, forex]  # spot, perps, xStocks, forex
bracket_orders: partial  # spot orders can attach one conditional close, not a take-profit and stop pair
oco_close: unknown
cancel_replace: yes  # kraken_order_amend, kraken_order_edit
close_position: unknown
trailing_stop: yes  # trailing-stop order types, spot and futures
extended_hours: unknown
order_tools: [kraken_order_buy, kraken_order_sell, kraken_order_amend, kraken_order_edit, kraken_order_cancel, kraken_order_cancel_all, kraken_order_batch]  # spot; futures has its own set
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://docs.kraken.com/home/mcp
last_verified: 2027-01-01
confidence: high
---

# Kraken

## Overview

Kraken ships an official MCP server built into the kraken-cli binary (krakenfx GitHub
org), exposing the CLI's request/response commands as MCP tools. Since v0.5.0 (2026-10-28) the MCP
server is its own binary, `kraken-mcp`, installed next to `kraken` (the old `kraken mcp`
subcommand is gone). As of v0.6.0 (2026-12-10) the repo README and docs.kraken.com both count 155 MCP tools out of
191 commands. Streams, interactive commands and
`auth switch`/`auth reset` stay CLI-only. The project still calls itself alpha. It uses a service-scope model: the marketplace listings default to `market,paper,feedback`
(a bare `kraken-mcp` adds `account` and `workspace`), while trade, futures, earn, funding, and subaccount scopes must be explicitly opted
into. Only market and paper need no credentials. Dangerous tools (order placement, withdrawals, transfers,
workspace promotion) go to the operator through MCP elicitation, which fails closed after 300 seconds; `acknowledged: true`
set by the model only applies to clients that cannot show one. `--allow-dangerous` turns
the gate off.
Dangerous tools also carry the `destructive_hint` annotation. Since v0.4.1
(2026-08-07) the MCP audit stream on stderr records paper or live mode and allowlisted
financial arguments (amounts, assets, pairs, prices) for each call.
v0.6.0 tightened local file access: `kraken-mcp` reads a file a tool call names only when
started with `--allow-local-files`, and `kraken_feedback` no longer accepts `input_file`.
It also added a read-only `kraken_whats_new` default tool and `kraken_fees_paid`.

## How to connect

```bash
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/krakenfx/kraken-cli/releases/latest/download/kraken-cli-installer.sh | sh
# then:
claude mcp add --scope user kraken -- kraken-mcp -s market,paper,feedback
```

Or in Claude Code: `/plugin marketplace add krakenfx/kraken-cli`, then
`/plugin install kraken-cli@kraken` (the plugin asks for no API key). `kraken auth login`
(v0.5.0) signs in through the browser and saves a restricted Spot API key with no
withdrawal rights that expires after 90 days; it needs a terminal, so an agent cannot run
it, and `--read-only` makes a key that cannot trade. Gemini CLI:
`gemini extensions install https://github.com/krakenfx/kraken-cli`.

## Trading scope

Crypto spot, perpetual futures, inverse/fixed-date futures, tokenized US stocks and ETFs
via xStocks, forex, and Earn/staking. The v0.6.0 README puts live counts at 170+ xStocks,
12 forex pairs and 200+ perpetuals (up to 100x on BTC, ETH and SOL).

Spot order tools are `kraken_order_buy`, `kraken_order_sell`, `kraken_order_amend`, `kraken_order_edit`,
`kraken_order_cancel`, `kraken_order_cancel_all` and `kraken_order_batch` (which needs `--allow-local-files`). A spot order
can carry one conditional close order, and trailing stops are order types on spot and futures. Since v0.5.0,
`workspace create --mode live` and `workspace promote` work: a live workspace is a
budget-fenced allocation of the real account. Live and paper trading both supported. Per the CLI README, xStocks are not available
in the USA and availability of all products varies by jurisdiction, so the "US" in the
region field applies to the spot crypto side at best; check eligibility before relying
on xStocks or futures. Counts are from the v0.6.0 README; Kraken's own site was not queried for them.

## Caveats

- The `feedback` tool uploads the text it is given to Kraken with no approval step. Since
  v0.6.0 it can no longer upload a local file over MCP. The docs still advise dropping
  `feedback` from `-s` for any agent that reads untrusted input.
- Live order placement is off by default: you must add the 'trade' and/or 'futures'
  service scopes explicitly. Default service sets differ by source (docs/skills/kraken.md):
  every marketplace listing ships `-s market,paper,feedback`; a bare `kraken-mcp` with no `-s`
  serves `market,account,paper,workspace,feedback`. Neither includes live trading. `feedback` is in both
  defaults and uploads text with no approval step (see the first caveat).
- `--allow-dangerous` removes the per-call approval gate. With `-s all` it makes
  every live order, withdrawal and transfer tool callable with no confirmation. Do not
  combine them unless Kraken API key permissions are the only control you want.
- On a client that cannot show an MCP elicitation, the `acknowledged` flag is set by the
  calling agent, not a human: a speed bump, not approval. Real limits belong on the API key (Kraken's key settings).
- The 'funding' scope permits withdrawals and transfers; scope it out unless
  deliberately needed.
- Do not confuse with KrakenD (unrelated API gateway product with its own MCP feature)
  or GitKraken — both pollute search results for 'Kraken MCP'.
- The bundled local paper-trading engine is a genuine differentiator: agents can be
  tested against live market data with no financial risk.

## Sources

Checked directly on 2027-01-01:

- <https://docs.kraken.com/home/mcp> (documents `kraken-mcp`, 155 tools, 59 agent skills,
  elicitation approval and the default service set)
- <https://github.com/krakenfx/kraken-cli> (README, command catalog and skills; latest
  release still v0.6.0, 2026-12-10)
