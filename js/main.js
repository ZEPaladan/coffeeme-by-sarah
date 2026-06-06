/* =========================
   LEVEL 2 LUXURY MAIN JS
   CoffeeMe by Sarah
   ========================= */

/* ================= LOADER ================= */
window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("hide");
    }, 600);
  }
});

/* ================= MOBILE MENU ================= */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

/* ================= SCROLL REVEAL ================= */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const top = el.getBoundingClientRect().top;

    if (top < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ================= SCROLL PROGRESS ================= */
const progressBar = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = (scrollTop / scrollHeight) * 100;

  if (progressBar) {
    progressBar.style.width = progress + "%";
  }
});

/* ================= BACK TO TOP ================= */
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (!backToTop) return;

  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* ================= PAGE TRANSITION SYSTEM ================= */

const transitionLayer = document.getElementById("pageTransition");

document.querySelectorAll("a[href]").forEach(link => {
  const url = link.getAttribute("href");

  // ignore external links
  if (!url || url.startsWith("http")) return;

  link.addEventListener("click", (e) => {
    e.preventDefault();

    if (!transitionLayer) {
      window.location.href = url;
      return;
    }

    // activate fade-out
    transitionLayer.classList.add("active");

    setTimeout(() => {
      window.location.href = url;
    }, 450);
  });
});

/* ================= SCROLL REVEAL (IMPROVED) ================= */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(
  ".card, .menu-item, .philosophy-card, .about-preview, .contact-section, .reveal"
).forEach(el => {
  observer.observe(el);
});

/* ================= REAL PARALLAX EFFECT ================= */
const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {
  if (!hero) return;

  const scrollY = window.scrollY;

  // Move background slower than scroll (parallax depth)
  hero.style.backgroundPosition = `center ${scrollY * 0.4}px`;
});