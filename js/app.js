/* ============================================================
   ROHIT VERMA: Portfolio Interactions
   Nav · Reveals · Counters · Detail Drawers
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── Scroll Progress Bar ────────────────────────────────
    const scrollProgress = document.querySelector('.scroll-progress');

    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 0) {
            scrollProgress.style.width = (scrollTop / docHeight) * 100 + '%';
        }
    }


    // ─── Navigation ─────────────────────────────────────────
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    function updateNav() {
        nav.classList.toggle('scrolled', window.scrollY > 50);
    }

    window.addEventListener('scroll', () => {
        updateScrollProgress();
        updateNav();
    }, { passive: true });

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });


    // ─── Scroll Reveal (IntersectionObserver) ───────────────
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const parent = entry.target.parentElement;
                const siblings = parent ? [...parent.querySelectorAll(':scope > .reveal')] : [];
                const idx = siblings.indexOf(entry.target);
                const delay = idx >= 0 ? idx * 80 : 0;

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);

                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // ─── Counter Animation ──────────────────────────────────
    const counters = document.querySelectorAll('.metric-number[data-target]');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);

                if (prefersReducedMotion) {
                    el.textContent = target;
                    counterObserver.unobserve(el);
                    return;
                }

                const duration = 1200;
                const startTime = performance.now();

                function updateCounter(now) {
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.round(eased * target);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        el.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));


    // ─── Detail Drawers (Experience & Systems) ──────────────
    document.querySelectorAll('.details-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const drawer = document.getElementById(targetId);
            if (!drawer) return;

            const isOpen = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', String(!isOpen));
            drawer.hidden = isOpen;
            btn.classList.toggle('is-open', !isOpen);
        });
    });


    // ─── Smooth Scroll ──────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetEl = document.querySelector(this.getAttribute('href'));
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });


    // ─── Contact Form (mailto fallback) ─────────────────────
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            const subject = encodeURIComponent('Portfolio Inquiry from ' + name);
            const body = encodeURIComponent(
                'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
            );
            window.location.href = 'mailto:rohitverma.tech@gmail.com?subject=' + subject + '&body=' + body;
        });
    }


    // ─── Hero Mouse-Tracking Glow ───────────────────────────
    const heroSection = document.getElementById('hero');
    const heroLight = document.getElementById('hero-light');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (heroSection && heroLight && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
        heroSection.addEventListener('pointerenter', () => {
            heroSection.classList.add('is-glowing');
        });

        heroSection.addEventListener('pointermove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const xPct = ((e.clientX - rect.left) / rect.width) * 100;
            const yPct = ((e.clientY - rect.top) / rect.height) * 100;
            heroSection.style.setProperty('--sx', xPct + '%');
            heroSection.style.setProperty('--sy', yPct + '%');
        });

        heroSection.addEventListener('pointerleave', () => {
            heroSection.classList.remove('is-glowing');
        });
    }


    // ─── Active Nav Link Highlight ──────────────────────────
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-80px 0px -50% 0px'
    });

    sections.forEach(section => sectionObserver.observe(section));

});
