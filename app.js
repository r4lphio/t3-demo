import { DEFAULT_SECONDS, formatTime, tick, nextSpeaker, togglePause } from "./timer.js";

// Your team's names live in team.json, which Git ignores. Without it, the demo names show.
const team = await fetch("team.json").then((r) => (r.ok ? r.json() : null)).catch(() => null);

let state = { speakers: team?.speakers ?? ["Ana", "Ben", "Chen", "Dee"], index: 0, remaining: DEFAULT_SECONDS, running: true };

const speakerEl = document.querySelector("#speaker");
const clockEl = document.querySelector("#clock");
const pauseEl = document.querySelector("#pause");

function render() {
  speakerEl.textContent = state.speakers[state.index];
  clockEl.textContent = formatTime(state.remaining);
  clockEl.classList.toggle("done", state.remaining === 0);
  pauseEl.textContent = state.running || state.remaining === 0 ? "Pause" : "Resume";
  pauseEl.disabled = state.remaining === 0;
}

pauseEl.addEventListener("click", () => {
  state = togglePause(state);
  render();
});

document.querySelector("#next").addEventListener("click", () => {
  state = nextSpeaker(state);
  render();
});

setInterval(() => {
  state = tick(state);
  render();
}, 1000);

render();
