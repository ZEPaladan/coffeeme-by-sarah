/* =========================
   FINAL STABLE FILTER (REAL GRID REFLOW FIX)
   CoffeeMe by Sarah
   ========================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = Array.from(document.querySelectorAll(".menu-item"));

function applyFilter(filter) {

  let visibleIndex = 0;

  menuItems.forEach((item) => {

    const category = item.getAttribute("data-category");
    const match = filter === "all" || category === filter;

    if (match) {

      // IMPORTANT: bring visible items forward in order
      item.style.order = visibleIndex;
      visibleIndex++;

      item.classList.remove("hide");
      item.classList.add("show");

    } else {

      // push hidden items far away
      item.style.order = 999;

      item.classList.remove("show");
      item.classList.add("hide");
    }
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {

    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    applyFilter(btn.getAttribute("data-filter"));
  });
});

/* INITIAL LOAD */
window.addEventListener("DOMContentLoaded", () => {
  menuItems.forEach((item, i) => {
    item.style.order = i;
    item.classList.add("show");
  });
});