---
name: MX
region: US
status: none
trading: false
server_type: n/a
source_url: https://docs.mx.com
last_verified: 2026-12-07
confidence: medium
---

# MX

## Overview

No MCP server found for MX (MX Technologies), official or community. Two
differently-worded searches surfaced no MCP integration, no Claude connector, and no
third-party wrapper repo — results returned only MX's general product/API marketing
pages and unrelated MCP ecosystem content. MX does operate a well-documented REST API
(the MX Platform API: JSON, resource-oriented URLs, account aggregation, balance
verification, transaction enrichment across ~16,000 institutions), which makes it a
reasonable DIY-wrapper candidate, but a REST API is not an MCP server.

Re-checked 2026-12-07 with direct fetches: mx.com/llms.txt and docs.mx.com/llms.txt have no
MCP or agent entries. docs.mx.com does run a **documentation-search MCP** at
`https://docs.mx.com/mcp` (an unauthenticated JSON-RPC `initialize` and `tools/list` answered;
server name "MX Documentation", tools `search_mx_documentation`,
`query_docs_filesystem_mx_documentation`, `submit_feedback`). That is the docs site's built-in
search for public content, useful for building an integration, and it exposes no accounts,
transactions or user data. It does not change the status: there is still no MCP for MX
account data.

## How to connect

Nothing to connect for account data. For docs search only, add `https://docs.mx.com/mcp` as a
remote MCP server (no auth was required for the handshake).

## Trading scope

None.

## Caveats

- This is a confident negative, not a first-party denial. On 2026-12-07 I opened mx.com and
  docs.mx.com llms.txt files and the docs home, plus GitHub searches for 'mx platform api
  mcp' (3 results, none relevant: an API-profile repo, an unrelated company-enrichment server)
  and 'mx technologies mcp' (0). The earlier search-only basis is now backed by first-party
  silence.
- Confidence is medium rather than high: 'MX' is a short, highly ambiguous token that
  collides badly with unrelated terms (Microsoft MXC, mcp-agent, etc.), so search
  recall for this vendor is genuinely weaker than for the others in the cluster. A
  first-party server could plausibly exist and be missed. A targeted fetch of
  docs.mx.com would be the cheapest way to firm this up.
- Not a broker and cannot place orders under any route. If a wrapper were built on the
  MX Platform API, it would be read-only financial data aggregation and enrichment.
- The REST-API characterization (docs.mx.com/api-reference/platform-api/) is still from search
  summaries; the docs site search index lists API Reference and Platform API sections but the
  Platform API pages themselves were not read.

## Sources

Checked directly on 2026-12-07:

- <https://docs.mx.com/llms.txt>, <https://www.mx.com/llms.txt>, <https://docs.mx.com>
- <https://docs.mx.com/mcp> (docs-search MCP, initialize and tools/list)
- GitHub repository searches 'mx platform api mcp' and 'mx technologies mcp'
