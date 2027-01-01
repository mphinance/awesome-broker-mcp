---
name: Wealthfront
region: US
status: official
trading: false             # see Caveats: an allocation-proposal tool is unverified
server_type: remote
trading_via: none
paper_mode: unknown
confirm_step: n/a
auth: oauth                 # you generate your own OAuth client ID on Wealthfront's setup page
asset_classes: []           # cash and investing accounts; holdings classes not enumerated
bracket_orders: unknown
oco_close: unknown
cancel_replace: unknown
close_position: unknown
trailing_stop: unknown
extended_hours: unknown
order_tools: []
has_safety: false  # no Safety / guardrails section in this entry yet; read Caveats
source_url: https://eng.wealthfront.com/2026/11/02/learnings-from-building-our-public-mcp-server/
last_verified: 2027-01-01
confidence: medium
---

# Wealthfront

## Overview

Wealthfront now has its **own public MCP server**, described on its engineering blog
(2026-11-02). Clients connect Wealthfront accounts to a compatible AI application to ask
about cash and investing accounts (balances, holdings, tax lots). Earlier versions of this
page said no MCP server exists; that is out of date.

## How to connect

Remote, Streamable HTTP (protocol 2025-11-25). Log in to Wealthfront, use its setup page to
generate an OAuth client ID for a supported AI platform, then complete the OAuth login
(username, password, MFA). No Dynamic Client Registration or Client ID Metadata Documents at
launch. The blog does not print the endpoint URL or list the supported platforms; follow
Wealthfront's
[help center article](https://support.wealthfront.com/hc/en-us/articles/53444466225940-How-can-I-use-Wealthfront-s-MCP-server-with-an-AI-app).

## Trading scope

No order tool found. The blog shows a truncated tool list (`get_accounts`,
`finance_account_details`), both annotated read-only, and says tool calls have per-tool
scope enforcement.

## Caveats

- **Possibly more than read-only.** A second help center article is titled "How do I adjust
  my Wealthfront Portfolio's target weights using Wealthfront's MCP?"
  ([link](https://support.wealthfront.com/hc/en-us/articles/53444547143316-How-do-I-adjust-my-Wealthfront-Portfolio-s-target-weights-using-Wealthfront-s-MCP)).
  The help center returned 403 to our automated fetch, so we have **not read it**. If the
  server drafts allocation changes that you approve in Wealthfront, this entry should become
  `trading: draft-only`. Open it in a browser before relying on the `false` above.
- The engineering blog's disclosure says "Wealthfront will only accept account instructions, such
  as allocation changes, from the account owner", which fits a draft-then-approve flow but
  does not describe one.
- The full tool list was not published in what we read, and we did not connect to the server.
- Wealthfront's disclosure: once data is shared with a third-party AI platform, that
  platform's terms govern it, and Wealthfront is not responsible for losses from AI-generated
  decisions.
- No public trading API was found in the earlier check; not a DIY-wrapper candidate.
- The [viasocket "MCP Server for Wealthfront"](https://viasocket.com/mcp/wealthfront) page is
  a third-party placeholder ("Request a new Action for Wealthfront"), not Wealthfront's server.
- Aggregator route (read-only): Truthifi lists Wealthfront among supported providers
  (checked 2026-11-11).

## Sources

Read directly on 2026-12-12, re-read 2027-01-01:

- <https://eng.wealthfront.com/2026/11/02/learnings-from-building-our-public-mcp-server/>
- <https://viasocket.com/mcp/wealthfront>

Still not readable on 2027-01-01 (403): the two help center articles linked above. Read 2026-11-11:
<https://truthifi.com/connect-hubs/claude-finance>.
