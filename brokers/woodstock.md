---
name: Woodstock
region: Japan
status: official
trading: true
server_type: remote
trading_via: official
paper_mode: unknown
confirm_step: client-only   # page warns orders can go through without per-order confirm
auth: oauth
asset_classes: [stocks]     # US stocks
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: []
has_safety: true
source_url: https://woodstock.co/ja/mcp
last_verified: 2027-01-01
confidence: medium
---

# Woodstock

## Overview

Woodstock Inc's hosted MCP server for its Japan-based US-stock trading app, announced on its own site as "Woodstock MCP" (the page bills it as Japan's first no-code securities MCP). Woodstock is a Type I financial instruments business agent under AlpacaJapan, per the page footer. The page says it can pull real-time data and analysis and "trade".

## How to connect

Enter `https://mcp.app.woodstock.co/mcp` in your AI tool. The page lists Claude, ChatGPT, Grok, Codex, Muse, Antigravity, Cursor, GitHub Copilot CLI, Kimi and Opencode. You need a Woodstock account.

Endpoint probe, 2026-11-11: unauthenticated JSON-RPC `initialize` returns `401` with `www-authenticate: Bearer ... resource_metadata="https://mcp.app.woodstock.co/.well-known/oauth-protected-resource/mcp"`. Live and OAuth gated.

## Trading scope

The page's example prompts include buying AAPL by yen amount, limit buys and portfolio risk questions, and the FAQ says it covers portfolio management, price tracking and "sending buy and sell orders". Tool names, order types and supported asset classes are not published on the page. The page advertises 1000+ tradable US names, zero fees and 24/5 trading for the app itself.

## Safety / guardrails

- The page warns that, depending on the AI's policy and your prompt, orders can be placed without you confirming each order first. There is no stated built-in confirmation step.
- Results of trades belong to the customer; AI output is not guaranteed. The [MCP agent trading special terms](https://woodstock.co/ja/legal/mcp-terms-of-use) say that pressing "agree" on the authorization screen definitively grants that AI agent authority to read trading information and execute orders on your account, that the company only processes what the agent sends, and that it accepts no liability for unexpected or unintended orders (read in Japanese, 2027-01-01, key clauses only). They also let Woodstock set server-side limits on order size, daily totals, tradable names and hours; no limits are published.
- Free to use currently; you supply and pay for the AI provider.

## Caveats

- Japanese page read; `woodstock.co/mcp` redirects to it.
- No tool list or repo found. Order-confirmation behaviour beyond the warning is unverified.
- Japan-resident account required in practice; eligibility not checked.

## Sources

Read directly on 2027-01-01: <https://woodstock.co/ja/mcp>, <https://woodstock.co/ja/legal/mcp-terms-of-use>. Endpoint probe of `https://mcp.app.woodstock.co/mcp` (401) on 2026-12-12.
