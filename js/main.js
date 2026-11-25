"use strict";

// Keep the native mobile navigation compact after a visitor selects a section.
const mobileMenu = document.querySelector(".mobile-menu");

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.open = false;
  });
});

// Escape restores focus to the native disclosure control.
const menuSummary = mobileMenu?.querySelector("summary");
mobileMenu?.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    menuSummary?.focus();
  }
});
document.addEventListener("click", (event) => {
  if (mobileMenu?.open && !mobileMenu.contains(event.target)) mobileMenu.open = false;
});
