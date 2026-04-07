document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. Theme Toggle (Dark / Light Mode)
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        setTheme(savedTheme);
    } else if (prefersDark) {
        setTheme('dark');
    } else {
        setTheme('light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        // Update Icon
        if (theme === 'dark') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    }

    // ==========================================
    // 2. Sticky Navbar & Active Section Highlight
    // ==========================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky Navbar shadow
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Section Highlight
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // 3. Scroll Reveal Animations
    // ==========================================
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Optional: to animate only once
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // ==========================================
    // 4. Contact Form Logic
    // ==========================================
    // ADD YOUR GOOGLE FORM URL HERE
    // Example: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform"
    const GOOGLE_FORM_URL = "PASTE_GOOGLE_FORM_LINK_HERE";

    const openFormBtn = document.getElementById('open-form-btn');
    const iframeContainer = document.getElementById('form-iframe-container');

    // Embed iframe if URL is a Google Form
    if (GOOGLE_FORM_URL && GOOGLE_FORM_URL !== "PASTE_GOOGLE_FORM_LINK_HERE") {
        if (GOOGLE_FORM_URL.includes('docs.google.com/forms') && iframeContainer) {
            iframeContainer.style.display = 'block';
            // ensure URL doesn't have existing query parameters before adding embedded=true, but appending is fine for Google Forms usually.
            const embedUrl = GOOGLE_FORM_URL.includes('?') ? GOOGLE_FORM_URL + '&embedded=true' : GOOGLE_FORM_URL + '?embedded=true';
            iframeContainer.innerHTML = `<iframe src="${embedUrl}" width="100%" height="500" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe>`;
        }
    }

    if (openFormBtn) {
        openFormBtn.addEventListener('click', () => {
            if (GOOGLE_FORM_URL && GOOGLE_FORM_URL !== "PASTE_GOOGLE_FORM_LINK_HERE") {
                window.open(GOOGLE_FORM_URL, '_blank');
            } else {
                alert("Please add your Google Form URL in script.js (GOOGLE_FORM_URL variable).");
            }
        });
    }

    // ==========================================
    // 5. Mobile Menu Toggle (Hamburger)
    // ==========================================
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinksContainer.classList.toggle('show');
            const icon = hamburger.querySelector('i');
            if (navLinksContainer.classList.contains('show')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksContainer.classList.contains('show')) {
                navLinksContainer.classList.remove('show');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Set Copyright Year
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});
