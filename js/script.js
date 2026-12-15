// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');

if (cursor && cursorDot && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;

        cursor.style.left = `${cursorX - 10}px`;
        cursor.style.top = `${cursorY - 10}px`;
        cursorDot.style.left = `${mouseX - 3}px`;
        cursorDot.style.top = `${mouseY - 3}px`;

        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Hover effects
    document.querySelectorAll('a, button, .showcase-card, .service-card, .skill-card, .quote-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// Scroll Progress Bar
const scrollProgress = document.querySelector('.scroll-progress-bar');
const navLinks = document.querySelectorAll('.nav-menu .nav-link');
const navSections = document.querySelectorAll('section[id]');
const parallaxShapes = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ? document.querySelectorAll('.gradient-shape')
    : [];
let scrollDepth = 0;
let scrollFramePending = false;
let activeSectionId = '';

window.addEventListener('scroll', () => {
    if (scrollFramePending) return;
    scrollFramePending = true;

    window.requestAnimationFrame(() => {
        scrollFramePending = false;
        const scrollTop = window.scrollY;
        const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const scrollPercent = Math.min(100, (scrollTop / docHeight) * 100);
        scrollDepth = Math.max(scrollDepth, scrollPercent);

        if (scrollProgress) {
            scrollProgress.style.transform = `scaleX(${scrollPercent / 100})`;
        }

        let currentSection = '';
        navSections.forEach(section => {
            if (scrollTop >= section.offsetTop - 200) {
                currentSection = section.id;
            }
        });

        if (currentSection !== activeSectionId) {
            activeSectionId = currentSection;
            navLinks.forEach(link => {
                const targetId = link.getAttribute('href')?.split('#').pop();
                link.classList.toggle('active', targetId === currentSection);
            });
        }

        parallaxShapes.forEach((shape, index) => {
            shape.style.transform = `translateY(${-scrollTop * (index + 1) * 0.5}px)`;
        });
    });
}, { passive: true });

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        const isOpen = navMenu.style.display === 'flex';
        navMenu.style.display = isOpen ? 'none' : 'flex';
        hamburger.setAttribute('aria-expanded', String(!isOpen));
        hamburger.classList.toggle('active', !isOpen);
    });
}

const dropdownToggles = document.querySelectorAll('.nav-dropdown-toggle');
dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        const dropdown = toggle.closest('.nav-dropdown');
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

        dropdownToggles.forEach(otherToggle => {
            const otherDropdown = otherToggle.closest('.nav-dropdown');
            otherDropdown.classList.remove('open');
            otherToggle.setAttribute('aria-expanded', 'false');
        });

        if (!isExpanded) {
            dropdown.classList.add('open');
            toggle.setAttribute('aria-expanded', 'true');
        }
    });
});

// Theme toggle (light/dark)
const themeToggle = document.getElementById('theme-toggle');
const storedTheme = localStorage.getItem('theme');

const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = themeToggle?.querySelector('i');
    if (icon) {
        icon.classList.remove('fa-sun', 'fa-moon');
        icon.classList.add(theme === 'light' ? 'fa-sun' : 'fa-moon');
    }
};

const getPreferredTheme = () => {
    if (storedTheme) return storedTheme;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
};

const setTheme = (theme) => {
    applyTheme(theme);
    localStorage.setItem('theme', theme);
};

const initialTheme = getPreferredTheme();
setTheme(initialTheme);

const professionalRole = document.getElementById('professional-role');
if (professionalRole) {
    const roles = ['Graphic Designer', 'Web Developer', 'Freelancer', "Teacher"];
    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    const animateRole = () => {
        const role = roles[roleIndex];
        characterIndex += deleting ? -1 : 1;
        professionalRole.textContent = role.slice(0, characterIndex);

        let delay = deleting ? 55 : 100;
        if (deleting && characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        } else if (!deleting && characterIndex === role.length) {
            deleting = true;
            delay = 1400;
        }

        setTimeout(animateRole, delay);
    };

    professionalRole.textContent = '';
    animateRole();
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const newTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });
}

// Close menu when link is clicked (mobile only)
const isMobileOpen = () => window.innerWidth <= 768 && window.getComputedStyle(navMenu).display !== 'none';

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (link.id === 'theme-toggle' || link.classList.contains('nav-dropdown-toggle')) return;
        if (!isMobileOpen()) return;
        navMenu.style.display = 'none';
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        dropdownToggles.forEach(toggle => {
            toggle.closest('.nav-dropdown').classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
});

const footerRecentBlogs = document.getElementById('footer-recent-blogs');

const renderFooterRecentBlogs = () => {
    if (!footerRecentBlogs) return;

    const recentArticles = Array.isArray(window.mediumArticlesData)
        ? window.mediumArticlesData.filter(article =>
            article &&
            typeof article.title === 'string' &&
            article.title.trim() &&
            typeof article.url === 'string' &&
            article.url.trim()
        ).slice(0, 7)
        : [];

    if (!recentArticles.length) return;

    const items = recentArticles.map(article => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = article.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = article.title;
        item.append(link);
        return item;
    });

    footerRecentBlogs.replaceChildren(...items);
};

if (footerRecentBlogs) {
    const loadRecentArticles = () => {
        if (window.mediumArticlesData || footerRecentBlogs.dataset.loading) return;
        footerRecentBlogs.dataset.loading = 'true';
        const script = document.createElement('script');
        script.src = 'js/medium-articles-data.js';
        script.async = true;
        script.onload = renderFooterRecentBlogs;
        document.head.append(script);
    };

    if ('IntersectionObserver' in window) {
        const articleObserver = new IntersectionObserver((entries, observer) => {
            if (entries.some(entry => entry.isIntersecting)) {
                observer.disconnect();
                loadRecentArticles();
            }
        }, { rootMargin: '400px' });
        articleObserver.observe(footerRecentBlogs);
    } else if ('requestIdleCallback' in window) {
        window.requestIdleCallback(loadRecentArticles, { timeout: 3000 });
    } else {
        window.setTimeout(loadRecentArticles, 1500);
    }
}

// Contact form submission
const contactForm = document.querySelector('.contact-form');
const serviceSelect = document.getElementById('service');
const otherServiceField = document.getElementById('other-service');

const updateOtherServiceVisibility = () => {
    if (!serviceSelect || !otherServiceField) return;
    if (serviceSelect.value === 'other') {
        otherServiceField.style.display = 'block';
        otherServiceField.required = true;
    } else {
        otherServiceField.style.display = 'none';
        otherServiceField.required = false;
        otherServiceField.value = '';
    }
};

if (serviceSelect) {
    serviceSelect.addEventListener('change', updateOtherServiceVisibility);
}

if (contactForm) {
    updateOtherServiceVisibility();

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const budget = document.getElementById('budget').value;
        const otherService = document.getElementById('other-service').value;
        const message = document.getElementById('message').value;

        // Validate form
        if (name && email && service && message && (service !== 'other' || otherService)) {
            const selectedService = service === 'other' ? `Other - ${otherService}` : service;

            // Create mailto link with all fields
            const emailBody = `Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Service Interested In: ${selectedService}
Budget: ${budget || 'Not provided'}

Project Details:
${message}`;

            const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ruskinnnbk%40gmail.com&su=${encodeURIComponent(`New Project Inquiry from ${name}`)}&body=${encodeURIComponent(emailBody)}`;

            // Open Gmail with a ready-to-send draft
            window.open(gmailComposeUrl, '_blank', 'noopener');

            // Reset form
            contactForm.reset();
            updateOtherServiceVisibility();

            // Show success message
            showNotification('Gmail is opening with your message ready to send.');
        } else {
            showNotification('Please fill in all fields', 'error');
        }
    });
}

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background-color: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        font-weight: 500;
        z-index: 2000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(30px);
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll for navigation links (offset by fixed navbar height)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        const target = href !== '#' ? document.querySelector(href) : null;
        if (target) {
            e.preventDefault();
            const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe skill cards
document.querySelectorAll('.skill-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.6s ease ${(index * 0.1) + 0.2}s, transform 0.6s ease ${(index * 0.1) + 0.2}s`;
    observer.observe(card);
});

// Observe portfolio items - removed since we use CSS animations now

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

const toolsMarquee = document.querySelector('.tools-marquee');
if (toolsMarquee) {
    if ('IntersectionObserver' in window) {
        const marqueeObserver = new IntersectionObserver(([entry]) => {
            toolsMarquee.classList.toggle('is-visible', entry.isIntersecting);
        }, { rootMargin: '100px 0px' });
        marqueeObserver.observe(toolsMarquee);
    } else {
        toolsMarquee.classList.add('is-visible');
    }
}

// Add active state styling to nav links
const style2 = document.createElement('style');
style2.textContent = `
    .nav-link.active {
        color: var(--primary-color);
        border-bottom: 2px solid var(--primary-color);
        padding-bottom: 0.5rem;
    }
`;
document.head.appendChild(style2);

// Track form interactions for conversion tracking
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function(e) {
        // Log CTA clicks for analytics (can be replaced with Google Analytics)
        console.log('CTA Clicked:', this.textContent);
    });
});

// Track time on page
let pageStartTime = Date.now();
window.addEventListener('beforeunload', () => {
    const timeOnPage = (Date.now() - pageStartTime) / 1000; // in seconds
    console.log('Time on page:', timeOnPage, 'seconds');
    console.log('Scroll depth:', Math.round(scrollDepth), '%');
});

document.addEventListener('DOMContentLoaded', () => {
    // Fetch and display quotes
    const quotesContainer = document.getElementById('quotes-container');
    if (quotesContainer) {
        fetch('https://api.quotable.io/quotes/random?tags=design,motivation,growth&limit=3')
            .then(response => response.json())
            .then(quotes => {
                quotesContainer.innerHTML = quotes.map((quote, index) => `
                    <div class="quote-card" style="opacity: 0; transform: translateY(20px); animation: fadeInUp 0.8s ease ${(index * 0.2) + 0.5}s both;">
                        <blockquote>"${quote.content}"</blockquote>
                        <cite>— ${quote.author}</cite>
                    </div>
                `).join('');
            })
            .catch(error => {
                console.error('Error fetching quotes:', error);
                quotesContainer.innerHTML = '<p>Unable to load quotes at this time.</p>';
            });
    }

    const loader = document.getElementById('page-loader');
    if (loader) {
        loader.classList.add('loaded');
        setTimeout(() => loader.remove(), 500);
    }
});

console.log('Portfolio website loaded successfully!');

