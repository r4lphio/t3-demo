import { DEFAULT_SECONDS, formatTime, tick, nextSpeaker } from "./timer.js";

let state = { speakers: ["Ana", "Ben", "Chen", "Dee"], index: 0, remaining: DEFAULT_SECONDS, running: true };

const speakerEl = document.querySelector("#speaker");
const clockEl = document.querySelector("#clock");

function render() {
  speakerEl.textContent = state.speakers[state.index];
  clockEl.textContent = formatTime(state.remaining);
  clockEl.classList.toggle("done", state.remaining === 0);
}

document.querySelector("#next").addEventListener("click", () => {
  state = nextSpeaker(state);
  render();
});

setInterval(() => {
  state = tick(state);
  render();
}, 1000);

render();
