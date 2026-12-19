#!/usr/bin/env node
// Builds the static GitHub Pages site into site/ (gitignored) from entry frontmatter.
//
//   node scripts/build-site.mjs            # writes site/
//
// Output: index.json (the machine-readable index), entries/<slug>.md (verbatim copies),
// llms.txt (llmstxt.org), index.html (filterable table, no external requests), .nojekyll.

import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { ROOT, loadEntries, toIndexRecord, STALE_DAYS } from "./lib/entries.mjs";

const REPO = process.env.GITHUB_REPOSITORY || "mphinance/awesome-broker-mcp";
const BRANCH = process.env.SITE_BRANCH || "main";
const [OWNER, NAME] = REPO.split("/");
const SITE_URL = process.env.SITE_URL || `https://${OWNER.toLowerCase()}.github.io/${NAME}`;
const OUT = join(ROOT, "site");

const now = new Date();
const entries = loadEntries().filter((e) => e.data);

const index = {
  generated_at: now.toISOString(),
  source_repo: `https://github.com/${REPO}`,
  site_url: SITE_URL,
  stale_after_days: STALE_DAYS,
  count: entries.length,
  entries: entries.map((e) => toIndexRecord(e, { repo: REPO, branch: BRANCH, siteUrl: SITE_URL, now })),
};

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, "entries"), { recursive: true });

writeFileSync(join(OUT, "index.json"), JSON.stringify(index, null, 2) + "\n");
for (const e of entries) writeFileSync(join(OUT, "entries", `${e.slug}.md`), e.text);
writeFileSync(join(OUT, ".nojekyll"), "");

// ---- llms.txt -------------------------------------------------------------
function oneLine(x) {
  const trades =
    x.trading === "false" ? "read-only, no order placement"
    : x.trading === "draft-only" ? `drafts orders via ${x.trading_via} route, a human submits`
    : `trades via ${x.trading_via} route`;
  const parts = [`${x.status}`, trades, `server ${x.server_type}`];
  if (x.trading !== "false") parts.push(`paper ${x.paper_mode}`, `confirm ${x.confirm_step}`);
  parts.push(`auth ${x.auth}`);
  if (x.asset_classes.length) parts.push(x.asset_classes.join("/"));
  parts.push(`region ${x.region}`, `verified ${x.last_verified}${x.stale ? " (STALE)" : ""}`);
  return parts.join("; ");
}

const llms = [
  "# Awesome Broker MCP",
  "",
  "> A hand-verified directory of broker MCP servers: which brokers, exchanges and aggregators an AI agent can actually read from or trade through, with paper-mode, confirmation-step and auth details per entry. Every entry carries the date it was last checked against the primary source.",
  "",
  `Machine-readable index: ${SITE_URL}/index.json. Each entry below links to its full markdown. Entries older than ${STALE_DAYS} days are marked STALE; re-check the source before relying on them. Fields: trading (true | false | draft-only), trading_via (official | community | aggregator | none), paper_mode (default | available | none | unknown), confirm_step (human-in-app | tool-flow | client-only | n/a | unknown), auth (oauth | api-key | password | none | unknown). Order mechanics (yes | no | partial | unknown; unknown means the entry does not say): bracket_orders, oco_close, cancel_replace, close_position, trailing_stop, extended_hours, plus order_tools (tool names the entry states) and has_safety (false means the entry has no Safety section; read Caveats). confidence (high | medium | low | null) is how sure the checker was.`,
  "",
];
const section = (title, list) => {
  llms.push(`## ${title}`, "");
  for (const x of list) llms.push(`- [${x.name}](${x.site_entry_url}): ${oneLine(x)}`);
  llms.push("");
};
const B = index.entries.filter((x) => x.kind === "broker");
const A = index.entries.filter((x) => x.kind === "aggregator");
section("Brokers that can trade", B.filter((x) => x.trading !== "false"));
section("Brokers with read-only or no MCP route", B.filter((x) => x.trading === "false"));
section("Aggregators and platforms", A);
llms.push(
  "## Optional", "",
  `- [Source repository](https://github.com/${REPO}): contributing guide, schema and history`,
  `- [Full index JSON](${SITE_URL}/index.json): every field for every entry`,
  "",
);
writeFileSync(join(OUT, "llms.txt"), llms.join("\n"));

// ---- index.html -----------------------------------------------------------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Inline the data so the page works with zero requests (and from file://).
const inlineData = JSON.stringify(index).replace(/</g, "\\u003c");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Awesome Broker MCP: which brokers can your AI trade through?</title>
<meta name="description" content="Hand-verified directory of ${index.count} broker MCP servers with trading scope, paper mode, confirmation step and last-verified dates.">
<style>
:root{--bg:#fff;--fg:#1b1f24;--mute:#5b6570;--line:#d8dee4;--head:#f3f5f7;--accent:#0b6bcb;--ok:#1a7f37;--warn:#9a6700;--bad:#cf222e;--chip:#eef1f4}
@media (prefers-color-scheme: dark){:root{--bg:#0d1117;--fg:#e6edf3;--mute:#8d96a0;--line:#30363d;--head:#161b22;--accent:#4493f8;--ok:#3fb950;--warn:#d29922;--bad:#f85149;--chip:#21262d}}
*{box-sizing:border-box}
body{margin:0;font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--fg)}
main{max-width:1280px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:1.6rem;margin:.2em 0}
a{color:var(--accent)}
.lede{color:var(--mute);margin:.2em 0 1em}
details.help{border:1px solid var(--line);border-radius:8px;padding:8px 12px;margin:0 0 14px;background:var(--head)}
details.help summary{cursor:pointer;font-weight:600}
details.help dl{margin:.5em 0 0}
details.help dt{font-weight:600;margin-top:.4em}
details.help dd{margin:0 0 0 1em;color:var(--mute)}
.filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:10px}
.filters label{display:flex;flex-direction:column;font-size:.8rem;color:var(--mute)}
.filters select,.filters input{font:inherit;padding:6px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--fg)}
.count{font-size:.9rem;color:var(--mute);margin:6px 0}
.wrap{overflow-x:auto;border:1px solid var(--line);border-radius:8px}
table{border-collapse:collapse;width:100%;font-size:.88rem}
th,td{padding:7px 9px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top;white-space:nowrap}
td.wrapok{white-space:normal;min-width:140px}
th{background:var(--head);position:sticky;top:0;cursor:pointer;user-select:none}
th[aria-sort=ascending]::after{content:" \\2191"}
th[aria-sort=descending]::after{content:" \\2193"}
tr:hover td{background:var(--head)}
.chip{display:inline-block;background:var(--chip);border-radius:10px;padding:0 7px;margin:1px 2px 1px 0;font-size:.78rem}
.yes{color:var(--ok);font-weight:600}.no{color:var(--mute)}.draft{color:var(--warn);font-weight:600}
.stale{color:var(--bad);font-weight:600}
footer{margin-top:24px;color:var(--mute);font-size:.85rem}
code{background:var(--chip);padding:1px 4px;border-radius:4px}
</style>
</head>
<body>
<main>
<h1>Awesome Broker MCP</h1>
<p class="lede">Which brokers can an AI agent actually trade through? ${index.count} entries, each checked by hand against the broker's own docs or the server's own repo. Data from <a href="${esc(index.source_repo)}">${esc(REPO)}</a>, built ${esc(index.generated_at.slice(0, 10))}. Also as <a href="index.json">index.json</a> and <a href="llms.txt">llms.txt</a>.</p>
<details class="help"><summary>What the columns mean (and why dates matter)</summary>
<dl>
<dt>Trades</dt><dd><b>yes</b>: the MCP server can place a real order. <b>draft</b>: it builds an order and a human submits it in the broker's own app. <b>no</b>: read-only or nothing exists.</dd>
<dt>Via</dt><dd>Which kind of route can place the order: <b>official</b> (first-party server), <b>community</b> (third-party code, you are trusting a stranger with credentials), <b>aggregator</b> (SnapTrade and similar), <b>none</b>.</dd>
<dt>Paper</dt><dd><b>default</b>: starts in paper/sandbox unless you opt into live. <b>available</b>: paper exists but you must choose it. <b>none</b>: live only. <b>unknown</b>: the entry does not say.</dd>
<dt>Confirm</dt><dd>What stands between the model's tool call and a live order, enforced by the server or broker: <b>human-in-app</b> (a person approves in the broker's UI), <b>tool-flow</b> (server-enforced preview or confirm step), <b>client-only</b> (only your MCP client's approval prompt), <b>n/a</b>, <b>unknown</b>.</dd>
<dt>Auth</dt><dd>oauth, api-key (keys or tokens you paste), password (your broker login replayed through a private API), none.</dd>
<dt>Verified</dt><dd>The date someone last opened the primary source. Entries older than ${STALE_DAYS} days are marked <span class="stale">stale</span>: this space moves fast, so re-check before you connect real money. Click a row's name for the full entry, including caveats.</dd>
</dl></details>
<div class="filters">
<label>Search name / region<input id="q" type="search" placeholder="e.g. India, crypto, IBKR"></label>
<label>Trades<select id="f-trading"><option value="">any</option><option value="yes">yes or draft</option><option value="true">yes only</option><option value="draft-only">draft only</option><option value="false">no</option></select></label>
<label>Via<select id="f-trading_via"><option value="">any</option><option>official</option><option>community</option><option>aggregator</option><option>none</option></select></label>
<label>Paper mode<select id="f-paper_mode"><option value="">any</option><option>default</option><option>available</option><option>none</option><option>unknown</option></select></label>
<label>Confirm step<select id="f-confirm_step"><option value="">any</option><option>human-in-app</option><option>tool-flow</option><option>client-only</option><option>n/a</option><option>unknown</option></select></label>
<label>Asset class<select id="f-asset"><option value="">any</option></select></label>
<label>Kind<select id="f-kind"><option value="">any</option><option value="broker">broker</option><option value="aggregator">aggregator</option></select></label>
<label>Freshness<select id="f-stale"><option value="">any</option><option value="fresh">fresh only</option><option value="stale">stale only</option></select></label>
</div>
<div class="count" id="count"></div>
<div class="wrap"><table id="t"><thead><tr>
<th data-k="name">Name</th><th data-k="region">Region</th><th data-k="status">Status</th><th data-k="trading">Trades</th><th data-k="trading_via">Via</th><th data-k="paper_mode">Paper</th><th data-k="confirm_step">Confirm</th><th data-k="auth">Auth</th><th data-k="server_type">Server</th><th data-k="asset_classes">Assets</th><th data-k="last_verified">Verified</th>
</tr></thead><tbody></tbody></table></div>
<footer>Not investment advice. Nothing here calls a broker API. Corrections welcome: <a href="${esc(index.source_repo)}/blob/main/contributing.md">contributing guide</a>. Query it from your agent: <code>claude mcp add broker-directory -- npx -y github:${esc(REPO)}</code></footer>
</main>
<script id="data" type="application/json">${inlineData}</script>
<script>
(function(){
var data=JSON.parse(document.getElementById('data').textContent);
var rows=data.entries, sortKey='name', sortDir=1;
var $=function(id){return document.getElementById(id)};
var assets={};rows.forEach(function(r){r.asset_classes.forEach(function(a){assets[a]=1})});
Object.keys(assets).sort().forEach(function(a){var o=document.createElement('option');o.textContent=a;$('f-asset').appendChild(o)});
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function trades(t){return t==='true'?'<span class="yes">yes</span>':t==='draft-only'?'<span class="draft">draft</span>':'<span class="no">no</span>'}
function val(r,k){var v=r[k];return Array.isArray(v)?v.join(','):String(v==null?'':v).toLowerCase()}
function render(){
 var q=$('q').value.trim().toLowerCase(),ft=$('f-trading').value,fa=$('f-asset').value,fk=$('f-kind').value,fs=$('f-stale').value;
 var sel={trading_via:$('f-trading_via').value,paper_mode:$('f-paper_mode').value,confirm_step:$('f-confirm_step').value};
 var out=rows.filter(function(r){
  if(q&&(r.name+' '+r.region+' '+r.slug+' '+r.asset_classes.join(' ')).toLowerCase().indexOf(q)<0)return false;
  if(ft==='yes'&&r.trading==='false')return false;
  if(ft&&ft!=='yes'&&r.trading!==ft)return false;
  for(var k in sel)if(sel[k]&&r[k]!==sel[k])return false;
  if(fa&&r.asset_classes.indexOf(fa)<0)return false;
  if(fk&&r.kind!==fk)return false;
  if(fs==='fresh'&&r.stale)return false;if(fs==='stale'&&!r.stale)return false;
  return true;
 }).sort(function(a,b){var x=val(a,sortKey),y=val(b,sortKey);return x<y?-sortDir:x>y?sortDir:0});
 $('t').tBodies[0].innerHTML=out.map(function(r){
  return '<tr><td><a href="'+esc(r.entry_url)+'">'+esc(r.name)+'</a>'+(r.kind==='aggregator'?' <span class="chip">aggregator</span>':'')+'</td>'+
  '<td class="wrapok">'+esc(r.region)+'</td><td>'+esc(r.status)+'</td><td>'+trades(r.trading)+'</td><td>'+esc(r.trading_via)+'</td>'+
  '<td>'+esc(r.paper_mode)+'</td><td>'+esc(r.confirm_step)+'</td><td>'+esc(r.auth)+'</td><td>'+esc(r.server_type)+'</td>'+
  '<td class="wrapok">'+r.asset_classes.map(function(a){return '<span class="chip">'+esc(a)+'</span>'}).join('')+'</td>'+
  '<td>'+(r.stale?'<span class="stale" title="older than '+data.stale_after_days+' days">'+esc(r.last_verified)+' stale</span>':esc(r.last_verified))+'</td></tr>';
 }).join('');
 $('count').textContent=out.length+' of '+rows.length+' entries';
 document.querySelectorAll('th').forEach(function(th){th.setAttribute('aria-sort',th.dataset.k===sortKey?(sortDir>0?'ascending':'descending'):'none')});
}
document.querySelectorAll('th').forEach(function(th){th.addEventListener('click',function(){var k=th.dataset.k;if(sortKey===k)sortDir=-sortDir;else{sortKey=k;sortDir=1}render()})});
document.querySelectorAll('.filters input,.filters select').forEach(function(el){el.addEventListener('input',render)});
render();
})();
</script>
</body>
</html>
`;
writeFileSync(join(OUT, "index.html"), html);

console.log(`build-site: ${index.count} entries -> site/ (index.json, llms.txt, index.html, entries/)`);
