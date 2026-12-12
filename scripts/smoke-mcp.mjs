#!/usr/bin/env node
// Smoke test for mcp/server.mjs over stdio, raw JSON-RPC (no client dependency).
//
//   python3 -m http.server 8765 -d site &      # after: node scripts/build-site.mjs
//   node scripts/smoke-mcp.mjs --index-url http://127.0.0.1:8765
//
// Exits 1 if initialize, tools/list or any tool call misbehaves.

import { spawn } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
// Optional: --index-url <base> (same as setting BROKER_MCP_INDEX_URL)
const flag = process.argv.indexOf("--index-url");
const env = { ...process.env };
if (flag !== -1) env.BROKER_MCP_INDEX_URL = process.argv[flag + 1];
const child = spawn(process.execPath, [join(ROOT, "mcp/server.mjs")], { stdio: ["pipe", "pipe", "inherit"], env });

let buf = "";
const waiting = new Map();
child.stdout.on("data", (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    if (!line) continue;
    const msg = JSON.parse(line);
    if (msg.id !== undefined && waiting.has(msg.id)) { waiting.get(msg.id)(msg); waiting.delete(msg.id); }
  }
});

let nextId = 1;
function rpc(method, params) {
  const id = nextId++;
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  return new Promise((res, rej) => {
    waiting.set(id, res);
    setTimeout(() => rej(new Error(`timeout waiting for ${method}`)), 20000);
  });
}

const fails = [];
const check = (cond, msg) => { console.log(`${cond ? "ok  " : "FAIL"} ${msg}`); if (!cond) fails.push(msg); };

try {
  const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "smoke", version: "0" } });
  check(!!init.result?.serverInfo, `initialize -> ${init.result?.serverInfo?.name} ${init.result?.serverInfo?.version} (protocol ${init.result?.protocolVersion})`);
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");

  const list = await rpc("tools/list", {});
  const names = (list.result?.tools ?? []).map((t) => t.name).sort();
  check(names.join(",") === "compare_brokers,get_broker,get_safety,search_brokers", `tools/list -> ${names.join(", ")}`);
  check((list.result?.tools ?? []).every((t) => t.annotations?.readOnlyHint === true), "every tool is readOnlyHint");

  const s = await rpc("tools/call", { name: "search_brokers", arguments: { trades: true, paper_mode: "default" } });
  const sr = JSON.parse(s.result?.content?.[0]?.text ?? "{}");
  check(!s.result?.isError && sr.count > 0, `search_brokers(trades, paper default) -> ${sr.count} hits from ${sr.data_source}: ${(sr.results ?? []).map((r) => r.slug).join(", ")}`);
  check((sr.results ?? []).every((r) => r.last_verified), "every search result carries last_verified");

  const g = await rpc("tools/call", { name: "get_broker", arguments: { slug: "interactive-brokers" } });
  const gt = g.result?.content?.[0]?.text ?? "";
  check(!g.result?.isError && /last verified \d{4}-\d{2}-\d{2}/.test(gt) && gt.includes("# Interactive Brokers"), "get_broker(interactive-brokers) -> freshness line + entry markdown");

  const bad = await rpc("tools/call", { name: "get_broker", arguments: { slug: "krakken" } });
  check(bad.result?.isError === true && /kraken/.test(bad.result?.content?.[0]?.text ?? ""), `get_broker(krakken) -> isError with close matches: ${bad.result?.content?.[0]?.text}`);

  const alp = (sr.results ?? []).find((r) => r.slug === "alpaca");
  check(!!alp?.notes?.paper_mode, `search_brokers carries field notes: alpaca paper_mode note = ${JSON.stringify(alp?.notes?.paper_mode)}`);

  const sec = await rpc("tools/call", { name: "get_broker", arguments: { slug: "alpaca", section: "connect" } });
  const st = sec.result?.content?.[0]?.text ?? "";
  check(!sec.result?.isError && st.includes("## How to connect") && !st.includes("## Caveats"), "get_broker(alpaca, section=connect) -> only that section");
  check(st.includes("API docs (Context7): /"), "get_broker header carries context7_id when set");

  const nosec = await rpc("tools/call", { name: "get_broker", arguments: { slug: "alpaca", section: "nonsense-heading" } });
  check(nosec.result?.isError === true && /Overview/.test(nosec.result?.content?.[0]?.text ?? ""), "get_broker(unknown section) -> isError listing headings");

  const sa = await rpc("tools/call", { name: "get_safety", arguments: { slug: "alpaca" } });
  const sat = sa.result?.content?.[0]?.text ?? "";
  check(!sa.result?.isError && sat.includes("Guardrail fields:") && sat.includes("## Safety") && sat.includes("## Caveats"), "get_safety(alpaca) -> fields + Safety + Caveats");

  const sk = await rpc("tools/call", { name: "get_safety", arguments: { slug: "kraken" } });
  const skt = sk.result?.content?.[0]?.text ?? "";
  check(!sk.result?.isError && skt.includes("no dedicated Safety section") && skt.includes("## Trading scope"), "get_safety(kraken, no Safety heading) -> falls back to Trading scope + Caveats, says so");

  const c = await rpc("tools/call", { name: "compare_brokers", arguments: { slugs: ["alpaca", "tradier", "public"] } });
  const ct = c.result?.content?.[0]?.text ?? "";
  check(!c.result?.isError && ct.includes("| confirm_step |") && ct.includes("Freshness:"), "compare_brokers(alpaca, tradier, public) -> table + freshness");
  check(ct.includes("Field notes"), "compare_brokers includes field notes");
  console.log("\n" + ct.split("\n").slice(0, 13).join("\n"));
} catch (e) {
  fails.push(e.message);
  console.error(e);
} finally {
  child.kill();
}
console.log(fails.length ? `\n${fails.length} smoke check(s) failed` : "\nMCP smoke test passed");
process.exit(fails.length ? 1 : 0);
