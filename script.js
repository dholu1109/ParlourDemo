document.addEventListener('DOMContentLoaded', () => {

    // ── AOS Init ──
    AOS.init({
        duration: 900,
        once: true,
        offset: 80,
        disable: false
    });

    // ── Hamburger Menu ──
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-menu a, .mobile-book-btn').forEach(el => {
        el.addEventListener('click', () => {
            hamburger.classList.remove('open');
            mobileMenu.classList.remove('active');
        });
    });

    // ── Navbar Scroll — Glassmorphism bg ──
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ── Glass Card Hover ──
    const glassCard = document.querySelector('.glass-card');
    if (glassCard) {
        glassCard.addEventListener('mouseenter', () => {
            glassCard.style.transform = 'translateY(-10px)';
            glassCard.style.transition = '0.4s ease';
        });
        glassCard.addEventListener('mouseleave', () => {
            glassCard.style.transform = 'translateY(0)';
        });
    }

    // ── Form Submit ──
    const form = document.querySelector('.premium-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Booking request sent successfully!');
            form.reset();
        });
    }

});