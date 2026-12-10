import { test } from "node:test";
import assert from "node:assert/strict";
import { formatTime, tick, nextSpeaker, togglePause, DEFAULT_SECONDS } from "./timer.js";

test("formatTime pads seconds", () => {
  assert.equal(formatTime(90), "1:30");
  assert.equal(formatTime(5), "0:05");
});

test("tick stops at zero", () => {
  const state = { speakers: ["A"], index: 0, remaining: 1, running: true };
  assert.deepEqual(tick(state), { ...state, remaining: 0, running: false });
});

test("togglePause pauses and resumes, but not a finished clock", () => {
  const running = { speakers: ["A"], index: 0, remaining: 30, running: true };
  const paused = togglePause(running);
  assert.deepEqual(paused, { ...running, running: false });
  assert.deepEqual(tick(paused), paused);
  assert.deepEqual(togglePause(paused), running);

  const done = { ...running, remaining: 0, running: false };
  assert.equal(togglePause(done), done);
});

test("nextSpeaker wraps and resets", () => {
  const state = { speakers: ["A", "B"], index: 1, remaining: 3, running: false };
  assert.deepEqual(nextSpeaker(state), { ...state, index: 0, remaining: DEFAULT_SECONDS, running: true });
});
