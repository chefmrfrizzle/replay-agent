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

test("synthetic memory covers each demonstrated failure class", () => {
  const data = JSON.parse(fs.readFileSync("data/synthetic-memory.json", "utf8"));
  const classes = new Set(data.records.map((record) => record.task_class));
  assert.ok(classes.has("schema_migration"));
  assert.ok(classes.has("authorization_refactor"));
  assert.ok(classes.has("retry_policy"));
});
