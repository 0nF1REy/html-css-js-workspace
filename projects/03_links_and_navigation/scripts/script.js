document.addEventListener("DOMContentLoaded", () => {
  const paragraphs = document.querySelectorAll(".card-content p");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  paragraphs.forEach((paragraph, index) => {
    paragraph.style.opacity = 0;
    paragraph.style.transform = "translateY(10px)";

    setTimeout(() => {
      paragraph.style.transition = "opacity 600ms ease, transform 600ms ease";
      paragraph.style.opacity = 1;
      paragraph.style.transform = "translateY(0)";
    }, 100 * index);
  });
});
