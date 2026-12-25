import assert from "node:assert/strict";
import test from "node:test";
import { caseStudies } from "../src/data/case-studies.ts";
import { projects } from "../src/data/projects.ts";
import { productionOrigin } from "../src/lib/site.ts";

test("diagrams have unique, connected nodes and valid directional edges", () => {
  for (const project of projects) {
    const graph = caseStudies[project.id]?.architecture;
    if (!graph) continue;
    assert.ok(graph.stages.length >= 2);
    const levels = new Map();
    graph.stages.forEach((stage, index) => {
      assert.ok(stage.length > 0);
      for (const node of stage) {
        assert.ok(!levels.has(node.id), node.id);
        assert.ok(node.description && node.title && node.technology);
        levels.set(node.id, index);
      }
    });
    const reached = new Set();
    for (const { from, to, action } of graph.connections) {
      assert.ok(levels.has(from) && levels.has(to) && action);
      assert.equal(levels.get(to), levels.get(from) + 1, "A connector must span adjacent stages");
      reached.add(from);
      reached.add(to);
    }
    assert.equal(reached.size, levels.size);
  }
});

test("engineering decisions cite a public revision or identify locally verified files", () => {
  for (const project of projects) {
    for (const decision of caseStudies[project.id]?.decisions ?? []) {
      assert.ok(decision.challenge && decision.approach && decision.reasoning && decision.tradeoff);
      if (decision.source) {
        assert.ok(decision.source.startsWith(project.source + "/blob/"));
        assert.match(decision.source, /\/blob\/[0-9a-f]{40}\//);
      } else {
        assert.ok(decision.files.length > 0);
        assert.ok(decision.files.every(file => /^src\/.+\.ts$/.test(file)));
      }
    }
  }
});

test("NEXUS documents V2 and labels V1 evidence", () => {
  const nexus = projects.find(project => project.id === "nexus");
  const stack = nexus.stackGroups.flatMap(group => group.items);
  for (const tech of ["PostgreSQL", "Neon", "Prisma", "Better Auth"]) assert.ok(stack.includes(tech));
  assert.ok(!stack.includes("SQLite"));
  assert.match(nexus.sourceLabel, /V1/);
  assert.match(nexus.screenshotsNote, /V1/);
  assert.equal(caseStudies.nexus.decisions.every(decision => decision.files && !decision.source), true);
});

test("only a configured production build can emit the canonical origin", t => {
  const keys = ["NODE_ENV", "VERCEL_ENV", "SITE_URL"];
  const original = keys.map(key => process.env[key]);
  t.after(() => keys.forEach((key, index) => {
    if (original[index] === undefined) delete process.env[key];
    else process.env[key] = original[index];
  }));
  process.env.SITE_URL = "https://portfolio.example.test";
  process.env.VERCEL_ENV = "production";
  process.env.NODE_ENV = "production";
  assert.equal(productionOrigin().href, "https://portfolio.example.test/");
  process.env.VERCEL_ENV = "preview";
  assert.equal(productionOrigin(), undefined);
  delete process.env.VERCEL_ENV;
  process.env.NODE_ENV = "development";
  assert.equal(productionOrigin(), undefined);
  process.env.NODE_ENV = "production";
  process.env.SITE_URL = "https://localhost";
  assert.equal(productionOrigin(), undefined);
  delete process.env.SITE_URL;
  assert.equal(productionOrigin(), undefined);
});
