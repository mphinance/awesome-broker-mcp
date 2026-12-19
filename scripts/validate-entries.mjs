#!/usr/bin/env node
// Validates every entry's frontmatter against the schema in contributing.md.
//
// The frontmatter is now machine-read (index.json, the site, the MCP server), so a typo
// in an enum is a wrong answer handed to someone's agent, not a cosmetic slip.
//
//   node scripts/validate-entries.mjs     # exit 1 on any error

import { loadEntries, splitSections, ENUMS, ASSET_CLASSES, REQUIRED, CONTEXT7_ID, ORDER_BOOLEANS, ORDER_VALUES, CONFIDENCE } from "./lib/entries.mjs";

const errors = [];
const entries = loadEntries();

for (const e of entries) {
  const err = (msg) => errors.push(`${e.path}: ${msg}`);
  const d = e.data;
  if (!d) { err("no frontmatter block"); continue; }

  for (const k of REQUIRED) {
    if (d[k] === undefined || d[k] === "") err(`missing '${k}'`);
  }

  for (const [k, allowed] of Object.entries(ENUMS)) {
    if (d[k] === undefined) continue;
    if (Array.isArray(d[k]) || !allowed.includes(d[k])) {
      err(`${k} '${d[k]}' not in ${allowed.join(" | ")}`);
    }
  }

  if (d.asset_classes !== undefined) {
    if (!Array.isArray(d.asset_classes)) err(`asset_classes must be a [list], got '${d.asset_classes}'`);
    else for (const a of d.asset_classes) if (!ASSET_CLASSES.includes(a)) err(`asset_classes: '${a}' not in ${ASSET_CLASSES.join(", ")}`);
  }

  if (d.last_verified !== undefined && d.last_verified !== "pending") {
    const ok = /^\d{4}-\d{2}-\d{2}$/.test(d.last_verified) && !Number.isNaN(new Date(`${d.last_verified}T00:00:00Z`).getTime());
    if (!ok) err(`last_verified '${d.last_verified}' is not YYYY-MM-DD (or 'pending')`);
  }

  if (d.context7_id !== undefined && !CONTEXT7_ID.test(d.context7_id)) {
    err(`context7_id '${d.context7_id}' is not a Context7 library ID like /org/project`);
  }

  for (const k of ORDER_BOOLEANS) {
    if (d[k] === undefined) continue;
    if (Array.isArray(d[k]) || !ORDER_VALUES.includes(d[k])) err(`${k} '${d[k]}' not in ${ORDER_VALUES.join(" | ")}`);
  }

  if (d.order_tools !== undefined) {
    if (!Array.isArray(d.order_tools)) err(`order_tools must be a [list] (use [] for none), got '${d.order_tools}'`);
    else {
      for (const t of d.order_tools) if (!/^[A-Za-z][A-Za-z0-9_-]*$/.test(t)) err(`order_tools: '${t}' is not a bare tool name`);
      if (new Set(d.order_tools).size !== d.order_tools.length) err("order_tools has a duplicate name");
    }
  }

  if (d.confidence !== undefined && (Array.isArray(d.confidence) || !CONFIDENCE.includes(d.confidence))) {
    err(`confidence '${d.confidence}' not in ${CONFIDENCE.join(" | ")}`);
  }

  // has_safety must match the headings, so a consumer can trust it without reading the body.
  if (d.has_safety !== undefined) {
    if (!["true", "false"].includes(d.has_safety)) err(`has_safety '${d.has_safety}' not in true | false`);
    else {
      const actual = splitSections(e.body).some((s) => /^safety/i.test(s.heading));
      if ((d.has_safety === "true") !== actual) err(`has_safety '${d.has_safety}' but ${actual ? "an" : "no"} '## Safety' section ${actual ? "exists" : "is present"}`);
    }
  }

  // trading: false <=> trading_via: none <=> confirm_step: n/a
  const notTrading = d.trading === "false";
  if (notTrading !== (d.trading_via === "none")) err(`trading '${d.trading}' but trading_via '${d.trading_via}' (none iff trading: false)`);
  if (notTrading !== (d.confirm_step === "n/a")) err(`trading '${d.trading}' but confirm_step '${d.confirm_step}' (n/a iff trading: false)`);
  if (d.status === "none" && d.trading !== "false") err(`status none but trading '${d.trading}'`);
}

const n = entries.length;
if (errors.length) {
  console.error(`validate-entries: ${errors.length} error(s) across ${n} entries\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`validate-entries: ${n} entries OK`);
