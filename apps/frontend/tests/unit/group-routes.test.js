import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import { locationForScreen } from "../../src/shared/features/group-portal/group.routes.js";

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
