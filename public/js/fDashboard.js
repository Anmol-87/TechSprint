document.addEventListener('DOMContentLoaded', () => {

    // ===== Current Date =====
    const dateEl = document.getElementById('currentDate');
    if (dateEl) {
        dateEl.textContent = new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // ===== Cards Container =====
    const cardsContainer = document.querySelector('.cards-container');
    if (!cardsContainer) return; // 🔒 SAFETY

    // ===== Card Toggle (Event Delegation) =====
    cardsContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.card');
        if (!card) return;
        card.classList.toggle('active');
    });

    // ===== Horizontal Scroll =====
    cardsContainer.addEventListener('wheel', (e) => {
        e.preventDefault();
        cardsContainer.scrollLeft += e.deltaY;
    });

    // ===== Add Button Navigation =====
    const addBtn = document.querySelector('.action-btn.add-btn');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            window.location.href = '/add';
        });
    }

    // ===== Sell Button Navigation =====
    const sellBtn = document.querySelector('.action-btn.sell-btn');
    if (sellBtn) {
        sellBtn.addEventListener('click', () => {
            window.location.href = '/search';
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const aiBtn = document.getElementById('aiBtn');

    aiBtn.addEventListener('click', () => {
        aiBtn.classList.toggle('active');
        // optional later:
        window.location.href = '/ai-demo';
    });
});

// ===== Count-Up Animation with Slower Speed =====
function animateMetrics() {
    const counters = document.querySelectorAll('.metric-value');

    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        let current = 0;
        const increment = target / 100; // smaller increment = slower
        const delay = 50; // milliseconds between updates

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
                setTimeout(updateCounter, delay);
            } else {
                counter.textContent = isDecimal ? target.toFixed(1) : target;
            }
        };
        updateCounter();
    });
}

// Trigger animation on DOM load
document.addEventListener('DOMContentLoaded', () => {
    animateMetrics();
});