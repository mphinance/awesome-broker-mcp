---
name: Kraken
region: US / Global
status: official
trading: true
server_type: local
source_url: https://docs.kraken.com/home/mcp
last_verified: 2026-12-07
confidence: high
---

# Kraken

## Overview

Kraken ships an official MCP server, `kraken-mcp`, from the kraken-cli project (krakenfx
GitHub org). It is a local stdio server installed next to the `kraken` binary. As of v0.5.0
(2026-10-27) it is its own binary: earlier versions ran it as `kraken mcp`, which no longer
applies. It serves 152 of the CLI's 188 catalogued commands as MCP tools (docs.kraken.com
and the repo README agree on 152 now; 31 streaming commands, 3 interactive ones and 2
withheld ones, such as `auth switch` and `auth reset`, stay CLI-only). The project still
calls itself alpha. Latest release is v0.5.1 (2026-10-29, docs only).

Tools are grouped into service scopes: market (11 tools), account (18), paper (17),
workspace (20), futures-paper (17) and feedback (1) need no live trading rights; trade (9),
futures (39), earn (6), funding (10) and subaccount (2) are marked dangerous and must be
opted into with `-s`. The default set (no `-s`) is market, account, paper, workspace and
feedback. Only market, paper, workspace, futures-paper and feedback need no credentials.

## How to connect

```bash
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/krakenfx/kraken-cli/releases/latest/download/kraken-cli-installer.sh | sh
# then, no credentials, no live trading:
claude mcp add --scope user kraken -- kraken-mcp -s market,paper,feedback
```

Claude Code also has a plugin (`/plugin marketplace add krakenfx/kraken-cli`, then
`/plugin install kraken-cli@kraken`) that adds the server plus the CLI's agent skills and
asks for no API key. To add live trading use e.g. `-s market,paper,trade` with a
least-privilege key. Credentials come from `KRAKEN_API_KEY` / `KRAKEN_API_SECRET` in the
client's environment, or the stored key from `kraken auth login` (browser sign-in, saves a
restricted Spot key that cannot withdraw and expires after 90 days) or `kraken setup`.
`kraken-mcp` takes no `--api-key` flags. Upgrading from 0.4.x: re-run the installer and
replace `kraken mcp` with `kraken-mcp` in client configs.

## Trading scope

Per the repo README (v0.5.1) and the same-day CHANGELOG: crypto spot (1,400+ pairs, margin
up to 10x on major pairs), tokenized US stocks and ETFs via xStocks (170+ assets, up to 3x
on select ones), forex (12 fiat pairs), perpetual futures (200+ contracts, up to 100x on
BTC/ETH/SOL), inverse and fixed-date futures (22 contracts), and Earn/staking. Live and paper
trading both supported. The README says xStocks are not available in the USA and availability
of all products varies by jurisdiction, so the "US" in the region field applies to the spot
crypto side at best; check eligibility before relying on xStocks or futures. Counts moved a
lot between 0.4.1 (79 xStocks, 317 perps) and 0.5.1 (170+ xStocks, 200+ perps); treat them
as a snapshot. Kraken's own site was not queried for them.

## Safety / guardrails

- Live order placement is off by default: the `trade` and/or `futures` scopes must be added
  explicitly. The default set places no live orders and moves no funds, but a few of its
  tools are still dangerous (workspace promote and reset, paper reset, export retrieve and
  delete) and creating a live workspace needs approval too.
- Dangerous tools now go to the operator through MCP elicitation (new in 0.5.0), so a client
  that can show an elicitation prompt gets a real human approval per call. Only a client
  that cannot show one falls back to the model setting `acknowledged: true` itself, which is
  a speed bump, not human approval. Check how your client handles elicitation before relying
  on it. Dangerous tools carry the `destructive_hint` annotation.
- `--allow-dangerous` turns the gate off. With `-s all` that makes every live order,
  withdrawal and transfer tool callable with no confirmation. Do not combine them unless
  Kraken API key permissions are the only control you want.
- The MCP audit stream on stderr (since v0.4.1) records paper or live mode and allowlisted
  financial arguments for each call. Results over 256 KiB are refused and results over 16 KiB
  come back as `structuredContent` only (0.5.0).
- Real limits belong on the API key (permissions, position limits, pair allowlists in
  Kraken's key settings).

## Caveats

- The `funding` scope permits withdrawals and transfers; scope it out unless deliberately
  needed.
- The `feedback` tool uploads text to Kraken and, per the v0.5.1 changelog, can upload a
  local file it names with no approval step. It is in the default set. Drop it with an
  explicit `-s` list for any agent that reads untrusted input.
- Do not confuse with KrakenD (unrelated API gateway product with its own MCP feature)
  or GitKraken, both of which pollute search results for "Kraken MCP".
- The bundled local paper-trading engine is a genuine differentiator: agents can be
  tested against live market data with no financial risk.
- Tool count from the catalog is 152 `reach: tool` entries; the number of tools actually
  registered depends on the `-s` scopes you start the server with. Not run here: this was a
  docs and source read, no server was started and no credentials were used.

## Sources

Checked directly on 2026-12-07:

- <https://docs.kraken.com/home/mcp> (rewritten since the last check: 152 tools, `kraken-mcp`
  binary, services table, elicitation gate)
- <https://github.com/krakenfx/kraken-cli> (README, CHANGELOG 0.5.0 and 0.5.1,
  `agents/tool-catalog.json` schema 2.0.0 at cli_version 0.5.1; 876 stars, not archived,
  last push 2026-10-29, latest release v0.5.1)
