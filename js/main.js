"use strict";

// Keep the native mobile navigation compact after a visitor selects a section.
const mobileMenu = document.querySelector(".mobile-menu");

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.open = false;
  });
});
