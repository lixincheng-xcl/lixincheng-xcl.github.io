"use strict";

const menuButton = document.querySelector(".nav-button");
const menu = document.getElementById("site-menu");
const narrow = window.matchMedia("(max-width: 925px)");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
}

function updateMenuLayout() {
  closeMenu();
  menuButton.hidden = !narrow.matches;
}

menuButton.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", String(menuButton.getAttribute("aria-expanded") !== "true"));
});
menu.addEventListener("click", closeMenu);
document.addEventListener("click", event => {
  if (!event.target.closest(".nav")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});
narrow.addEventListener("change", updateMenuLayout);
updateMenuLayout();

const anchors = Array.from(menu.querySelectorAll('a[href^="#"]'));
if (anchors.length) {
  function markSection() {
    const threshold = menu.closest(".site-header").getBoundingClientRect().bottom + 40;
    const current = anchors.filter(link =>
      document.querySelector(link.hash).getBoundingClientRect().top <= threshold
    ).pop() || anchors[0];
    for (const link of anchors) {
      if (link === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  window.addEventListener("scroll", markSection, { passive: true });
  window.addEventListener("resize", markSection);
  markSection();
}
