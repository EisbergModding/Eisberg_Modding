// Navbar-Effekt beim Scrollen
window.addEventListener('scroll', function() {
    const nav = document.querySelector('#navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '10px 10%';
        nav.style.background = '#05070a';
    } else {
        nav.style.padding = '20px 10%';
        nav.style.background = 'rgba(11, 14, 20, 0.9)';
    }
});

// Einfacher Reveal-Effekt für Karten
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
});