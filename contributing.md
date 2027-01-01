# Contributing

Additions and corrections are both very welcome. **Corrections especially** — this
space moves fast, and a stale entry is the main way a list like this becomes useless.

## The one rule

**Every claim traces to a source you actually opened.**

Not a roundup blog post. Not "I'm pretty sure." Not another awesome-list. The
broker's own docs, or the server's own repo. If you couldn't verify it, say so in
**Caveats** rather than smoothing it over — a hedge is useful, a confident wrong
answer is not.

This is the difference between this list and a search-engine-generated one, and it's
worth protecting.

## Adding a server

1. Copy `_template.md` into `brokers/` (or `aggregators/`) as `<slug>.md`.
2. Fill in the frontmatter completely. `last_verified` is the date **you** checked,
   in `YYYY-MM-DD`. Run `npm run validate` to check the enums.
3. Add a row to the right table in `readme.md`.
4. Open a PR. Include a link to what you checked.

### Frontmatter fields

| Field | Values | Notes |
|---|---|---|
| `name` | string | Display name of the broker/exchange. |
| `region` | string | Where you can actually open an account. |
| `status` | `official` \| `community` \| `aggregator-only` \| `none` \| `official + community` | See below. |
| `trading` | `true` \| `false` \| `draft-only` | Can it place a real order? See below. |
| `server_type` | `remote` \| `local` \| `remote + local` \| `n/a` | Hosted URL vs. a process on your machine. |
| `trading_via` | `official` \| `community` \| `aggregator` \| `none` | Which kind of route can place an order. `none` if and only if `trading: false`. |
| `paper_mode` | `default` \| `available` \| `none` \| `unknown` | Paper/sandbox/demo on the trading route. |
| `confirm_step` | `human-in-app` \| `tool-flow` \| `client-only` \| `n/a` \| `unknown` | What stands between a tool call and a live order. `n/a` if and only if `trading: false`. |
| `auth` | `oauth` \| `api-key` \| `password` \| `none` \| `unknown` | How the trading (or primary) route authenticates. |
| `asset_classes` | `[a, b]` list | What the route can trade (or expose, if read-only). `[]` if none or unknown. |
| `source_url` | URL | The single best first-party source. |
| `last_verified` | `YYYY-MM-DD` | **The date you personally checked.** |
| `confidence` | `high` \| `medium` \| `low` | Optional. How sure the checker was. Published in `index.json` as `confidence` (`null` when unset); validated against the three values. |
| `context7_id` | `/org/project` | Optional. The [Context7](https://context7.com) library ID for the broker's own API docs, so an agent can pull current docs after reading the safety facts here. Use the broker's official docs, not a third-party SDK, and only an ID you resolved yourself. |
| `bracket_orders` | `yes` \| `no` \| `partial` \| `unknown` | Can one call submit an order with an attached take-profit and stop, or a bracket/OTO/OTOCO order? |
| `oco_close` | `yes` \| `no` \| `partial` \| `unknown` | Can a position be closed with a one-cancels-other pair? |
| `cancel_replace` | `yes` \| `no` \| `partial` \| `unknown` | Can a working order be modified in place? |
| `close_position` | `yes` \| `no` \| `partial` \| `unknown` | Is there a dedicated close or flatten action for a position? |
| `trailing_stop` | `yes` \| `no` \| `partial` \| `unknown` | Does the broker itself hold the trailing stop, as opposed to the agent polling and cancelling? |
| `extended_hours` | `yes` \| `no` \| `partial` \| `unknown` | Can orders be placed outside regular hours? |
| `order_tools` | `[a, b]` list | The exact tool or function names the entry already states for placing, changing, cancelling or closing orders. `[]` if none are stated. |
| `has_safety` | `true` \| `false` | Does the entry have a `## Safety` section? Must match the headings; `npm run validate` checks it. `false` means read `## Caveats`, not a guardrail summary. |

Values are **strict enums**: one bare token, nothing else on the value. Nuance goes in a
trailing `# comment` on the same line (`confirm_step: tool-flow  # preview token required`),
and the full story goes in the prose. `node scripts/validate-entries.mjs` (or
`npm run validate`) enforces this in CI, because the frontmatter is published as
[`index.json`](readme.md#-query-this-list-from-your-agent) and read by agents.

When an entry covers several routes, the five route fields describe **the route that
trades** (the one `trading_via` names). If nothing trades, describe the official server,
else the best-known one. Fill them only from what you verified; `unknown` is an honest
answer and better than a guess.

### What the route fields mean

- **`trading_via`**: `official` if a first-party server can place (or, for `draft-only`,
  draft) an order. `community` if only third-party servers trade. `aggregator` if only via
  SnapTrade, ConnectTrade and similar. `none` if `trading: false`. For entries in
  `aggregators/`, use `official` when the aggregator's own server trades.
- **`paper_mode`**: `default` means the trading route starts in paper/sandbox/demo unless
  you opt into live. `available` means paper exists but you must choose it (or live is the
  default). `none` means no paper mode exists. `unknown` means the entry does not say. For
  read-only entries use `unknown` unless the page states it.
- **`confirm_step`**: what the *server or broker* enforces between the model's tool call
  and a live order.
  - `human-in-app`: a person approves in the broker's own UI or app (IBKR drafts, the
    Webull Cloud queue).
  - `tool-flow`: the server enforces a preview/confirm step, such as a prepare-then-place
    token, a dry-run until a confirmation code, a required `confirm: true`, MCP
    elicitation, or a preview token. A gate the model can satisfy on its own still
    counts; the prose explains how strong it is.
  - `client-only`: nothing server-side; only your MCP client's approval prompt.
  - `n/a`: `trading: false`.
  - `unknown`: the entry does not say.
- **`auth`**: `oauth`; `api-key` (keys or tokens you paste, including bearer tokens);
  `password` (your broker login or 2FA replayed through a private API); `none` (public
  data); `unknown`.
- **`asset_classes`**: a subset of `stocks, etfs, options, futures, crypto, forex, cfds,
  bonds, funds, prediction-markets`. List `etfs` only when the source calls them out
  separately; `funds` means mutual funds; event contracts are `prediction-markets`.

### What the order-mechanics fields mean

These seven fields (plus `has_safety`) describe the route that trades, like the five above.
They are **extracted from the entry's own text**, not re-verified: a value comes from what
the prose already says.

- **`yes` / `no` / `partial`**: the entry says so. `partial` means only some instruments,
  order types or routes (say which in the trailing comment). `no` is allowed when the entry
  states the capability is absent, or when `trading: false` and the entry says nothing can
  be ordered.
- **`unknown`** is the correct answer whenever the prose is silent. Never infer `yes`
  from the fact that a broker is a broker, and never infer `no` from silence.
- A page that only gained these fields keeps its old `last_verified`. Bump the date only if
  you re-opened the source.
- `order_tools` lists names the entry states, as written (`place_oco_order`, `orders_edit`).
  Read tools such as `get_orders` do not belong. Where the names belong to a community
  server or are API operation values rather than tool names, the trailing comment says so.

### What the statuses mean

- **official** — first-party. Built and/or hosted by the broker themselves.
- **community** — a third-party repo. Not endorsed by the broker. Works, but you are
  trusting a stranger with broker credentials — the list says so, every time.

### What the `trading` values mean

- **`true`** — the MCP server can place a real order on its own tool call.
- **`false`** — read-only. It cannot place an order.
- **`draft-only`** — it *builds* an order, but a human submits it in the broker's own
  UI. The server never puts anything on the market. IBKR is the reference case:
  drafted instructions land in an "AI Instructions tab" and you convert each one
  yourself.

> **`draft-only` is not a hedge, it's a category.** We originally allowed only
> `true`/`false`, so IBKR was filed as `trading: true` while the page's own prose said
> Claude never submits. The frontmatter contradicted the body for anyone scanning the
> tables. If a human must press the button, it is `draft-only`.

### Verify the tool surface, not the README

The single highest-value check: **does the server actually register the tool it claims?**

- E\*TRADE's client library has `place_order`, but it is never registered as an MCP
  tool — an LLM connected to that server cannot trade. We had it as `trading: true`.
- One "OANDA MCP server" (since removed) had no MCP SDK in `requirements.txt` at all. It was
  a FastAPI REST app claiming MCP compatibility in prose.
- It cuts the other way too: a Trade Republic server's README says orders are "coming soon",
  but its code registers a live `place_order`. We had it as `trading: false`.

Clone it, find `list_tools()` / `server.tool(...)`, and enumerate. A listing site
saying "supports order placement" is not evidence.

> **Check whose GitHub org it is before you call something community.** We shipped
> Alpaca as "community" when `alpacahq` is Alpaca's *own* org and the README literally
> says "Alpaca's official MCP Server." A local server is not the same thing as an
> unofficial one — **official/community** (who wrote it) and **local/remote** (where it
> runs) are independent axes, and conflating them is the easiest mistake to make here.
> Getting this wrong isn't cosmetic: "community" carries a warning about trusting a
> stranger's code, which is unfair to a broker who built and stands behind the thing.
- **aggregator-only** — no direct server; reachable only via SnapTrade/Truthifi/etc.
- **none** — **checked, and confirmed nothing exists.** This is a real entry, not a
  gap. Knowing SoFi has no MCP route saves the next person the same afternoon.

`none` entries are as valuable as hits. Please submit them.

## Correcting or refreshing an entry

The most useful PR you can open. If you re-checked an entry and it still holds:

- Bump `last_verified` to today's date.
- **Only bump it if you actually re-checked the source.** A `last_verified` date that
  wasn't earned is worse than an old one, because it launders a stale claim as fresh.

If something changed, update the page and the table row, and note what changed.

Not sure what to re-check? `node scripts/check-upstream.mjs` diffs every broker's `/llms.txt`,
`/openapi.json`, cited docs and repos against a snapshot and lists what moved (see the
[readme](readme.md#-watch-for-broker-updates)). It is a lead generator: read the source it
points at before you change an entry or bump a date.

## Style

- Say what a server **does and doesn't do**. No marketing language.
- Prefer specifics: "equities + multi-leg options" beats "powerful trading."
- Note the guardrails: draft-first? explicit confirm? unlock step for live orders?
  This is the part readers most need and vendors most bury.
- Flag maintenance signals on community servers — last commit, stars, whether it looks
  abandoned. People are connecting these to real money.
- Keep the honest hedges. "Couldn't pin the endpoint URL without a signup" is a
  legitimate, useful sentence.

## What gets rejected

- Affiliate/referral links.
- Undisclosed self-promotion. Submitting your own server is fine — say that it's yours.
- A plain REST API with no MCP layer, listed as though it were a server. It can be
  listed as a DIY-wrapper candidate, labelled as such.
- Entries sourced from another list rather than the primary source.
