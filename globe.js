"use strict";

const globe = document.getElementById("visitor-globe");
let visible = false;

function updateGlobe() {
  globe.classList.toggle("running", visible && !document.hidden);
}

const surface = globe.querySelector(".globe-surface");
surface.addEventListener("pointerenter", event => {
  globe.classList.toggle("hovered", event.pointerType !== "touch");
});
surface.addEventListener("pointerleave", () => globe.classList.remove("hovered"));
document.addEventListener("visibilitychange", updateGlobe);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updateGlobe();
}).observe(globe);
