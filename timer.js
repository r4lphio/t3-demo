// Pure timer logic, shared by the page and the tests.

/** Seconds per speaker, by default. */
export const DEFAULT_SECONDS = 90;

/** Formats whole seconds as m:ss, for example 90 -> "1:30". */
export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Returns the next state after one tick of one second. */
export function tick(state) {
  if (!state.running || state.remaining === 0) return state;
  const remaining = state.remaining - 1;
  return { ...state, remaining, running: remaining > 0 };
}

/** Pauses or resumes the current speaker's clock. A finished clock stays stopped. */
export function togglePause(state) {
  if (state.remaining === 0) return state;
  return { ...state, running: !state.running };
}

/** Moves to the next speaker and resets the clock. */
export function nextSpeaker(state) {
  const index = (state.index + 1) % state.speakers.length;
  return { ...state, index, remaining: DEFAULT_SECONDS, running: true };
}
