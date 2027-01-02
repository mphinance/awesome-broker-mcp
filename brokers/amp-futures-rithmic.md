---
name: AMP Futures (Rithmic)
region: US
status: none
trading: false
server_type: n/a
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: unknown              # no MCP server
asset_classes: []
bracket_orders: no  # no MCP server exists; nothing can place orders
oco_close: no
cancel_replace: no
close_position: no
trailing_stop: no
extended_hours: no
order_tools: []
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: none found
last_verified: 2027-01-02
confidence: high
---

# AMP Futures (Rithmic)

## Overview

No MCP server exists for AMP Futures or for Rithmic. A GitHub repository search for
'rithmic mcp' finds no Rithmic order server (see Caveats), and no AMP-specific MCP server appears in web search
(queries mostly collide with Amplitude's 'AMP' MCP server). Programmatic access to an
AMP account is via Rithmic's proprietary R|API+ / R|Diamond API or CQG — conventional
APIs with no Model Context Protocol layer.

## How to connect

Nothing to connect. See Overview — no MCP route was found.

## Trading scope

None.

## Caveats

- GitHub search for 'rithmic mcp' returned 0 results until 2026-11-11. On 2027-01-02 it returns 2. One,
  [R4nd0mQb1t/qbit-engine](https://github.com/R4nd0mQb1t/qbit-engine), is a backtester with MCP tools and an optional Rithmic
  data feed; its README says it "has no order-routing tool". The other is a macOS trading app with no MCP claim in its description.
- Searches for 'AMP Futures MCP' are polluted by Amplitude (the analytics vendor),
  whose MCP server is unrelated. Do not conflate.
- INDIRECT ROUTE, heavily conditioned: an AMP account connected to NinjaTrader 8 could
  in principle be driven by the NinjaTrader community MCP servers, since those talk to
  the NT8 platform rather than to the broker's API. BUT as of April 10 2026
  NinjaTrader restricted AMP's ability to enable NinjaTrader for new traders/new
  setups — only grandfathered existing users retain access. This route is closed to
  new AMP customers.
- Rithmic R|API+ is a DIY-wrapper candidate in theory, but it is a proprietary
  low-level API (not a simple REST surface), making a wrapper substantially harder
  than for a REST broker.
- Rithmic itself connects to ~32 platforms (Bookmap, MultiCharts, MotiveWave, ATAS,
  Jigsaw, etc.) — none of which surfaced an MCP server in this research.

## Sources

Checked directly on 2026-07-16 and re-checked 2026-11-11:

- <https://github.com/search?q=rithmic+mcp&type=repositories> (re-run 2026-11-11 via the GitHub search API: still 0 results)
- <https://www.rithmic.com/> and <https://www.ampfutures.com/> (homepages fetched 2026-11-11; no mention of MCP or Model Context Protocol; no `llms.txt` at either, the AMP one only redirects)

Re-checked 2027-01-02: both homepages (no MCP mention), the GitHub search above and the `qbit-engine` README, and a web search.

The 2026-04-10 NinjaTrader restriction in Caveats was not re-read this session and is carried forward unverified.
