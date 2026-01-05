// ===== Page Transition + Leaf Loader =====

const loader = document.getElementById("leaf-loader");

// Fade-in when page loads
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");

  // Hide loader after page is ready
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 600);
});

// Handle back/forward cache
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    document.body.classList.remove("fade-out");
    document.body.classList.add("loaded");
    loader.classList.add("hidden");
  }
});

// Universal fade-out + loader for navigation
document.addEventListener("click", (e) => {
  const target = e.target.closest("a, button");
  if (!target) return;

  const url = target.getAttribute("href") || target.dataset.href;
  if (!url || url.startsWith("#") || url.startsWith("javascript:")) return;

  e.preventDefault();

  // Show loader
  loader.classList.remove("hidden");

  // Fade out page
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = url;
  }, 500);
});

// ===== Navbar hide/show on scroll =====
let lastScrollTop = 0;
const navbar = document.querySelector(".navbar");

if (navbar) {
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 80) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });
}

// ===== Active Navbar Link =====
const currentPath = window.location.pathname;
document.querySelectorAll(".navbar a").forEach(link => {
  if (link.getAttribute("href") === currentPath) {
    link.classList.add("active");
  }
});