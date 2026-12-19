---
name: Broker Name
region: US
status: official          # official | community | aggregator-only | none | official + community
trading: true             # true | false | draft-only: can it place a real order?
server_type: remote       # remote | local | remote + local | n/a
trading_via: official     # official | community | aggregator | none   (none iff trading: false)
paper_mode: available     # default | available | none | unknown
confirm_step: tool-flow   # human-in-app | tool-flow | client-only | n/a | unknown   (n/a iff trading: false)
auth: oauth               # oauth | api-key | password | none | unknown
asset_classes: [stocks, options]  # stocks, etfs, options, futures, crypto, forex, cfds, bonds, funds, prediction-markets; [] if none/unknown
bracket_orders: unknown   # yes | no | partial | unknown: take-profit and stop attached to an order, or a bracket/OTO/OTOCO, in ONE call
oco_close: unknown        # yes | no | partial | unknown: can a position be closed with a one-cancels-other pair
cancel_replace: unknown   # yes | no | partial | unknown: can a working order be modified in place
close_position: unknown   # yes | no | partial | unknown: a dedicated close/flatten action for a position
trailing_stop: unknown    # yes | no | partial | unknown: the broker itself holds the trailing stop (not the agent polling)
extended_hours: unknown   # yes | no | partial | unknown: orders can be placed outside regular hours
order_tools: []           # exact tool/function names the entry already states, e.g. [place_order, cancel_order]; [] if none stated
has_safety: true          # true | false: does the entry have a "## Safety" section? Must match the headings
source_url: https://example.com/docs/mcp
# context7_id: /org/project  # optional: Context7 ID of the broker's official API docs
last_verified: YYYY-MM-DD # the date YOU checked
# confidence: medium      # optional: high | medium | low
---

# Broker Name

## Overview

What this is, in two or three sentences. Official or community? Hosted or local?
Lead with the thing that decides it for the reader.

## How to connect

The concrete steps. A hosted URL to paste, or the local command to run.

```bash
claude mcp add broker-name -- uvx broker-mcp-server
```

Auth: what the flow is, and what the AI can and cannot see.

## Trading scope

Exactly what it can trade — asset classes, order types, multi-leg or not. If it's
read-only, say "None." plainly.

## Safety / guardrails

Draft-first? Explicit confirmation step? An unlock for live vs. paper? Can it move
money, or only place trades? This is the section readers need most.

## Caveats

- Anything you could not confirm. Be specific about what's unverified and why.
- Maintenance signals, if community: last commit, stars, single-maintainer risk.
- Account minimums, plan requirements, region limits.
