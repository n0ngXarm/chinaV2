import assert from "node:assert/strict";
import { test } from "node:test";

import {
  normalizeSceneIndex,
  routeFromLocation,
} from "../../src/surfaces/group-3-8104/group-3.routes.js";

test("normalizeSceneIndex accepts valid one-based scene numbers", () => {
  assert.equal(normalizeSceneIndex("?scene=1"), 0);
  assert.equal(normalizeSceneIndex("?scene=2"), 1);
  assert.equal(normalizeSceneIndex("?scene=3"), 2);
});

test("normalizeSceneIndex falls back for malformed scene values", () => {
  for (const search of ["", "?scene=", "?scene=foo", "?scene=1.5", "?scene=Infinity"]) {
    assert.equal(normalizeSceneIndex(search), 0);
  }
});

test("normalizeSceneIndex clamps out-of-range scene values", () => {
  assert.equal(normalizeSceneIndex("?scene=-4"), 0);
  assert.equal(normalizeSceneIndex("?scene=999"), 2);
});

test("routeFromLocation returns a safe reader route without browser globals", () => {
  assert.deepEqual(
    routeFromLocation({
      pathname: "/home/hsk1/lesson-10/",
      search: "?scene=not-a-scene",
    }),
    { name: "reader", scene: 0 },
  );
});
