// Shared, dependency-free reader for entry files in brokers/ and aggregators/.
//
// The frontmatter we control is flat: `key: value  # comment`, with `[a, b]` arrays.
// Not YAML on purpose: no dependency, and anything fancier than this is a smell in an
// entry's frontmatter anyway (nuance belongs in the trailing comment or the prose).

import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const DIRS = { brokers: "broker", aggregators: "aggregator" };

// Strip a trailing `# comment` (a `#` preceded by whitespace, or at the start).
function stripComment(raw) {
  const m = raw.match(/(^|\s)#/);
  return (m ? raw.slice(0, m.index + m[1].length) : raw).trim();
}

function parseValue(v) {
  if (/^\[.*\]$/.test(v)) {
    return v
      .slice(1, -1)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return v;
}

// Returns { data, comments, body } or null if there is no frontmatter block.
export function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return null;
  const data = {};
  const comments = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
    if (!kv) continue;
    const [, key, rest] = kv;
    const value = stripComment(rest);
    const c = rest.slice(value.length).match(/#\s?(.*)$/);
    data[key] = parseValue(value);
    if (c && c[1].trim()) comments[key] = c[1].trim();
  }
  return { data, comments, body: text.slice(m[0].length) };
}

// All entry files, sorted by kind then slug.
export function listEntryFiles(root = ROOT) {
  const out = [];
  for (const [dir, kind] of Object.entries(DIRS)) {
    const abs = join(root, dir);
    if (!existsSync(abs)) continue;
    for (const f of readdirSync(abs).sort()) {
      if (!f.endsWith(".md") || f === "readme.md" || f.startsWith("_")) continue;
      out.push({ kind, dir, file: f, slug: f.replace(/\.md$/, ""), path: `${dir}/${f}`, abs: join(abs, f) });
    }
  }
  return out;
}

// Parsed entries: [{ kind, slug, path, abs, text, data, comments, body }]
export function loadEntries(root = ROOT) {
  return listEntryFiles(root).map((e) => {
    const text = readFileSync(e.abs, "utf8");
    const fm = parseFrontmatter(text);
    return { ...e, text, data: fm?.data ?? null, comments: fm?.comments ?? {}, body: fm?.body ?? text };
  });
}

export function daysSince(dateStr, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr))) return null;
  const when = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(when.getTime())) return null;
  return Math.floor((now - when) / 86400000);
}

export const STALE_DAYS = 90;

// Split an entry body into its `## ` sections, in order. Text before the first `## `
// (the `# Title` line) is dropped. `###` and deeper stay inside their parent section.
export function splitSections(body) {
  const out = [];
  let cur = null;
  for (const line of String(body).split(/\r?\n/)) {
    const h = line.match(/^##\s+(.*?)\s*$/);
    if (h && !line.startsWith("###")) {
      cur = { heading: h[1], lines: [] };
      out.push(cur);
    } else if (cur) cur.lines.push(line);
  }
  return out.map((s) => ({ heading: s.heading, text: s.lines.join("\n").trim() }));
}

// Canonical section names an agent can ask for, mapped to the heading prefix they match.
// Several headings can match one name ("Safety / guardrails (official server)").
export const SECTION_ALIASES = {
  overview: "overview",
  connect: "how to connect",
  scope: "trading scope",
  safety: "safety",
  caveats: "caveats",
  sources: "sources",
};

// Sections whose heading starts with the alias target, or contains the free text given.
export function pickSections(sections, name) {
  const want = String(name).trim().toLowerCase();
  const prefix = SECTION_ALIASES[want];
  return sections.filter((s) => {
    const h = s.heading.toLowerCase();
    return prefix ? h.startsWith(prefix) : h.includes(want);
  });
}

// The order-mechanics fields: yes | no | partial | unknown. `unknown` means the entry does not say.
export const ORDER_BOOLEANS = [
  "bracket_orders", "oco_close", "cancel_replace", "close_position", "trailing_stop", "extended_hours",
];
export const ORDER_VALUES = ["yes", "no", "partial", "unknown"];
export const CONFIDENCE = ["high", "medium", "low"];

// The enum fields whose trailing `# comment` carries nuance an agent must not lose
// (e.g. `paper_mode: default  # local server; hosted picks live or paper by endpoint`).
export const NOTE_FIELDS = [
  "status", "trading", "server_type", "trading_via", "paper_mode", "confirm_step", "auth", "asset_classes",
  ...ORDER_BOOLEANS, "order_tools", "has_safety",
];

export const CONTEXT7_ID = /^\/[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)?$/;

export const DEFAULT_REPO = "mphinance/awesome-broker-mcp";
export const DEFAULT_SITE_URL = "https://mphinance.github.io/awesome-broker-mcp";

// The index.json record for one parsed entry. Shared by build-site and the MCP server's
// local fallback so both describe an entry identically.
export function toIndexRecord(e, { repo = DEFAULT_REPO, branch = "main", siteUrl = DEFAULT_SITE_URL, now = new Date() } = {}) {
  const d = e.data;
  const days = daysSince(d.last_verified, now);
  const notes = {};
  for (const k of NOTE_FIELDS) if (e.comments?.[k]) notes[k] = e.comments[k];
  return {
    slug: e.slug,
    kind: e.kind,
    name: d.name,
    region: d.region,
    status: d.status,
    trading: d.trading,
    trading_via: d.trading_via,
    server_type: d.server_type,
    paper_mode: d.paper_mode,
    confirm_step: d.confirm_step,
    auth: d.auth,
    asset_classes: Array.isArray(d.asset_classes) ? d.asset_classes : [],
    source_url: d.source_url,
    last_verified: d.last_verified,
    days_since_verified: days,
    stale: days === null ? true : days > STALE_DAYS,
    confidence: d.confidence ?? null,
    bracket_orders: d.bracket_orders ?? "unknown",
    oco_close: d.oco_close ?? "unknown",
    cancel_replace: d.cancel_replace ?? "unknown",
    close_position: d.close_position ?? "unknown",
    trailing_stop: d.trailing_stop ?? "unknown",
    extended_hours: d.extended_hours ?? "unknown",
    order_tools: Array.isArray(d.order_tools) ? d.order_tools : [],
    has_safety: d.has_safety === "true",
    notes,
    context7_id: d.context7_id || null,
    sections: splitSections(e.body ?? "").map((s) => s.heading),
    entry_url: `https://github.com/${repo}/blob/${branch}/${e.path}`,
    raw_url: `https://raw.githubusercontent.com/${repo}/${branch}/${e.path}`,
    site_entry_url: `${siteUrl}/entries/${e.slug}.md`,
  };
}

export const ENUMS = {
  status: ["official", "community", "aggregator-only", "none", "official + community"],
  trading: ["true", "false", "draft-only"],
  server_type: ["remote", "local", "remote + local", "n/a", "unknown"],
  trading_via: ["official", "community", "aggregator", "none"],
  paper_mode: ["default", "available", "none", "unknown"],
  confirm_step: ["human-in-app", "tool-flow", "client-only", "n/a", "unknown"],
  auth: ["oauth", "api-key", "password", "none", "unknown"],
};

export const ASSET_CLASSES = [
  "stocks", "etfs", "options", "futures", "crypto", "forex", "cfds", "bonds", "funds", "prediction-markets",
];

export const REQUIRED = [
  "name", "region", "status", "trading", "server_type",
  "trading_via", "paper_mode", "confirm_step", "auth", "asset_classes",
  "source_url", "last_verified",
  ...ORDER_BOOLEANS, "order_tools", "has_safety",
];
