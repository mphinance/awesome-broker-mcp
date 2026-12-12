#!/usr/bin/env node
// awesome-broker-mcp: a read-only MCP server over the broker MCP directory.
//
// It answers "which brokers can my agent trade through, and how safely?" from the
// published index (GitHub Pages). It NEVER calls a broker API, never asks for or holds
// credentials, and has no order tools. Every answer carries the entry's verified date.
//
//   claude mcp add broker-directory -- npx -y github:mphinance/awesome-broker-mcp
//
// Env: BROKER_MCP_INDEX_URL  base URL serving index.json + entries/<slug>.md
//      (default https://mphinance.github.io/awesome-broker-mcp)

import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import {
  ROOT, loadEntries, toIndexRecord, ENUMS, ASSET_CLASSES, STALE_DAYS, DEFAULT_SITE_URL, daysSince,
  parseFrontmatter, splitSections, pickSections, SECTION_ALIASES,
} from "../scripts/lib/entries.mjs";

const BASE = (process.env.BROKER_MCP_INDEX_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");
const CACHE_MS = 60 * 60 * 1000;
const PKG = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));

// ---- data -------------------------------------------------------------------

let cache = null; // { at, index, source }

function hasLocalEntries() {
  return existsSync(join(ROOT, "brokers")) && existsSync(join(ROOT, "aggregators"));
}

function localIndex() {
  const now = new Date();
  const entries = loadEntries().filter((e) => e.data).map((e) => toIndexRecord(e, { siteUrl: BASE, now }));
  return { generated_at: now.toISOString(), count: entries.length, stale_after_days: STALE_DAYS, entries };
}

// Recompute freshness at answer time: a cached or week-old index must not call a
// 95-day-old entry fresh.
function refreshAges(index) {
  const now = new Date();
  for (const x of index.entries) {
    const d = daysSince(x.last_verified, now);
    x.days_since_verified = d;
    x.stale = d === null ? true : d > STALE_DAYS;
  }
  return index;
}

async function getIndex() {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache;
  try {
    const res = await fetch(`${BASE}/index.json`, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const index = await res.json();
    if (!Array.isArray(index.entries)) throw new Error("index.json has no entries array");
    cache = { at: Date.now(), index: refreshAges(index), source: `${BASE}/index.json` };
  } catch (err) {
    if (!hasLocalEntries()) {
      if (cache) return cache; // serve the last good copy rather than nothing
      throw new Error(`could not load ${BASE}/index.json (${err.message}) and no local entries to fall back on`);
    }
    cache = { at: Date.now(), index: localIndex(), source: `local repo files (fetch failed: ${err.message})` };
  }
  return cache;
}

async function getEntryMarkdown(rec) {
  try {
    const res = await fetch(`${BASE}/entries/${rec.slug}.md`, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } catch (err) {
    const dir = rec.kind === "aggregator" ? "aggregators" : "brokers";
    const p = join(ROOT, dir, `${rec.slug}.md`);
    if (existsSync(p)) return readFileSync(p, "utf8");
    throw new Error(`could not fetch entry '${rec.slug}' (${err.message})`);
  }
}

// ---- helpers ----------------------------------------------------------------

const freshness = (x) =>
  x.stale
    ? `last verified ${x.last_verified} (${x.days_since_verified ?? "?"} days ago, STALE: older than ${STALE_DAYS} days, re-check the source before relying on it)`
    : `last verified ${x.last_verified} (${x.days_since_verified} days ago)`;

const text = (t) => ({ content: [{ type: "text", text: t }] });
const fail = (t) => ({ content: [{ type: "text", text: t }], isError: true });

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[m][n];
}

function closeMatches(slug, entries, k = 5) {
  const s = slug.toLowerCase();
  return entries
    .map((x) => {
      const hay = `${x.slug} ${x.name}`.toLowerCase();
      const score = hay.includes(s) || s.includes(x.slug) ? 0 : Math.min(levenshtein(s, x.slug), levenshtein(s, x.name.toLowerCase()));
      return { x, score };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, k)
    .map(({ x }) => `${x.slug} (${x.name})`);
}

function findEntry(entries, slug) {
  const s = slug.trim().toLowerCase();
  return entries.find((x) => x.slug === s) || entries.find((x) => x.name.toLowerCase() === s);
}

const compact = (x) => ({
  slug: x.slug,
  name: x.name,
  kind: x.kind,
  region: x.region,
  status: x.status,
  trading: x.trading,
  trading_via: x.trading_via,
  paper_mode: x.paper_mode,
  confirm_step: x.confirm_step,
  auth: x.auth,
  server_type: x.server_type,
  asset_classes: x.asset_classes,
  last_verified: x.last_verified,
  days_since_verified: x.days_since_verified,
  stale: x.stale,
  // Field-level nuance from the entry's frontmatter comments. Read these: a bare
  // `paper_mode: default` can hide "local server only; the hosted URL is live".
  notes: x.notes ?? {},
  context7_id: x.context7_id ?? null,
});

// Parsed `## ` sections of an entry's markdown.
async function getSections(rec) {
  const md = await getEntryMarkdown(rec);
  const body = parseFrontmatter(md)?.body ?? md;
  return splitSections(body);
}

const renderSections = (list) => list.map((s) => `## ${s.heading}\n\n${s.text}`).join("\n\n");

const notesLines = (rec) =>
  Object.entries(rec.notes ?? {}).map(([k, v]) => `- ${k}: ${rec[k] === undefined ? "" : (Array.isArray(rec[k]) ? `[${rec[k].join(", ")}]` : rec[k]) + " — "}${v}`);

// ---- server -----------------------------------------------------------------

const server = new McpServer({ name: "awesome-broker-mcp", version: PKG.version });
const RO = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true };

const enumOf = (k) => z.enum(ENUMS[k]);

server.registerTool(
  "search_brokers",
  {
    title: "Search broker MCP directory",
    description:
      "Search a hand-verified directory of broker/exchange MCP servers. Filters on whether an AI can trade through it, " +
      "via which kind of route (official/community/aggregator), paper-trading mode, the server-enforced confirmation step, " +
      "region and asset class. Returns a compact list with each entry's last-verified date; entries not re-checked in " +
      `${STALE_DAYS} days are flagged stale and hidden unless include_stale is true. Read-only: never contacts a broker.`,
    inputSchema: z.object({
      query: z.string().optional().describe("Free text matched against name, slug and region, e.g. 'India' or 'kraken'"),
      trades: z.boolean().optional().describe("true: only entries that can place or draft orders; false: only read-only / no-route entries"),
      trading_via: enumOf("trading_via").optional(),
      paper_mode: enumOf("paper_mode").optional(),
      confirm_step: enumOf("confirm_step").optional(),
      region: z.string().optional().describe("Case-insensitive substring of the region field, e.g. 'US', 'EU', 'India'"),
      asset_class: z.enum(ASSET_CLASSES).optional(),
      official_only: z.boolean().optional().describe("Only entries with a first-party (official) server"),
      include_stale: z.boolean().optional().describe("Include entries last verified more than 90 days ago (default false)"),
    }),
    annotations: RO,
  },
  async (args) => {
    const { index, source } = await getIndex();
    const q = args.query?.trim().toLowerCase();
    const region = args.region?.trim().toLowerCase();
    let staleHidden = 0;
    const hits = index.entries.filter((x) => {
      if (q && !`${x.name} ${x.slug} ${x.region}`.toLowerCase().includes(q)) return false;
      if (args.trades === true && x.trading === "false") return false;
      if (args.trades === false && x.trading !== "false") return false;
      if (args.trading_via && x.trading_via !== args.trading_via) return false;
      if (args.paper_mode && x.paper_mode !== args.paper_mode) return false;
      if (args.confirm_step && x.confirm_step !== args.confirm_step) return false;
      if (region && !String(x.region).toLowerCase().includes(region)) return false;
      if (args.asset_class && !x.asset_classes.includes(args.asset_class)) return false;
      if (args.official_only && !String(x.status).startsWith("official")) return false;
      if (x.stale && !args.include_stale) { staleHidden++; return false; }
      return true;
    });
    const result = {
      count: hits.length,
      stale_hidden: staleHidden,
      data_source: source,
      index_generated_at: index.generated_at,
      note: "Each result carries last_verified; stale=true means older than 90 days. Fields are summaries: 'notes' holds the per-field nuance (read it, a bare 'default' can apply to one route only). Call get_safety before connecting real money. 'unknown' means the entry does not say.",
      results: hits.map(compact),
    };
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }], structuredContent: result };
  },
);

server.registerTool(
  "get_broker",
  {
    title: "Get a broker entry",
    description:
      "Return a directory entry for one broker or aggregator by slug, prefixed with a freshness line. " +
      "Pass section to get only part of it (cheaper): overview, connect, scope, safety, caveats, sources, or any heading text. " +
      "Omit section for the full markdown. Unknown slugs return close matches; unknown sections list the entry's headings.",
    inputSchema: z.object({
      slug: z.string().describe("Entry slug from search_brokers, e.g. 'interactive-brokers', 'alpaca'"),
      section: z.string().optional().describe(`One of ${Object.keys(SECTION_ALIASES).join(", ")}, or free text matched against the entry's ## headings`),
    }),
    annotations: RO,
  },
  async ({ slug, section }) => {
    const { index } = await getIndex();
    const rec = findEntry(index.entries, slug);
    if (!rec) return fail(`No entry '${slug}'. Close matches: ${closeMatches(slug, index.entries).join(", ")}`);
    let head = `> ${rec.name}: ${freshness(rec)}. Source of record: ${rec.entry_url}\n`;
    if (rec.context7_id) head += `> API docs (Context7): ${rec.context7_id}\n`;
    head += "\n";
    if (!section) return text(head + (await getEntryMarkdown(rec)));
    const sections = await getSections(rec);
    const hits = pickSections(sections, section);
    if (!hits.length) {
      return fail(`'${rec.name}' has no section matching '${section}'. Its sections: ${sections.map((s) => s.heading).join(" | ")}`);
    }
    return text(head + renderSections(hits));
  },
);

server.registerTool(
  "get_safety",
  {
    title: "Get a broker's safety posture",
    description:
      "Before connecting an agent to a real account: the guardrail fields (trading, paper mode, confirm step, auth, route), " +
      "their per-field notes, and the entry's Safety and Caveats sections. Where an entry has no dedicated Safety section, " +
      "returns Trading scope and Caveats instead and says so. Read-only: never contacts a broker.",
    inputSchema: z.object({ slug: z.string().describe("Entry slug, e.g. 'alpaca', 'kraken'") }),
    annotations: RO,
  },
  async ({ slug }) => {
    const { index } = await getIndex();
    const rec = findEntry(index.entries, slug);
    if (!rec) return fail(`No entry '${slug}'. Close matches: ${closeMatches(slug, index.entries).join(", ")}`);
    const sections = await getSections(rec);
    const safety = pickSections(sections, "safety");
    const caveats = pickSections(sections, "caveats");
    const fields = ["trading", "trading_via", "server_type", "paper_mode", "confirm_step", "auth"];
    const out = [
      `> ${rec.name}: ${freshness(rec)}. Source of record: ${rec.entry_url}`,
      "",
      "Guardrail fields:",
      ...fields.map((f) => `- ${f}: ${rec[f]}${rec.notes?.[f] ? `  (${rec.notes[f]})` : ""}`),
      "",
    ];
    let body;
    if (safety.length) body = [...safety, ...caveats];
    else {
      out.push("This entry has no dedicated Safety section. Its guardrail details are in Trading scope and Caveats, below.", "");
      body = [...pickSections(sections, "scope"), ...caveats];
    }
    out.push(renderSections(body));
    if (rec.trading !== "false") {
      out.push("", "This is a summary of a hand-checked entry, not a guarantee. Confirm paper vs live on the broker's own docs before the first order.");
    }
    return text(out.join("\n"));
  },
);

server.registerTool(
  "compare_brokers",
  {
    title: "Compare brokers side by side",
    description: "Side-by-side table of the directory fields (trading, route, paper mode, confirm step, auth, assets, verified date) for 2 to 10 entries, plus each entry's per-field notes.",
    inputSchema: z.object({ slugs: z.array(z.string()).min(1).max(10).describe("Entry slugs, e.g. ['alpaca','tradier','public']") }),
    annotations: RO,
  },
  async ({ slugs }) => {
    const { index } = await getIndex();
    const found = [], missing = [];
    for (const s of slugs) {
      const r = findEntry(index.entries, s);
      if (r) found.push(r);
      else missing.push(`'${s}' (close: ${closeMatches(s, index.entries, 3).join(", ")})`);
    }
    if (!found.length) return fail(`None of those slugs exist: ${missing.join("; ")}`);
    const fields = ["status", "trading", "trading_via", "server_type", "paper_mode", "confirm_step", "auth", "asset_classes", "region", "context7_id", "last_verified"];
    const cell = (v) => String(Array.isArray(v) ? v.join(", ") || "-" : v ?? "-").replace(/\|/g, "\\|");
    const lines = [
      `| field | ${found.map((r) => cell(r.name)).join(" | ")} |`,
      `|---|${found.map(() => "---").join("|")}|`,
      ...fields.map((f) => `| ${f} | ${found.map((r) => cell(f === "last_verified" ? `${r.last_verified}${r.stale ? " (STALE)" : ""}` : r[f])).join(" | ")} |`),
    ];
    const notes = found.map((r) => `- ${r.name}: ${freshness(r)}. ${r.entry_url}`);
    let out = lines.join("\n") + "\n\nFreshness:\n" + notes.join("\n");
    const fieldNotes = found.filter((r) => Object.keys(r.notes ?? {}).length).map((r) => `${r.name}:\n${notesLines(r).join("\n")}`);
    if (fieldNotes.length) out += "\n\nField notes (nuance the table cannot show):\n" + fieldNotes.join("\n");
    if (missing.length) out += `\n\nNot found: ${missing.join("; ")}`;
    out += "\n\nThese are summaries. Read each entry's Safety and Caveats sections (get_broker) before connecting an account.";
    return text(out);
  },
);

await server.connect(new StdioServerTransport());
