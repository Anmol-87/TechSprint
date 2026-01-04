// ===== Page Transition Script =====

// Fade-in when page loads
window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');
});

// Handle page restore from back/forward cache
window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        document.body.classList.remove('fade-out');
        document.body.classList.add('loaded');
    }
});

// Universal fade-out for links and buttons
document.addEventListener('click', (e) => {
    // Check if clicked element is a link or button
    const target = e.target.closest('a, button');
    if (!target) return;

    // Determine navigation URL
    const url = target.getAttribute('href') || target.dataset.href;
    if (!url || url.startsWith('#') || url.startsWith('javascript:')) return;

    e.preventDefault();              // Stop instant navigation
    document.body.classList.add('fade-out'); // Trigger fade out

    // Navigate after fade-out duration (match CSS)
    setTimeout(() => {
        window.location.href = url;
    }, 500);
});

// Hide / show navbar on scroll
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

if (navbar) {
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 80) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });
}

// Set active navbar link
const currentPath = window.location.pathname;
document.querySelectorAll('.navbar a').forEach(link => {
  if (link.getAttribute('href') === currentPath) {
    link.classList.add('active');
  }
});