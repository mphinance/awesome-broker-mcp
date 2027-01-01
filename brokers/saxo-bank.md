---
name: Saxo Bank
region: EU (Denmark) / global
status: community
trading: true
server_type: local
trading_via: community     # chongkwongsheng/saxo-mcp
paper_mode: default        # SIM by default, live needs 'live-i-mean-it'
confirm_step: tool-flow    # confirm=True per call plus env gates
auth: oauth                # Saxo OpenAPI OAuth 2.0
asset_classes: [stocks, forex, cfds, futures, options]
bracket_orders: partial  # Borgels/mcp-server-saxo takes related orders on placement; chongkwongsheng/saxo-mcp does not
oco_close: unknown
cancel_replace: yes  # the community server chongkwongsheng/saxo-mcp lists gated place/cancel/modify order writes
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: [place_order, modify_order, cancel_order]  # chongkwongsheng/saxo-mcp
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://www.developer.saxo/
last_verified: 2027-01-01
confidence: medium
---

# Saxo Bank

## Overview

No official Saxo MCP server: developer.saxo documents the OpenAPI (REST + streaming,
OAuth 2.0/SAML2, order placement) with no mention of MCP, and Saxo is absent from the
openbankingtracker agentic-banking directory. However, Saxo has the healthiest
community MCP ecosystem in this cluster because it is the only broker here with a real
first-party public API to wrap. Three were read at source: jgalea/saxo-mcp (TypeScript, 9 read-only tools, OAuth2 PKCE, macOS Keychain,
app registered without trading permission), chongkwongsheng/saxo-mcp (Python, 10
read tools, an order precheck and gated `place_order`, `cancel_order` and `modify_order`,
SIM by default) and [Borgels/mcp-server-saxo](https://github.com/Borgels/mcp-server-saxo)
(TypeScript, 51 tools, live orders off unless an env flag and a policy file both allow them;
see below).

## How to connect

```bash
git clone https://github.com/chongkwongsheng/saxo-mcp && pip install -e . && saxo-mcp login  (Python 3.10+; read-only alternative: git clone https://github.com/jgalea/saxo-mcp && npm install && npm run build && node dist/cli.js auth)
```

## Trading scope

Equities, FX, CFDs, futures, options — whatever the Saxo OpenAPI account is entitled
to. chongkwongsheng/saxo-mcp and several servers below place orders behind explicit gates;
jgalea/saxo-mcp is read-only by design.

## Caveats

- The original six community Saxo MCP repos found had 0 stars (one has 1 star as of 2026-11-11) — these are individual hobby
  projects, not maintained infrastructure. jgalea/saxo-mcp has six commits;
  the latest (2026-12-27) only updates dependencies.
- Not affiliated with Saxo Bank; chongkwongsheng/saxo-mcp states this explicitly in
  its README.
- Writes in chongkwongsheng/saxo-mcp are triple-gated: SAXO_WRITES_ENABLED=1 for SIM,
  the literal string 'live-i-mean-it' for LIVE, plus confirm=True per call. Defaults
  to SIM.
- Saxo OpenAPI access requires developer registration; live-account API onboarding has
  additional requirements beyond the free developer signup.
- jgalea/saxo-mcp deliberately has NO order placement — do not treat the two repos as
  interchangeable.

## More community repos (checked 2027-01-01)

Stars as of 2026-11-11 where given. Not affiliated with Saxo Bank, all hold Saxo OpenAPI tokens, all are small and unvetted. The GitHub org search surfaced only unofficial repos; Saxo has no first-party MCP, skills or agent repo that we found.

- [`Borgels/mcp-server-saxo`](https://github.com/Borgels/mcp-server-saxo): TypeScript, stdio or local HTTP, 51 tools registered. SIM by default. Places, modifies and cancels single and multi-leg orders, with related orders (such as a stop and a target) on placement. LIVE writes need `SAXO_ENVIRONMENT=live`, `SAXO_ENABLE_LIVE_TRADING=true` **and** a `policy.json` with `allow_live_writes: true`; the policy file can also cap size and notional, allowlist accounts and asset types, and force a precheck. There is no per-order confirm argument, so once live is on, your client's prompt is the last check. The repo is at 0.4.0 (last push 2026-11-21) but npm `@borgels/mcp-server-saxo` is still 0.2.1 (May 2026), so `npx` may not have everything described here. License is FSL-1.1 (source-available, not open source).
- [`sigvardt/saxo-bank-mcp`](https://github.com/sigvardt/saxo-bank-mcp): Python FastMCP, stdio or HTTP. SIM first, LIVE read-only only when explicitly configured (`SAXO_MCP_ENABLE_LIVE_READS=1`, separate LIVE token cache), and LIVE writes disabled by default. It **can place LIVE orders** when enabled: `SAXO_MCP_ENABLE_LIVE_WRITES=I_UNDERSTAND_REAL_MONEY_RISK` plus an account allowlist, quantity and notional limits, a kill switch and a preview token with an exact approval statement. The statement is passed as a tool argument, so the model could supply it itself. Ships 9 `SKILL.md` files (saxo-trading, saxo-safety-recovery and others). 0 stars, last push 2026-12-10, no license file. No license means no granted right to reuse it.
- [`sajneb/saxo_mcp`](https://github.com/sajneb/saxo_mcp): Python, accounts, quotes, charts, order precheck, place and cancel. SIM default. `place_order` and `cancel_order` refuse without `confirm=true`, and on live also need `confirm_live=true` (checked in `server.py`); the model can supply both. 0 stars, last push 2026-09-03, no license file.
- [`forsmark/saxo-cli`](https://github.com/forsmark/saxo-cli): Node/TypeScript agent-friendly CLI (not MCP). SIM default; mutating orders need both `SAXO_ENABLE_TRADING=I_ACCEPT_ORDER_RISK` and `--confirm-trading`. 0 stars, last push 2026-06-02, no license file.
- Name collisions ignored: `Kookerella-Ltd/SaxonMCP` (Saxon XSLT), `saxoflowlabs/saxoflow-agenticai` (digital design).

## Sources

Checked on 2027-01-01: developer.saxo home page (no MCP mention); the repos above cloned. Tool registration read for chongkwongsheng, jgalea, sajneb and Borgels.

Checked directly on 2026-07-16:

- <https://www.developer.saxo/>
- <https://github.com/chongkwongsheng/saxo-mcp>
- <https://github.com/jgalea/saxo-mcp>
- <https://api.github.com/search/repositories?q=saxo+mcp&sort=stars&order=desc>
- <https://www.openbankingtracker.com/agentic-banking-and-mcp>
