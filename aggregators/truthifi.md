---
name: Truthifi
region: US
status: official
trading: false
server_type: remote
source_url: https://truthifi.com/mcp-tools
last_verified: 2026-12-07
confidence: high
---

# Truthifi

## Overview

Official, hosted account-aggregation MCP covering 18,000+ financial institutions
(Schwab, Fidelity and Vanguard among them). It cannot trade.

## How to connect

Hosted endpoint — **public, no signup needed to know it**:

```
https://api.truthifi.com/mcp
```

Documented on truthifi.com/mcp-tools and their Claude connect guide. Auth via OAuth.

The **truthifi-connect.ai** branding resolves as a product/brand name, live at that
domain; the endpoint hostname is `api.truthifi.com`. An earlier version of this page
couldn't pin either down and said the URL "needs an account signup" — both are now
public.

## Trading scope

**None.** Truthifi is explicit: *"Your AI can retrieve and reason about your financial
data, but it cannot move money, place trades, execute transactions, or modify your
accounts in any way."*

## Safety / guardrails

**Read-only by default — but not literally read-only, and the distinction is worth
stating.**

Truthifi's marketing page says "strictly read-only." Their more technical tools page is
narrower and more accurate. As of 2026-12-07 it says the server has **30 tools** and: *"Three
of the 30 tools change data inside Truthifi, and each is marked: `create_asset_liability`,
`delete_asset_liability` and `run_scan`."* (July 2026 wording listed two write tools and
mentioned delete separately.) `run_scan` triggers a live data refresh from your institution
and costs 3 credits.

So the server has write tools. **None of them trade, move money, or touch brokerage
state** — they run scans and CRUD manually-entered assets/liabilities inside Truthifi's
own records. `trading: false` is correct and the practical safety posture is sound.

We say "read-only with a small number of non-financial write tools" rather than
"strictly read-only" because the docs beat the marketing page, even when the marketing
page is flattering.

Also: dashboard visibility into which agents/providers/advisors are connected, and 130+
automated "wellness checks" on the underlying platform (portfolio monitoring, not
MCP-specific).

## Caveats

- **Credits and plans** (tools page, 2026-12-07): every tool call spends credits (most 1,
  `get_dated_holdings` 2, `run_scan` 3, nine tools free). Free tiers get 25 credits a month
  (5 a day) and the page says some tools need a paid plan: `get_fees` needs Connect Max or
  Monitoring and up, and `create_asset_liability`, `get_groups`, `get_advisors`,
  `get_performance_history`, `get_findings` and several others need a paid tier. The
  `get_transactions` page size also scales by plan (20, 100 or 150).
- The 18,000+ institution figure in the Overview is from the July check and was not on the
  tools page re-read in December; treat it as unverified until re-confirmed on
  truthifi.com/institutions.
- The write tools are real but scoped to Truthifi's own records, not your brokerage.
- Broad institution coverage means broad read access — this server can see a lot about
  your finances. That's the tradeoff, and it's the reason read-only matters here.

## Sources

Re-checked directly on 2026-12-07:

- <https://truthifi.com/mcp-tools> (30 tools, credits, plans)
- <https://api.truthifi.com/mcp> (POST initialize returns 401 Access token required, so live)

Checked directly on 2026-07-16:

- <https://truthifi.com/mcp-tools>
- <https://truthifi.com/features/mcp>
