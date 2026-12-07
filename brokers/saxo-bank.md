---
name: Saxo Bank
region: EU (Denmark) / global
status: community
trading: true
server_type: local
source_url: https://www.developer.saxo/
last_verified: 2026-12-07
confidence: medium
---

# Saxo Bank

## Overview

No official Saxo MCP server: the developer.saxo home page (re-fetched 2026-12-07; its content hash
changed upstream but the text still shows only OpenAPI, FIX, Client Management and Trade Event
Notification products, no MCP string) documents the OpenAPI (REST + streaming, OAuth 2.0/SAML2, order
placement), and Saxo was absent from the openbankingtracker agentic-banking directory on 2026-07-16 (not
re-checked). However, Saxo has the healthiest
community MCP ecosystem in this cluster because it is the only broker here with a real
first-party public API to wrap. A GitHub search on 2026-12-07 still surfaces only small community servers; those read
in source are listed below: jgalea/saxo-mcp (TypeScript, 9 read-only tools, OAuth2 PKCE, macOS Keychain,
app registered without trading permission) and chongkwongsheng/saxo-mcp (Python, 10
read tools plus gated place/cancel/modify order writes, SIM by default).

## How to connect

```bash
git clone https://github.com/chongkwongsheng/saxo-mcp && pip install -e . && saxo-mcp login  (Python 3.10+; read-only alternative: git clone https://github.com/jgalea/saxo-mcp && npm install && npm run build && node dist/cli.js auth)
```

## Trading scope

Equities, FX, CFDs, futures, options — whatever the Saxo OpenAPI account is entitled
to. Order placement exists only in chongkwongsheng/saxo-mcp, behind explicit gates;
jgalea/saxo-mcp is read-only by design.

## Caveats

- Community repos are tiny hobby projects, not maintained infrastructure. Stars and last push as of
  2026-12-07 via GitHub API: chongkwongsheng/saxo-mcp 1 star, pushed 2026-06-11 (about six months idle);
  jgalea/saxo-mcp 1 star, pushed 2026-07-07; borgels/mcp-server-saxo 0 stars, pushed 2026-11-24;
  0xmichalis/saxo-mcp 0 stars, pushed 2026-12-05; nohikomiso/mcp-server-saxo-openapi 0 stars, pushed
  2026-12-05 (an OpenAPI reference helper for writing API code, per a search summary; not read).
- New since the July pass: borgels/mcp-server-saxo (TypeScript, independent and unofficial per its own
  README, SIM and LIVE) registers order tools (`saxo_place_order`, `saxo_cancel_order`, modify, precheck,
  multileg precheck, price alerts). LIVE orders need `SAXO_ENABLE_LIVE_TRADING=true`, a `policy.json`
  allow, and optional auto-precheck. So it is a second order-capable route. Read from its README tool
  table, not run. 0xmichalis/saxo-mcp (Rust, stdio) is read-only by construction (GET requests only).
- Not affiliated with Saxo Bank; chongkwongsheng/saxo-mcp states this explicitly in
  its README.
- Writes in chongkwongsheng/saxo-mcp are triple-gated: SAXO_WRITES_ENABLED=1 for SIM,
  the literal string 'live-i-mean-it' for LIVE, plus confirm=True per call. Defaults
  to SIM.
- Saxo OpenAPI access requires developer registration; live-account API onboarding has
  additional requirements beyond the free developer signup.
- jgalea/saxo-mcp deliberately has NO order placement — do not treat the two repos as
  interchangeable.

## Sources

Checked directly on 2026-12-07:

- <https://www.developer.saxo/>
- <https://github.com/chongkwongsheng/saxo-mcp>
- <https://github.com/jgalea/saxo-mcp>
- <https://api.github.com/search/repositories?q=saxo+mcp&sort=stars&order=desc>
- <https://github.com/borgels/mcp-server-saxo>
- <https://github.com/0xmichalis/saxo-mcp>
- a GitHub repository search for "saxo mcp"
- (2026-07-16, not re-opened) <https://www.openbankingtracker.com/agentic-banking-and-mcp>
