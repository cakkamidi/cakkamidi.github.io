// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Case study filters (a card can belong to several categories)
const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter;
    projectCards.forEach(card => {
      const categories = (card.dataset.category || "").split(" ");
      const show = selected === "all" || categories.includes(selected);
      card.classList.toggle("hidden", !show);
    });
  });
});

// Hero stack: copy the case-study mockups into two tilted columns that scroll slowly.
// Each column holds its tiles twice so the -50% animation loops without a seam.
const cols = document.querySelectorAll(".hero__stack .col");
const mocks = [...document.querySelectorAll(".project-card .thumb .mock")];
if (cols.length === 2 && mocks.length) {
  const sets = [mocks.filter((_, i) => i % 2 === 0), mocks.filter((_, i) => i % 2 === 1)];
  cols.forEach((col, i) => {
    for (let copy = 0; copy < 2; copy++) {
      // repeat the set so a column is always taller than the hero
      for (let rep = 0; rep < 2; rep++) {
        sets[i].forEach(mock => {
          const tile = document.createElement("div");
          tile.className = "tile";
          tile.appendChild(mock.cloneNode(true));
          col.appendChild(tile);
        });
      }
    }
  });
}

// Copyright year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
