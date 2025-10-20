// Wrap behavior inside DOMContentLoaded to ensure DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for internal anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // allow external or empty hrefs to behave normally
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Non-Intrusive Form Submission (replaces alert)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const successMessage = document.getElementById('successMessage');
            if (successMessage) {
                successMessage.classList.add('show');
            }
            this.reset();
            setTimeout(() => {
                if (successMessage) successMessage.classList.remove('show');
            }, 4000);
        });
    }

    // Scroll effects for Nav Bar
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (!nav) return;
        if (window.pageYOffset > 100) {
            nav.style.background = 'rgba(250, 249, 238, 0.98)';
            nav.style.boxShadow = '0 2px 20px rgba(90, 107, 86, 0.15)';
        } else {
            nav.style.background = 'rgba(250, 249, 238, 0.95)';
            nav.style.boxShadow = '0 2px 15px rgba(90, 107, 86, 0.1)';
        }
    });

    // Scroll-Triggered Animations using Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.12 });
    const hiddenElements = document.querySelectorAll('.reveal-on-scroll');
    hiddenElements.forEach((el) => observer.observe(el));

    // Active Navigation Link Highlighting on Scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a');

    const highlightOnScroll = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', highlightOnScroll);
    // run once on load to set initial state
    highlightOnScroll();

    // --- Language switcher (i18n) ---
    const translations = {
        en: {
            'nav.home': 'Home',
            'nav.about': 'Chronicle',
            'nav.projects': 'Conquests',
            'nav.contact': 'Missive',
            'hero.title': "The Warrior's Return",
            'hero.subtitle': 'A Journey Through Battle and Code',
            'btn.cta': 'Begin the Chronicle',
            'about.p1': 'Computer engineering graduate, seeking opportunities to apply my web development and business intelligence skills. Motivated, curious, and engaged in every project as a campaign.',
            'about.p2': 'I aim to contribute to technical teams where I can design, develop and improve concrete solutions.',
            'projects.pfe.title': 'PFE: ACS Modeling (M2M)',
            'projects.pfe.desc': 'PFE internship (Mar-Sep 2025). Modeled and enriched an Access Control Server solution for secure transactional systems.',
            'contact.title': 'Send Your Missive',
            'contact.success': 'Your message has been sent!'
        },
        fr: {
            'nav.home': 'Accueil',
            'nav.about': 'Chronique',
            'nav.projects': 'Conquêtes',
            'nav.contact': 'Missive',
            'hero.title': 'Le Retour du Guerrier',
            'hero.subtitle': 'Un périple à travers batailles et code',
            'btn.cta': 'Commencer la chronique',
            'about.p1': "Jeune diplômé en ingénierie informatique et réseaux (EMSI), je cherche des opportunités pour mettre en pratique mes compétences en développement web et en business intelligence.",
            'about.p2': "Mon objectif : contribuer à des équipes techniques où je pourrai concevoir, développer et améliorer des solutions concrètes.",
            'projects.pfe.title': 'PFE : Modélisation ACS (M2M)',
            'projects.pfe.desc': "Stage PFE (Mars-Sept 2025). Modélisation et enrichissement d'une solution ACS pour des systèmes transactionnels sécurisés.",
            'contact.title': 'Envoyer votre missive',
            'contact.success': 'Votre missive a bien été envoyée !'
        }
    };

    function applyTranslation(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Some specific ids
        const heroTitle = document.querySelector('.hero-content h1');
        if (heroTitle && translations[lang]['hero.title']) heroTitle.textContent = translations[lang]['hero.title'];
        const heroSubtitle = document.querySelector('.hero-subtitle');
        if (heroSubtitle && translations[lang]['hero.subtitle']) heroSubtitle.textContent = translations[lang]['hero.subtitle'];
        const cta = document.querySelector('.btn.reveal-on-scroll');
        if (cta && translations[lang]['btn.cta']) cta.textContent = translations[lang]['btn.cta'];
        const aboutP1 = document.querySelector('.about-text p:nth-child(1)');
        const aboutP2 = document.querySelector('.about-text p:nth-child(2)');
        if (aboutP1 && translations[lang]['about.p1']) aboutP1.textContent = translations[lang]['about.p1'];
        if (aboutP2 && translations[lang]['about.p2']) aboutP2.textContent = translations[lang]['about.p2'];

        // Update contact success message
        const success = document.getElementById('successMessage');
        if (success && translations[lang]['contact.success']) success.textContent = translations[lang]['contact.success'];

        // update toggle button state
        const toggleBtn = document.getElementById('langToggle');
        if (toggleBtn) {
            if (lang === 'fr') {
                toggleBtn.classList.add('active');
                toggleBtn.textContent = '🇫🇷 / 🇬🇧';
            } else {
                toggleBtn.classList.remove('active');
                toggleBtn.textContent = '🇬🇧 / 🇫🇷';
            }
        }

        // persist
        localStorage.setItem('site-lang', lang);
    }

    // wire single toggle button
    const toggle = document.getElementById('langToggle');
    if (toggle) {
        toggle.addEventListener('click', () => {
            const current = localStorage.getItem('site-lang') || 'fr';
            const next = current === 'fr' ? 'en' : 'fr';
            applyTranslation(next);
        });
    }

    // initialize language from storage or default to fr
    const savedLang = localStorage.getItem('site-lang') || 'fr';
    applyTranslation(savedLang);

    // Apply parchment theme class to body by default to match the ancient theme/music
    if (!document.body.classList.contains('parchment')) {
        document.body.classList.add('parchment');
    }
});
