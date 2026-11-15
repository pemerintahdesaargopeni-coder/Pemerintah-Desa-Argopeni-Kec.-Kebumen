
// SCRIPT.JS — Website Profil Desa Argopeni

document.documentElement.classList.add("js-ready");

// Loader halaman
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  if (loader) {
    loader.classList.add("loaded");

    window.setTimeout(() => {
      loader.remove();
    }, 450);
  }
});

// Menu navigasi ponsel
const menu = document.querySelector(".menu");
const menuButton = document.querySelector(".menu-btn");

function closeMenu() {
  if (!menu || !menuButton) return;

  menu.classList.remove("show");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Buka menu");
  menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

if (menu && menuButton) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("show");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu" : "Buka menu"
    );

    menuButton.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeMenu();
    }
  });
}

// Tahun otomatis di footer
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Tombol kembali ke atas
const topButton = document.getElementById("top");

function updateTopButton() {
  if (!topButton) return;

  topButton.style.display = window.scrollY > 400 ? "grid" : "none";
}

if (topButton) {
  window.addEventListener("scroll", updateTopButton, {
    passive: true
  });

  updateTopButton();

  topButton.addEventListener("click", () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  });
}

// Animasi saat elemen masuk ke area layar
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}
