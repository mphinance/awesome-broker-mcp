---
name: Teller
region: US
status: community
trading: false
server_type: local
source_url: https://github.com/elcukro/bank-mcp
last_verified: 2026-12-07
confidence: medium
---

# Teller

## Overview

Teller has no first-party MCP server. It is supported as one provider inside a
community multi-provider server, elcukro/bank-mcp (56 stars as of 2026-12-07, latest release v0.1.3 Feb 2026, last push 2026-05-23, not archived),
which bridges Plaid, Teller, Enable Banking, and Tink to MCP clients. Teller access is
read-only by design: the server's BankProvider interface exposes only listAccounts,
listTransactions, and getBalance, with no write, transfer, or payment-initiation
methods. Requires a Teller developer account and Application ID; Teller authenticates
via mTLS client certificate.

## How to connect

```bash
npx @bank-mcp/server init  (then configure Teller provider with your Teller Application ID + mTLS client certificate)
```

## Trading scope

None.

## Caveats

- NOT official and not Teller-specific — Teller is one of several providers in a
  general banking bridge maintained by an independent developer (elcukro),
  unaffiliated with Teller or Plaid.
- Read-only is a design property of this community server, not a Teller API guarantee.
  The safety claim comes from the repo's own README.
- The repo's 'no cloud relay / nothing stored remotely' privacy claims are
  self-reported by the maintainer and were not independently audited.
- Re-checked 2026-12-07: teller.io and teller.io/docs (opened directly) have no mention of MCP,
  Claude or agents, and teller.io/llms.txt is a 404. That is first-party silence rather than a
  denial, so the official-server negative still stands on absence. The repo's tools are
  `list_accounts`, `list_transactions`, `search_transactions`, `get_balance` and
  `spending_summary`, all reads (matches the read-only claim; the type-level enforcement claim
  is the maintainer's, code not audited). `teller-protocol/teller-mcp` is an unrelated
  DeFi lending project that shares the name.
- zrabin/personal-finance-mcp (Chase via Teller + Venmo imports) now confirmed to exist per
  the GitHub API (4 stars, last push 2026-03-22); its code was still not reviewed.
- Teller free tier is reported at up to 100 live connections; this came from a search
  summary, not a fetched Teller page — treat as unverified.

## Sources

Re-checked directly on 2026-12-07:

- <https://github.com/elcukro/bank-mcp> (README, `gh api`, releases)
- <https://teller.io>, <https://teller.io/docs>, <https://teller.io/llms.txt> (404)
- GitHub: `gh api repos/zrabin/personal-finance-mcp`

Checked directly on 2026-07-16:

- <https://github.com/elcukro/bank-mcp>
