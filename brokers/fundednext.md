---
name: FundedNext
region: Global online prop firm (UAE-registered operator per its footer)
status: official
trading: false
server_type: remote
trading_via: none
paper_mode: unknown       # accounts themselves are simulated prop accounts
confirm_step: n/a
auth: oauth               # bearer OAuth flow, optional dashboard token
asset_classes: []         # account data only, covered products not stated
bracket_orders: no  # the page says it cannot place trades
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: true
source_url: https://help.fundednext.com/en/articles/15931724-can-i-connect-my-fundednext-account-to-my-ai-assistant
last_verified: 2027-01-02
confidence: medium
---

# FundedNext

## Overview

FundedNext's own hosted MCP server for its prop-firm customers, documented in its help centre and at `fundednext.com/mcp`. The help centre calls it a beta and says it is free. It reads your FundedNext account data (performance, rules, payouts, KYC, rewards). It cannot place trades. The footer states the programs are simulated trading with virtual funds, so even the underlying accounts are not live brokerage accounts.

## How to connect

In Claude (web or desktop) or ChatGPT: Settings, Connectors, add a custom connector with the URL `https://mcp.fundednext.com`, then approve access on the FundedNext screen. Other clients use the same URL over Streamable HTTP. The steps also tell you to generate a one-time token in the FundedNext dashboard.

Endpoint probe, 2026-11-11, same result 2027-01-02: unauthenticated JSON-RPC `initialize` to `https://mcp.fundednext.com` returns `401` with `www-authenticate: Bearer ... resource_metadata=".../.well-known/oauth-protected-resource"`. Live and gated.

Auth: OAuth style bearer flow plus an optional dashboard token. The `fundednext.com/mcp` page said on 2026-12-12 that the Claude web app is not supported; the help centre now says web works too.

## Trading scope

None. The page: "The FundedNext connector can read your account information, but it can't place trades or move funds." Listed topic areas: account and KYC, trading and analytics, rewards and wallet, billing and plans, public plans and pricing, certificates, competitions, coupons and offers, free trial, profile. Tool names are not published.

## Safety / guardrails

- The help centre: "Strictly read-only; the AI cannot execute trades, modify your accounts, or change any of your settings."
- Revoke access by removing the connector or ending the OAuth session in your FundedNext settings.
- Read-only by the product page's own statement too. No order tool is described.
- The accounts are simulated per the legal footer (virtual funds, no real instruments, no client deposits).

## Caveats

- No tool list, no repo, no docs beyond the marketing page. Read-only claim is not verified against a live tool list because the endpoint requires auth.
- Needs a FundedNext account. Covers both CFD (MT4, MT5, cTrader, Match-Trader) and Futures (Tradovate) accounts, per the help centre.
- Prompt examples include "what's my biggest recurring mistake in the last 50 trades", so trade history is readable.

## Sources

Read directly on 2026-11-11: <https://fundednext.com/mcp>; endpoint probe of `https://mcp.fundednext.com`.
Re-read and re-probed (401) 2026-12-12.

Read 2027-01-02: the [CFD](https://help.fundednext.com/en/articles/15931724-can-i-connect-my-fundednext-account-to-my-ai-assistant)
and [Futures](https://helpfutures.fundednext.com/en/articles/17230016-can-i-connect-my-fundednext-account-to-my-ai-assistant)
help articles; endpoint re-probed (401). `fundednext.com/mcp` blocks automated reads and was not re-opened.
