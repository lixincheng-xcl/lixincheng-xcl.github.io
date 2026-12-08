"use strict";

const earth = document.getElementById("earth");
const control = document.querySelector(".globe-control");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const still = earth.getAttribute("src");
let paused = reducedMotion.matches;
let onScreen = false;

function updateRotation() {
  const playing = onScreen && !document.hidden && !paused;
  const source = playing ? "assets/globe.webp" : still;
  if (earth.getAttribute("src") !== source) earth.setAttribute("src", source);
  control.classList.toggle("playing", playing);
  control.title = playing ? "Pause rotation" : "Play rotation";
  control.setAttribute("aria-label", control.title);
}

control.hidden = false;
control.addEventListener("click", () => {
  paused = !paused;
  updateRotation();
});
reducedMotion.addEventListener("change", () => {
  paused = reducedMotion.matches;
  updateRotation();
});
document.addEventListener("visibilitychange", updateRotation);
new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
  updateRotation();
}).observe(earth);
