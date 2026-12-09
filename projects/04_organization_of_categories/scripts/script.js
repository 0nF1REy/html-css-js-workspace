document.addEventListener("DOMContentLoaded", () => {
  const categoryGrid = document.querySelector(".category-grid");

  categoryGrid.addEventListener("click", (event) => {
    const item = event.target.closest("li");

    if (!item || !categoryGrid.contains(item)) return;

    const label = Array.from(item.childNodes)
      .find((node) => node.nodeType === Node.TEXT_NODE)
      ?.textContent.trim();

    if (label) {
      alert("Você clicou em: " + label);
    }
  });
});
