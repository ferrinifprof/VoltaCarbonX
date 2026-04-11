document.addEventListener('DOMContentLoaded', () => {
    
    // 1. REVEAL UP (Animazione al caricamento e allo scroll)
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                // Rimuoviamo il commento se vogliamo che l'animazione si ripeta risalendo
                entry.target.classList.remove('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

    // 2. NAVBAR SCROLL EFFECT
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // 3. MENU MOBILE HAMBURGER
    const hBtn = document.getElementById('h-btn');
    const mOverlay = document.getElementById('m-overlay');
    const mLinks = document.querySelectorAll('.mobile-nav a');

    if (hBtn && mOverlay) {
        hBtn.addEventListener('click', () => {
            const isActive = mOverlay.classList.toggle('active');
            document.body.style.overflow = isActive ? 'hidden' : 'auto';
        });
    }

    mLinks.forEach(link => {
        link.addEventListener('click', () => {
            mOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // 4. SMOOTH SCROLL PER TUTTI I LINK INTERNI
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});
