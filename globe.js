"use strict";

const globe = document.getElementById("visitor-globe");
const frames = globe.querySelector(".globe-frames");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const sheet = new Image();
let visible = false;
let hovering = false;

function updateGlobe() {
  if (visible && !motion.matches && !sheet.hasAttribute("src")) {
    sheet.src = "assets/globe-frames.webp";
  }
  globe.classList.toggle("ready", !motion.matches && sheet.complete && sheet.naturalWidth > 0);
  globe.classList.toggle("paused", hovering || !visible || document.hidden);
}

sheet.addEventListener("load", () => {
  frames.style.backgroundImage = 'url("' + sheet.src + '")';
  updateGlobe();
});
globe.addEventListener("pointerenter", event => {
  hovering = event.pointerType === "mouse" || event.pointerType === "pen";
  updateGlobe();
});
globe.addEventListener("pointerleave", () => {
  hovering = false;
  updateGlobe();
});
motion.addEventListener("change", updateGlobe);
document.addEventListener("visibilitychange", updateGlobe);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updateGlobe();
}).observe(globe);
