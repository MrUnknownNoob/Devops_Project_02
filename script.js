const board = document.getElementById("flaps");
const version = board.dataset.version;
const steps = [...document.querySelectorAll("#route li")];
const replay = document.getElementById("replay");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((done) => setTimeout(done, calm ? 0 : ms));

board.setAttribute("aria-label", `Version ${version}`);

async function flip() {
  board.replaceChildren();
  const tiles = [...version].map((char) => {
    const tile = document.createElement("span");
    tile.className = "flap";
    board.append(tile);
    return { tile, char };
  });
  for (const { tile, char } of tiles) {
    if (/\d/.test(char)) {
      for (let i = 0; i < 8; i++) {
        tile.textContent = Math.floor(Math.random() * 10);
        await wait(50);
      }
    }
    tile.textContent = char;
  }
}

function mark(step, state, label) {
  step.className = state;
  step.querySelector("b").textContent = label;
}

async function run() {
  replay.disabled = true;
  steps.forEach((step) => mark(step, "", "Waiting"));
  await flip();
  for (const step of steps) {
    mark(step, "active", "Boarding");
    await wait(600);
    mark(step, "done", "Departed");
  }
  replay.disabled = false;
}

function tick() {
  document.getElementById("clock").textContent = new Date().toLocaleTimeString();
}

tick();
setInterval(tick, 1000);
replay.addEventListener("click", run);
run();

const colours = ["#ff8fab", "#3ddbd9", "#ffc800"];
let colour = 0;
document.getElementById("theme").addEventListener("click", () => {
  colour = (colour + 1) % colours.length;
  document.documentElement.style.setProperty("--sign", colours[colour]);
});
