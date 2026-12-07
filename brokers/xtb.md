---
name: XTB
region: EU (Poland) / UK
status: community
trading: true
server_type: local
source_url: https://github.com/mcp-research/sharplygroup__xtb-mcp-server
last_verified: 2026-12-07
confidence: low
---

# XTB

> ⚠️ **Low confidence.** Something here could not be pinned down — read the
> Caveats before acting on this page. We would rather say so than round up.

## Overview

No official XTB MCP server. A community server (sharplygroup/xtb-mcp-server, wrapping
the @sharplygroup/xtb-api-js library over the XTB xStation API) demonstrably existed
and included trade execution, but the upstream repo now 404s and the sharplygroup
GitHub org has no public repositories. It survives only as a third-party mirror
(mcp-research/sharplygroup__xtb-mcp-server, 1 star) and an npm republish
(@mseep/xtb-mcp-server 0.1.2, published 2025-04-17, whose repository field still
points at the dead repo). A large number of MCP aggregator sites still list it as if
live — that listing traffic echoes a source that is gone.

## How to connect

No install command is given here, deliberately — see Caveats. Where a route is
unmaintained, unaudited, or its upstream has disappeared, we don't hand you a
copy-paste line that connects it to your money.

## Trading scope

CFDs/forex/indices via the xStation API — the mirrored code exposes a tradeTransaction
tool for opening/managing trades, plus account, market data, and margin/profit
calculation operations. Capability is real in the code but the canonical source is no
longer published.

## Caveats

- DEAD UPSTREAM: https://github.com/sharplygroup/xtb-mcp-server returns HTTP 404 and
  the sharplygroup org page confirms 'This organization has no public repositories.'
  Only mirrors survive. Confidence is low for this reason — do not present this as an
  installable, maintained route.
- AGGREGATOR ECHO: glama, playbooks, pulsemcp, mcp.so, hexmos, ubos.tech and
  mcp.aibase all still list this server with working-looking pages. They are all
  citing the same now-deleted repo. Treat aggregator presence as zero evidence of
  liveness.
- NAME COLLISION — the biggest trap here: most GitHub results for 'xtb mcp' are
  Extended Tight-Binding quantum chemistry, not the broker. PhelanShao/xtb-mcp-server
  (17 stars, the top hit) is a computational-chemistry tool with nothing to do with
  trading. Do not cross-link them.
- No install one-liner given: the npm package @mseep/xtb-mcp-server is a third-party
  republish by 'mseep' (not the original author) pinned at 0.1.2 from April 2025, and
  its repo link is dead. Recommending it would be recommending unaudited, unmaintained
  code that can place live trades.
- Re-check 2026-12-07: upstream sharplygroup/xtb-mcp-server still 404s (GitHub API); the mcp-research mirror
  still shows 1 star, last push 2025-03-01, not archived; `@mseep/xtb-mcp-server` still `latest` 0.1.2
  (registry modified 2025-04-17) with its repository field pointing at the dead repo. GitHub repository
  searches for "xtb xstation mcp" and "xtb broker mcp trading" return nothing. The xtb.com xStation page
  contains no real MCP mention (the only string hits were inside base64 image data) and xtb.com/llms.txt
  is a 404 page. A web search found no XTB-published MCP.
- The original README itself warned it is 'provided as an example and should be used
  at your own risk' with live accounts.

## Sources

Checked directly on 2026-12-07:

- <https://github.com/sharplygroup/xtb-mcp-server>
- <https://github.com/sharplygroup>
- <https://github.com/mcp-research/sharplygroup__xtb-mcp-server>
- <https://registry.npmjs.org/@mseep/xtb-mcp-server>
- <https://api.github.com/search/repositories?q=xtb+mcp&sort=stars&order=desc>
