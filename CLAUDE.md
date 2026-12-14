# awesome-broker-mcp

Public list. Nothing private goes in any file here. Field rules: `contributing.md`.

## Check before a PR

    npm run validate                              # frontmatter enums
    node scripts/check-readme-stats.mjs --fix     # badge and header counts
    npx awesome-lint                              # table pipes must stay aligned
    node scripts/smoke-mcp.mjs                    # MCP server, needs a locally built site

## Gotchas

- A longer table cell means re-padding the whole column. The linter prints the exact
  "add/remove N spaces" per line; emoji widths make hand math unreliable.
- `scripts/check-upstream.mjs --update <slugs>` rewrites the snapshot for those slugs only.
  A bare `--update` marks every unreviewed change as seen.
- The `upstream-watch` workflow (weekly) only files an issue. It never edits entries.
- The check reports a doc or page only when a line about orders, MCP, confirm, paper mode or
  auth changes (`scripts/lib/upstream.mjs`), and a dead link only the first time.
  Tests: `node --test scripts/test-upstream-signal.mjs`.
