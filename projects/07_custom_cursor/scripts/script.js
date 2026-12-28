const cursor = document.getElementById("customCursor");
const image = document.querySelector(".os-mutantes");

let mouseX = 0;
let mouseY = 0;
let animationFrame = null;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (animationFrame !== null) return;

  animationFrame = requestAnimationFrame(() => {
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;

    animationFrame = null;
  });
});

image.addEventListener("mouseenter", () => {
  cursor.classList.add("cursor-hover");
});

image.addEventListener("mouseleave", () => {
  cursor.classList.remove("cursor-hover");
});
