import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const DOCS = join(ROOT, "docs");

function read(p) {
  return readFileSync(p, "utf8");
}

function wordsOf(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function listDocs() {
  return readdirSync(DOCS).filter((f) => f.endsWith(".md")).sort();
}

function allDocText() {
  return listDocs().map((f) => read(join(DOCS, f))).join("\n");
}

test("docs folder exists and contains at least 3 markdown docs", () => {
  assert.ok(statSync(DOCS).isDirectory());
  assert.ok(listDocs().length >= 3, `expected >= 3 docs, found ${listDocs().length}`);
});

test("docs contain at least 3000 words total", () => {
  const count = wordsOf(allDocText());
  assert.ok(count >= 3000, `expected >= 3000 words, found ${count}`);
});

test("every local link in docs resolves to an existing file", () => {
  const linkRe = /\[([^\]]*)\]\(([^)]+)\)/g;
  let text;
  let match;
  for (const doc of listDocs()) {
    text = read(join(DOCS, doc));
    linkRe.lastIndex = 0;
    while ((match = linkRe.exec(text)) !== null) {
      const target = match[2];
      if (target.startsWith("http")) continue; // external link, skip
      const resolved = join(DOCS, target);
      assert.ok(
        statSync(resolved, { throwIfNoEntry: false })?.isFile(),
        `broken link in ${doc}: ${target}`
      );
    }
  }
});

test("README exists with a Usage section and copy-paste commands", () => {
  const readme = read(join(ROOT, "README.md"));
  assert.ok(/^## Usage/m.test(readme), "README missing Usage section");
  assert.ok(/```[\s\S]*?```/.test(readme), "README missing code block commands");
  assert.ok(/Asdale Dynamics, LLC/.test(readme), "README missing Asdale Dynamics credit");
});

test("LICENSE exists with exact copyright line", () => {
  const license = read(join(ROOT, "LICENSE"));
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"), "LICENSE missing exact copyright line");
});

test("site index.html exists with local links to docs", () => {
  const index = read(join(ROOT, "site", "index.html"));
  assert.ok(/href="0[1-4]-/.test(index), "index.html missing links to doc pages");
  assert.ok(/Asdale Dynamics, LLC/.test(index), "site missing Asdale Dynamics credit");
});

test("no stubs, TODOs, or placeholder content in docs or README", () => {
  const markers = /TODO|FIXME|STUB|placeholder|lorem ipsum|XXX/gi;
  for (const doc of listDocs()) {
    assert.ok(!markers.test(read(join(DOCS, doc))), `placeholder marker in ${doc}`);
  }
  assert.ok(!markers.test(read(join(ROOT, "README.md"))), "placeholder marker in README");
});
