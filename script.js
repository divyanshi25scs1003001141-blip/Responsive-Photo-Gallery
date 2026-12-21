// ===== 1. Mobile menu =====
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Close" : "Menu";
}

menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));

// Close the menu after a link is chosen, or when Escape is pressed
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// ===== 2. Category filters =====
const filterButtons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");
const count = document.querySelector("#count");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter; // reads data-filter="..."
    let shown = 0;

    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.hidden = !match;
      if (match) shown++;
    });

    // Highlight only the button that was clicked
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", b === button));
    count.textContent = `Showing ${shown} photos`;
  });
});

// ===== 3. Photo preview =====
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxText = document.querySelector("#lightbox-text");

cards.forEach((card) => {
  card.querySelector(".card-btn").addEventListener("click", () => {
    const image = card.querySelector("img");
    lightboxImg.src = image.src.replace("w=800", "w=1600"); // sharper version
    lightboxImg.alt = image.alt;
    lightboxTitle.textContent = card.querySelector("h3").textContent;
    lightboxText.textContent = card.querySelector("figcaption p").textContent;
    lightbox.showModal(); // Escape closes it automatically
  });
});

document.querySelector("#close-btn").addEventListener("click", () => lightbox.close());

// Clicking the dark area outside the photo also closes it
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
