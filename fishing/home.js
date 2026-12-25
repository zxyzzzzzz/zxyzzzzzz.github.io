const scenes = [...document.querySelectorAll(".landscape")];
const buttons = [...document.querySelectorAll(".thumb")];
const place = document.querySelector("#place");
const time = document.querySelector("#time");
let current = 0;

function showScene(index) {
  current = (index + scenes.length) % scenes.length;
  scenes.forEach((scene, i) => {
    scene.classList.toggle("current", i === current);
    buttons[i].setAttribute("aria-pressed", String(i === current));
  });
  place.textContent = buttons[current].dataset.name;
  time.textContent = buttons[current].dataset.time;
}

buttons.forEach((button, i) => button.addEventListener("click", () => showScene(i)));
document.querySelector(".prev").addEventListener("click", () => showScene(current - 1));
document.querySelector(".next").addEventListener("click", () => showScene(current + 1));
document.querySelector(".switcher").addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  showScene(current + (event.key === "ArrowLeft" ? -1 : 1));
  buttons[current].focus();
});

const film = document.querySelector("#film");
const video = film.querySelector("video");
function playFilm() {
  const portrait = window.matchMedia("(max-aspect-ratio: 1/1)").matches;
  film.classList.toggle("portrait", portrait);
  video.poster = portrait ? "/fishing/landing-mobile.jpg" : "/fishing/landing.jpg";
  video.src = portrait ? "/fishing/immersive-mobile.mp4" : "/fishing/immersive.mp4";
  // The native play control remains available if the device blocks playback.
  video.play().catch(() => {});
}
film.addEventListener("close", () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
});

document.querySelectorAll("[data-panel]").forEach(button => {
  const panel = document.getElementById(button.dataset.panel);
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-controls", panel.id);
  button.addEventListener("click", () => {
    panel.showModal();
    if (panel === film) playFilm();
    else panel.querySelector(".copy").scrollTop = 0;
  });
  panel.querySelector(".dismiss").addEventListener("click", () => panel.close());
  panel.addEventListener("click", event => {
    if (event.target === panel) panel.close();
  });
});
