// Pure helpers for check-upstream.mjs: decide whether a change is worth a human's time.
//
// Hashing a whole page flags every footer edit. Instead, keep only the lines that could
// change a claim an entry makes (orders, confirm step, paper mode, MCP, auth) and hash those.
import { createHash } from "node:crypto";

const sha = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);

const TERMS = /\bMCP\b|paper[- ]?(trad|account|mode|money)|sandbox|demo[- ](account|mode|trading|environment)|confirm|approv|read[- ]only|\boauth\b|withdraw|agent(ic)?[- ]trad|(place|submit|cancel|modify|replace|preview)([_ -](an? |the |your )?)([a-z]+[_ -])?orders?\b|\borders?\b.{0,60}\b(place|submit|execut|cancel)/i;
// A bare tool name (place_option_order) counts even as a one-word table cell.
const TOOL = /\b[a-z]+(_[a-z]+)*_(order|orders|withdraw\w*|transfer\w*)\b/;

export function signalLines(body) {
  const text = String(body)
    .replace(/<(script|style|nav|footer|header)\b[\s\S]*?<\/\1>/gi, "\n")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/?(p|div|li|ul|ol|tr|td|th|table|h[1-6]|br|section|article|pre)\b[^>]*>/gi, "\n")
    .replace(/<[a-z\/!][^>]*>/gi, " ")
    .replace(/&[a-z#0-9]+;/gi, " ");
  const out = new Set();
  for (const raw of text.split(/\n|(?<=[.!?])\s+/)) {
    const line = raw.replace(/\s+/g, " ").trim().toLowerCase();
    if (!TOOL.test(line) && (line.split(" ").length < 5 || !TERMS.test(line))) continue;
    out.add(line.replace(/\d+/g, "#"));
  }
  return [...out].sort();
}

export const signalHash = (body) => sha(signalLines(body).join("\n"));

// OpenAPI: what matters is which operations exist, not how they are described.
export const pathsHash = (spec) =>
  sha(Object.entries(spec.paths || {}).flatMap(([p, ops]) => Object.keys(ops || {}).map((m) => `${m} ${p}`)).sort().join("\n"));

// Snapshots written before `sig` existed fall back to the whole-content hash.
export function contentChanged(old, cur) {
  if (old.sig !== undefined && cur.sig !== undefined) return old.sig !== cur.sig;
  return old.hash !== cur.hash && old.bytes !== cur.bytes;
}

// Already dead last time: the entry has had its chance to say so.
export const alreadyDead = (old) => !!old && (old.alive === false || old.status === 404 || old.status === 410);

export const reportPush = (repo, old) => !repo.tag && !!repo.pushed && repo.pushed !== old.pushed;

// No previous probe means an entry started citing the URL, not that the broker shipped it.
export const reportAppeared = (old) => old !== undefined;

// A removed docs index changes nothing an entry claims, and some hosts 404 it only for CI.
export const reportGone = (kind) => kind !== "llms";
