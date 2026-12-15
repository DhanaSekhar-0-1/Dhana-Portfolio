import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { projects } from "../src/data/projects.ts";
import { profile } from "../src/data/profile.ts";
test("project links and case studies", () => {
  assert.equal(new Set(projects.map((p) => p.repo)).size, 5);
  for (const p of projects) {
    assert.ok(p.flow.length && p.detail);
    for (const link of [p.demo, p.video, p.api].filter(Boolean))
      assert.equal(new URL(link).protocol, "https:");
  }
});
test("public assets", () => {
  assert.equal(
    readFileSync("public" + profile.resume)
      .subarray(0, 5)
      .toString(),
    "%PDF-",
  );
  for (const path of [
    "images/dhanush_pic.png",
    "images/forecast.jpg",
    "favicon.svg",
    "sitemap.xml",
  ])
    assert.ok(existsSync("public/" + path));
});
