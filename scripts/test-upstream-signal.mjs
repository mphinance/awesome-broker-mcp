// node --test scripts/test-upstream-signal.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { signalHash, pathsHash, contentChanged, alreadyDead, reportPush, reportAppeared, reportGone } from "./lib/upstream.mjs";

const page = (body) => `<html><head><script>var n="abc"</script></head><body>${body}</body></html>`;
const base = page("<nav>Home</nav><p>Orders placed through the MCP server need your approval in the app.</p><footer>Copyright 2026 Example Inc</footer>");

test("chrome, counter and footer edits are ignored", () => {
  const next = page("<nav>Home Careers</nav><p>Orders placed through the MCP server need your approval in the app.</p><footer>Copyright 2027 Example Inc. Cookie settings</footer><p>Join 12,000 happy customers today</p>");
  assert.equal(signalHash(next), signalHash(base));
});

test("a changed guardrail sentence is caught", () => {
  const next = page("<p>Orders placed through the MCP server execute immediately, no approval needed.</p>");
  assert.notEqual(signalHash(next), signalHash(base));
});

test("a new paper-trading sentence is caught", () => {
  const next = base.replace("</body>", "<p>You can now use paper trading with the server.</p></body>");
  assert.notEqual(signalHash(next), signalHash(base));
});

test("a new order tool name is caught even as a short table cell", () => {
  const next = base.replace("</body>", "<table><tr><td>place_option_order</td></tr></table></body>");
  assert.notEqual(signalHash(next), signalHash(base));
});

test("markdown docs: unrelated edits ignored, reordering ignored", () => {
  const a = "# Docs\n- Set read-only mode with a flag.\n- Candles return OHLC data.\n- Sandbox keys are separate.\n";
  const b = "# Docs\n- Sandbox keys are separate.\n- Set read-only mode with a flag.\n- Candles now return volume too.\n";
  assert.equal(signalHash(a), signalHash(b));
});

test("openapi: description edits ignored, a new path is caught", () => {
  const a = { paths: { "/orders": { get: { description: "x" } } } };
  const b = { paths: { "/orders": { get: { description: "y" } } } };
  const c = { paths: { "/orders": { get: {}, post: {} } } };
  assert.equal(pathsHash(a), pathsHash(b));
  assert.notEqual(pathsHash(a), pathsHash(c));
});

test("contentChanged: signal wins over raw hash, old snapshots fall back", () => {
  assert.equal(contentChanged({ sig: "1", hash: "a" }, { sig: "1", hash: "b" }), false);
  assert.equal(contentChanged({ sig: "1", hash: "a" }, { sig: "2", hash: "a" }), true);
  assert.equal(contentChanged({ hash: "a", bytes: 1 }, { hash: "b", bytes: 2 }), true);
  assert.equal(contentChanged({ hash: "a", bytes: 1 }, { hash: "b", bytes: 1 }), false);
});

test("a link already dead in the snapshot is not news", () => {
  assert.equal(alreadyDead({ alive: false, status: 404 }), true);
  assert.equal(alreadyDead({ status: 410 }), true);
  assert.equal(alreadyDead({ alive: true, status: 401 }), false);
  assert.equal(alreadyDead(undefined), false);
});

test("pushes matter only for repos that never publish releases", () => {
  assert.equal(reportPush({ tag: null, pushed: "b" }, { pushed: "a" }), true);
  assert.equal(reportPush({ tag: "v1", pushed: "b" }, { pushed: "a" }), false);
  assert.equal(reportPush({ tag: null, pushed: "a" }, { pushed: "a" }), false);
});

test("a URL we only just started citing is not a new surface", () => {
  assert.equal(reportAppeared(undefined), false);
  assert.equal(reportAppeared({ status: 404 }), true);
});

test("a vanished llms.txt changes no claim; a vanished API spec might", () => {
  assert.equal(reportGone("llms"), false);
  assert.equal(reportGone("openapi"), true);
});
