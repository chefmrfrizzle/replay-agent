import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("synthetic memory is explicitly synthetic", () => {
  const data = JSON.parse(fs.readFileSync("data/synthetic-memory.json", "utf8"));
  assert.equal(data.synthetic, true);
  assert.equal(data.contains_real_incidents, false);
});

test("benchmark contains near-match and unrelated cases", () => {
  const data = JSON.parse(fs.readFileSync("data/benchmark.json", "utf8"));
  assert.equal(data.synthetic, true);
  assert.ok(data.tasks.some((t) => t.near_match));
  assert.ok(data.tasks.some((t) => t.class.startsWith("unrelated_")));
});
