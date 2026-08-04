import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import { locationForScreen, screenFromLocation } from "../../src/shared/features/group-portal/group.routes.js";

/*
Test cases:
1. Generic group routes use the live theme rather than a stale URL query.
2. Direct and gateway routes preserve their correct mount and hash.
3. Lesson route construction strips retired learner state.
*/

const originalWindow = globalThis.window;

afterEach(() => {
  if (originalWindow === undefined) delete globalThis.window;
  else globalThis.window = originalWindow;
});

test("locationForScreen uses the live theme on direct group routes", () => {
  globalThis.window = {
    location: {
      hash: "#words",
      hostname: "127.0.0.1",
      pathname: "/home/hsk1/",
      port: "8102",
      protocol: "http:",
      search: "?theme=light&learner=old&level=1&lesson=2",
    },
  };

  assert.equal(
    locationForScreen({ name: "level", level: "HSK1" }, 1, "dark"),
    "/home/hsk1/?theme=dark#words",
  );
});

test("locationForScreen keeps the gateway mount and live theme for lessons", () => {
  globalThis.window = {
    location: {
      hash: "#quiz",
      hostname: "www.nongmodels.com",
      pathname: "/group5/home/",
      port: "",
      protocol: "https:",
      search: "?theme=dark&learner=old&level=3&lesson=17",
    },
  };

  assert.equal(
    locationForScreen({
      name: "lesson",
      level: "HSK3",
      lesson: { lesson_number: 17 },
    }, 5, "light"),
    "/group5/home/hsk3/lesson-17/?theme=light#quiz",
  );
});

const SAMPLE_GROUP = {
  lessons: [
    { id: "hsk1-l4", book_id: "HSK1", lesson_number: 4 },
    { id: "hsk2-l6", book_id: "HSK2", lesson_number: 6 },
  ],
};

test("screenFromLocation maps /home/games/ to the games screen when enabled", () => {
  globalThis.window = {
    location: {
      pathname: "/group2/home/games/",
      search: "",
      hash: "",
    },
  };
  assert.deepEqual(screenFromLocation(SAMPLE_GROUP, { games: true }), { name: "games" });
});

test("screenFromLocation falls back to overview when games route is disabled", () => {
  globalThis.window = {
    location: {
      pathname: "/group2/home/games/",
      search: "",
      hash: "",
    },
  };
  assert.deepEqual(screenFromLocation(SAMPLE_GROUP), { name: "overview" });
  assert.deepEqual(screenFromLocation(SAMPLE_GROUP, { games: false }), { name: "overview" });
});

test("locationForScreen emits /home/games/ for the games screen", () => {
  globalThis.window = {
    location: {
      hash: "",
      search: "",
    },
  };
  assert.equal(locationForScreen({ name: "games" }, 2, "dark"), "/home/games/?theme=dark");
});

test("screenFromLocation still resolves lesson routes with options enabled", () => {
  globalThis.window = {
    location: {
      pathname: "/group2/home/hsk1/lesson-4/",
      search: "",
      hash: "",
    },
  };
  assert.deepEqual(
    screenFromLocation(SAMPLE_GROUP, { games: true }),
    { name: "lesson", level: "HSK1", lesson: SAMPLE_GROUP.lessons[0] },
  );
});
