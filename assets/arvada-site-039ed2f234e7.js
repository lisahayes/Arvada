"use strict";
for (const button of document.querySelectorAll("[data-map-src]")) {
  button.hidden = false;
  button.addEventListener("click", () => {
    const mount = button.parentElement.querySelector(".map-canvas");
    if (mount.querySelector("iframe")) return mount.querySelector("iframe").focus();
    const frame = document.createElement("iframe");
    frame.src = button.dataset.mapSrc;
    frame.title = button.dataset.mapTitle;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    mount.append(frame);
    frame.focus();
  });
}
for (const menu of document.querySelectorAll(".arvada-mobile")) {
  document.addEventListener("keydown", (event) => {
    if (menu.open && event.key === "Escape") {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
}
