import assert from "node:assert/strict";
import { test } from "node:test";

import {
  frontMatterRoutes,
  locationForRoute,
  normalizeSceneIndex,
  routeFromLocation,
} from "../../src/surfaces/group-3-8104/group-3.routes.js";
import { findLesson } from "../../src/surfaces/group-3-8104/data/lessons.js";

/*
Route theme cases:
1. Group 3 receives the live theme instead of rereading a stale query.
2. Gateway paths retain the Group 3 mount and strip retired learning params.
*/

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
    { level: "hsk1", lessonSlug: "lesson-10", name: "reader", scene: 0 },
  );
});

test("routeFromLocation resolves Lesson 13 front matter and reader scenes", () => {
  assert.deepEqual(
    routeFromLocation({ pathname: "/home/hsk1/lesson-13/preface/", search: "" }),
    { level: "hsk1", lessonSlug: "lesson-13", name: "preface" },
  );
  assert.deepEqual(
    routeFromLocation({ pathname: "/home/hsk1/lesson-13/", search: "?scene=3" }),
    { level: "hsk1", lessonSlug: "lesson-13", name: "reader", scene: 2 },
  );
});

test("routeFromLocation sends an unknown lesson to the catalog", () => {
  assert.deepEqual(
    routeFromLocation({ pathname: "/home/hsk1/lesson-999/", search: "" }),
    { name: "catalog" },
  );
});

test("routeFromLocation resolves HSK2 and HSK3 lessons", () => {
  assert.deepEqual(
    routeFromLocation({ pathname: "/home/hsk2/lesson-9/", search: "?scene=2" }),
    { level: "hsk2", lessonSlug: "lesson-9", name: "reader", scene: 1 },
  );
  assert.deepEqual(
    routeFromLocation({ pathname: "/home/hsk3/lesson-7/vocabulary/", search: "" }),
    { level: "hsk3", lessonSlug: "lesson-7", name: "vocabulary" },
  );
});

test("frontMatterRoutes follow the lesson level and slug", () => {
  const lesson = findLesson("hsk3", "lesson-2");
  assert.deepEqual(frontMatterRoutes(lesson).map((item) => item.path), [
    "/home/hsk3/lesson-2/preface/",
    "/home/hsk3/lesson-2/contents/",
    "/home/hsk3/lesson-2/vocabulary/",
  ]);
});

test("locationForRoute preserves the live theme, scene, hash, and gateway mount", () => {
  const location = {
    hash: "#old",
    hostname: "www.nongmodels.com",
    pathname: "/group3/home/hsk1/lesson-10/",
    port: "",
    protocol: "https:",
    search: "?theme=light&learner=abc&level=1&lesson=10",
  };

  assert.equal(
    locationForRoute("/home/hsk1/lesson-10/", {
      hash: "#dialogue",
      location,
      scene: 3,
      theme: "dark",
    }),
    "/group3/home/hsk1/lesson-10/?theme=dark&scene=3#dialogue",
  );
});
