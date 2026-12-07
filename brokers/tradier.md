---
name: Tradier
region: US
status: official
trading: true
server_type: remote
source_url: https://docs.tradier.com/brokerage-api/using-ai/tradier-mcp
last_verified: 2026-12-07
---

# Tradier

## Overview

Tradier's first-party, hosted MCP server, fully production, not a beta/preview.
Separate live and paper-trading tokens so you can test against a sandbox before going
live. Streamable HTTP transport.

## How to connect

Hosted endpoint: `https://mcp.tradier.com/mcp`

**Claude web/desktop**: Settings → Connectors → Add custom connector.

**Claude Code**:
```
claude mcp add --transport http tradier https://mcp.tradier.com/mcp \
  --header "API_KEY: your_api_key_here" \
  --header "PAPER_TRADING: false"
```

Generate the API token at `https://web.tradier.com/user/api` (requires a Tradier
Brokerage account). Set `PAPER_TRADING: true` with a paper token to simulate first (the
docs say to pass it as the string `"true"`/`"false"`). Tradier's docs now say setup
steps, supported clients and connection details live on the **AI Agents page in your
Tradier dashboard** (login required), so the `claude mcp add` headers above are from the
earlier check and were not re-confirmed against a public page. Supported clients named on
Tradier's site: Claude (web, desktop, Code), ChatGPT, Cursor, Gemini CLI.

## Trading scope

22 tools per the docs: `search_tradier_docs` plus 21 brokerage tools. Six order-placing
tools: `place_equity_order` (market/limit/stop/stop_limit), `place_option_order`
(single-leg), `place_multileg_option_order` (2 to 4 legs), `place_oco_order`,
`place_oto_order`, `place_otoco_order`; plus `cancel_order`. There is no modify/replace
tool in the list (the marketing page says orders can be "modified", the docs list does
not show a tool for it). Read tools: profile, balances, historical balances, account
history, gain/loss, positions, orders, watchlists (get and add only), quotes, company
profile, historical bars, market calendar, options chain. All parameters are typed as
strings, and the schema marks many optional parameters as required (documented quirk).

## Safety / guardrails

None documented at the platform level — no per-trade approval step is mentioned in
Tradier's own docs; orders execute directly through the tool call. Paper trading
(`PAPER_TRADING: true`) is the recommended way to test before flipping to live.
Any "per-trade approval" behavior is a property of your client/agent setup, not
something Tradier enforces server-side.

## Caveats

- **Docs moved.** The previously cited `docs.tradier.com/docs/tradier-mcp` and
  `docs.tradier.com/llms.txt` now 404. The MCP page is
  `docs.tradier.com/brokerage-api/using-ai/tradier-mcp` and the llms.txt is
  `docs.tradier.com/brokerage-api/llms.txt` (200, read 2026-12-07). The earlier
  "Tradier is building..." intro wording is gone; the page now says "its new custom MCP
  server".
- The endpoint answers an unauthenticated POST `initialize` with 200 and
  `serverInfo` name `tradier`, version `0.0.1`, protocol 2025-06-18 (probed 2026-12-07).
  No tool was called. Not tested with an account.
- Launch date: Tradier's press release is dated Dec 22, 2025; the earlier version of this
  entry was first verified in July 2026. A third-party listing claiming a July 2026 launch
  was not used.
- Tradier publishes an MCP data disclosure page (`tradier.com/legal/mcp-data-disclosure`);
  we could not extract its text, so its terms are unread.
- Some LLM platforms require a paid tier to use custom MCP connectors at all — noted
  directly in Tradier's docs (earlier check; not seen in the portion of the new page re-read), not specific to Tradier.
