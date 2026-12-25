import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("server.json matches Official MCP Registry remote streamable-http format", () => {
  const s = JSON.parse(readFileSync(new URL("../server.json", import.meta.url), "utf8"));
  assert.equal(s.name, "io.github.FOBRYN/solana-rugcheck-mcp");
  assert.ok(s.description.length <= 100);
  assert.equal(s.remotes[0].type, "streamable-http");
  assert.equal(s.remotes[0].url, "https://chainlens-web.dlagdhi.workers.dev/mcp/solana");
});
