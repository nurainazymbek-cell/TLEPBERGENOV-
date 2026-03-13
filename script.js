// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const header = document.querySelector('header');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    body.classList.toggle('light-mode');
    localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    body.classList.remove('light-mode');
}

// Header Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Tab Switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.pricing-grid').forEach(g => {
            g.classList.remove('active');
            g.style.display = 'none';
        });

        btn.classList.add('active');
        const grid = document.getElementById(btn.dataset.tab);
        grid.style.display = 'grid';
        setTimeout(() => grid.classList.add('active'), 10);
    });
});

// Jump Animation
document.querySelectorAll('.interactive-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.add('jump');
        setTimeout(() => card.classList.remove('jump'), 600);
    });
});

// Scroll Reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .pricing-grid > div, .contact-city').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
    observer.observe(el);
});

// Order Generator
document.querySelectorAll('.btn-order').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const text = `Здравствуйте! Хочу заказать: ${btn.dataset.product}`;
        window.open(`https://wa.me/77015315872?text=${encodeURIComponent(text)}`, '_blank');
    });
});
