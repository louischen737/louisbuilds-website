const strip = document.querySelector("#postcards");
const controls = document.querySelector(".controls");
const [previous, next] = controls.querySelectorAll("button");

function updateControls() {
  const end = strip.scrollWidth - strip.clientWidth;
  controls.hidden = end <= 1;
  previous.disabled = strip.scrollLeft <= 1;
  next.disabled = strip.scrollLeft >= end - 1;
}

function move(direction) {
  const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
  const index = Math.round(strip.scrollLeft / step);
  strip.scrollTo({ left: (index + direction) * step });
}

previous.addEventListener("click", () => move(-1));
next.addEventListener("click", () => move(1));
strip.addEventListener("scroll", updateControls, { passive: true });
window.addEventListener("resize", updateControls);
updateControls();
