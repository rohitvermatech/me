/* ============================================================
   ROHIT VERMA: Portfolio Interactions
   Typing · Tilt · Reveals · Counters
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    const isDesktop = window.innerWidth > 768;

    // ─── Tech Marquee ───────────────────────────────────────
    const marqueeTrack = document.getElementById('marquee-track');
    if (marqueeTrack) {
        const techStack = [
            'Claude API', 'OpenAI', 'Gemini', 'NetSuite', 'SAP', 'Workday',
            'MuleSoft', 'Salesforce', 'Power Automate', 'n8n', 'Python',
            'TypeScript', 'React', 'Next.js', 'FastAPI', 'Supabase',
            'RAG Pipelines', 'Agentic AI'
        ];
        const pillsHTML = techStack.map(name =>
            `<span><i class="fa-solid fa-circle-check"></i>${name}</span>`
        ).join('');
        marqueeTrack.innerHTML = pillsHTML + pillsHTML;
    }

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

    // Combined scroll handler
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


    // ─── Typing Effect ──────────────────────────────────────
    const typedElement = document.getElementById('typed');
    const roles = [
        'Finance Transformation Analyst @ YouGov',
        'AI Integration & Automation Engineer',
        'Systems Integration: NetSuite, SAP, Workday',
        'Agentic AI & LLM Integration',
        'Full Stack Developer'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const current = roles[roleIndex];
        let speed;

        if (isDeleting) {
            typedElement.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            speed = 40;
        } else {
            typedElement.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            speed = 90;
        }

        if (!isDeleting && charIndex === current.length) {
            speed = 2200; // pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    setTimeout(typeEffect, 700);


    // ─── Scroll Reveal (IntersectionObserver) ───────────────
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Stagger siblings for a cascade effect
                const parent = entry.target.parentElement;
                const siblings = parent ? [...parent.querySelectorAll(':scope > .reveal')] : [];
                const idx = siblings.indexOf(entry.target);
                const delay = idx >= 0 ? idx * 100 : 0;

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);

                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // ─── Counter Animation ──────────────────────────────────
    const counters = document.querySelectorAll('.stat-number[data-target]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                let current = 0;
                const duration = 1500; // ms
                const startTime = performance.now();

                function updateCounter(now) {
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out
                    const eased = 1 - Math.pow(1 - progress, 3);
                    current = Math.round(eased * target);
                    el.textContent = current;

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


    // ─── 3D Tilt Cards ──────────────────────────────────────
    if (isDesktop) {
        const tiltCards = document.querySelectorAll('.tilt-card');

        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 45;
                const rotateY = (centerX - x) / 45;

                card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.transition = 'transform 0.5s ease';
                setTimeout(() => { card.style.transition = ''; }, 500);
            });
        });
    }


    // ─── Magnetic Buttons ───────────────────────────────────
    if (isDesktop) {
        const magneticElements = document.querySelectorAll('.magnetic');

        magneticElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                el.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
                el.style.transition = 'transform 0.4s ease';
                setTimeout(() => { el.style.transition = ''; }, 400);
            });
        });
    }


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


    // ─── Easter Egg: Konami Code ────────────────────────────
    const konamiCode = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.code === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Rainbow mode!
                document.body.style.transition = 'filter 0.5s ease';
                document.body.style.filter = 'hue-rotate(180deg) saturate(1.5)';
                setTimeout(() => {
                    document.body.style.filter = '';
                    setTimeout(() => {
                        document.body.style.transition = '';
                    }, 500);
                }, 3000);
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });

});
