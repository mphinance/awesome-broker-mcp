---
name: DEGIRO
region: EU (Netherlands)
status: community
trading: true
server_type: local  # stdio; one server is also self-hostable as remote
source_url: https://github.com/jaenster/degiro-mcp
last_verified: 2026-12-07
confidence: medium
---

# DEGIRO

## Overview

**Changed since the 2026-07-16 check: community MCP servers now exist.** DEGIRO and flatexDEGIRO have no
official MCP server and no official public developer API (degiro.com home page re-fetched 2026-12-07, no
MCP mention). Two unofficial servers appeared in October 2026, both built on DEGIRO's private web API
(reverse-engineered, so ToS and account risk apply):

- jaenster/degiro-mcp (Zig, MIT, v0.1.0 released 2026-10-20, 0 stars): read tools plus optional order tools.
- ivanrad07/degiro-mcp (Python, MIT, 1 star, single push 2026-10-02): read-only by design.

## How to connect

No copy-paste install line is given for the order-capable one, deliberately: it takes your DEGIRO
username, password and 2FA seed. Both are configured through environment variables
(`DEGIRO_USERNAME`, `DEGIRO_PASSWORD`, `DEGIRO_TOTP_SECRET`). The read-only one runs as
`claude mcp add degiro -e ... -- uvx degiro-mcp` per its README (not run by me).

## Trading scope

- jaenster/degiro-mcp: 9 read tools (portfolio, open orders, order history, transactions, cash movements,
  product search, product details, price history) plus 4 tools that exist only with `DEGIRO_TRADING=true`:
  `check_order`, `check_conversion`, `confirm_order`, `cancel_order`. Per its README, `check_order`
  validates and returns costs plus a `confirmation_id` and places nothing; `confirm_order` places a checked
  order, and an id is good for one order within 10 minutes. Currency conversion to/from EUR is included.
  Tool list taken from the README, not from running the server.
- ivanrad07/degiro-mcp: 8 read tools (portfolio, account summary, transactions, cash movements, open
  orders, order history, upcoming payments, product search). Its README says it has no write tools and an
  HTTP guard that blocks anything but allow-listed GETs (login call excepted).

## Safety / guardrails

- Order tools are off by default (opt-in env flag) in jaenster's server, with a check-then-confirm flow.
  It can also run as a remote Streamable HTTP server with its own OAuth 2.1 layer and an email allowlist.
- ivanrad07's server cannot trade by construction, per its README.

## Caveats

- Both depend on DEGIRO's private API, which can break at any time or be blocked; using it may breach
  DEGIRO's terms.
- Both are weeks-old, one-person projects (created 2026-10-02 and 2026-10-19). Neither was audited or run
  by me; claims above are from their READMEs.
- You hand a third-party binary your DEGIRO login and 2FA seed.
- Older unofficial API libraries remain the base for DIY wrappers: pladaria/degiro (358 stars, archived),
  Chavithra/degiro-connector (296 stars, pushed 2026-11-04), icastillejogomez/degiro-api (236 stars,
  pushed 2026-05-14), lolokraus/DegiroAPI (229 stars, last push 2022).
- gabrielerandelli/minus-tracker (an Italian capital-gains tool) is unrelated to a DEGIRO server.

## Sources

Checked directly on 2026-12-07:

- <https://github.com/jaenster/degiro-mcp> (README, repo metadata, releases)
- <https://github.com/ivanrad07/degiro-mcp> (README, repo metadata)
- GitHub repository searches for "degiro mcp" and "degiro" (sorted by stars)
- <https://www.degiro.com/> (no MCP mention)
