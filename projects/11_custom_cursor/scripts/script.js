const cursor = document.getElementById("customCursor");
const image = document.querySelector(".os-mutantes");

window.addEventListener("mousemove", (e) => {
  cursor.style.top = e.clientY + "px";
  cursor.style.left = e.clientX + "px";
});

image.addEventListener("mouseenter", () => {
  cursor.classList.add("cursor-hover");
});

image.addEventListener("mouseleave", () => {
  cursor.classList.remove("cursor-hover");
});
