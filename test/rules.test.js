import test from "node:test";
import assert from "node:assert/strict";
import { canSleep, isIdle, parseMinutes, plural, timeChoices } from "../rules.js";

const NOW = 10 * 60_000;
const tab = props => ({ active: false, discarded: false, audible: false, pinned: false, status: "complete", lastAccessed: 0, ...props });

test("only idle tabs go to sleep", () => {
  assert.ok(isIdle(tab(), 5, NOW));
  assert.ok(!isIdle(tab({ lastAccessed: NOW - 60_000 }), 5, NOW));
});

test("active, sleeping, playing, pinned and loading tabs are left alone", () => {
  assert.ok(canSleep(tab()));
  for (const props of [{ active: true }, { discarded: true }, { audible: true }, { pinned: true }, { status: "loading" }])
    assert.ok(!canSleep(tab(props)), JSON.stringify(props));
});

test("a custom time joins the presets, in order", () => {
  assert.deepEqual(timeChoices(5), [1, 5, 10, 15, 30, 60]);
  assert.deepEqual(timeChoices(20), [1, 5, 10, 15, 20, 30, 60]);
});

test("the time is always a whole number of minutes", () => {
  assert.deepEqual(["7", "2.6", "0", "-3", "", "x"].map(parseMinutes), [7, 3, 5, 1, 5, 5]);
  assert.deepEqual([plural(1, "minute"), plural(5, "minute")], ["1 minute", "5 minutes"]);
});
