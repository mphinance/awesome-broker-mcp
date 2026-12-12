# awesome-broker-mcp as an MCP server

A small, read-only MCP server that lets your agent query this directory: which brokers
it can trade through, by which route, with what paper mode and confirmation step, and
how recently each entry was checked.

It is a directory lookup, not a broker connector. It **never calls a broker API, never
asks for or stores credentials, and has no order tools.** All three tools are marked
`readOnlyHint`.

## Install

```bash
claude mcp add broker-directory -- npx -y github:mphinance/awesome-broker-mcp
```

Any MCP client that can launch a stdio command works the same way:

```json
{
  "mcpServers": {
    "broker-directory": { "command": "npx", "args": ["-y", "github:mphinance/awesome-broker-mcp"] }
  }
}
```

Needs Node 20 or newer. Nothing to host: it runs on your machine and reads the published index.

## Tools

| Tool | Arguments | Returns |
|---|---|---|
| `search_brokers` | `query`, `trades`, `trading_via`, `paper_mode`, `confirm_step`, `region`, `asset_class`, `official_only`, `include_stale` (all optional) | Compact list of matching entries, each with `last_verified`, `days_since_verified` and `stale`. Stale entries (over 90 days) are hidden unless `include_stale: true`; the response says how many were hidden. |
| `get_broker` | `slug`, `section` (optional) | The entry markdown, prefixed with a freshness line (and the Context7 docs ID when the entry has one). `section` returns just part of it: `overview`, `connect`, `scope`, `safety`, `caveats`, `sources`, or any heading text. An unknown slug returns close matches; an unknown section lists the entry's headings. |
| `get_safety` | `slug` | The guardrail fields (trading, route, paper mode, confirm step, auth) with their per-field notes, plus the Safety and Caveats sections. Entries without a dedicated Safety section fall back to Trading scope and Caveats, and the answer says so. Call this before connecting real money. |
| `compare_brokers` | `slugs` (1 to 10) | A side-by-side field table, the verified date of each entry, and each entry's per-field notes. |

Every result from `search_brokers` also carries `notes`: the trailing `# comment` on each
frontmatter field. Read them. A bare `paper_mode: default` can apply to one route only
(Alpaca: local server; the hosted live URL is live), and the note is where that lives.

Example questions it answers well:

- "Which brokers can my agent trade options through, with a paper account by default?"
- "Which official servers require a human to approve each order in the broker's app?"
- "Compare Alpaca, Tradier and Public."

Field meanings (`trading_via`, `paper_mode`, `confirm_step`, `auth`, `asset_classes`) are
defined in [contributing.md](../contributing.md#frontmatter-fields). `unknown` means the
entry does not say, not that the feature is absent.

## Data source and freshness

The server fetches `index.json` and `entries/<slug>.md` from the GitHub Pages build
(`https://mphinance.github.io/awesome-broker-mcp`) and caches the index in memory for one
hour. Ages and the `stale` flag are recomputed at answer time, so a cached index never
makes an old entry look fresh.

If the fetch fails and you are running from a clone of this repo, it falls back to the
local `brokers/` and `aggregators/` files. Point it at another copy with
`BROKER_MCP_INDEX_URL`:

```bash
node scripts/build-site.mjs
python3 -m http.server 8765 -d site &
node scripts/smoke-mcp.mjs --index-url http://127.0.0.1:8765
```

## Honest limits

The fields are summaries of hand-written entries. Before you connect real money, read the
entry's Safety and Caveats sections (`get_broker`) and the broker's own docs. The entries
can be wrong or out of date; corrections are welcome via the
[contributing guide](../contributing.md).
