// Website Navigation System
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');
const navTabInputs = document.querySelectorAll('.nav-tab-input');

let syncingNavFromScroll = false;

// Instant scroll keeps nav + in-page jumps snappy (global smooth scrolling was making this feel slow)
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navHeight = document.querySelector('.main-navbar').offsetHeight;
        const sectionPosition = section.offsetTop - navHeight;
        window.scrollTo({
            top: sectionPosition,
            behavior: 'auto'
        });
    }
    setNavTabForSection(sectionId);
}

function setNavTabForSection(sectionId) {
    const input = document.getElementById(`nav-tab-${sectionId}`);
    if (!input || input.checked) return;
    syncingNavFromScroll = true;
    input.checked = true;
    syncingNavFromScroll = false;
}

// Update active tab from scroll position
function updateActiveNav() {
    const sections = document.querySelectorAll('.section, .hero-section');
    const navHeight = document.querySelector('.main-navbar').offsetHeight;
    const scrollPosition = window.scrollY + navHeight + 100;
    let activeId = null;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            activeId = sectionId;
        }
    });

    if (activeId) {
        setNavTabForSection(activeId);
    }
}

navTabInputs.forEach(input => {
    input.addEventListener('change', () => {
        if (syncingNavFromScroll || !input.checked) return;
        const sectionId = input.dataset.section;
        if (sectionId) {
            scrollToSection(sectionId);
            if (navMenu && navMenu.classList.contains('mobile-open')) {
                navMenu.classList.remove('mobile-open');
                mobileMenuBtn.classList.remove('active');
            }
        }
    });
});

document.querySelector('.brand')?.addEventListener('click', () => {
    scrollToSection('home');
});

// Mobile menu toggle
if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-open');
        mobileMenuBtn.classList.toggle('active');
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu && mobileMenuBtn && !navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        navMenu.classList.remove('mobile-open');
        mobileMenuBtn.classList.remove('active');
    }
});

// Update active nav on scroll
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateActiveNav();
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

// Set initial active nav
window.addEventListener('load', () => {
    updateActiveNav();
});

// Form submission handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Show success message
        showNotification('Message sent! We\'ll get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.app-notification');
    if (existing) {
        existing.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `app-notification app-notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animations
document.querySelectorAll('.service-card, .feature-card, .stat-card, .contact-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Handle service card buttons
document.querySelectorAll('.service-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        scrollToSection('contact');
    });
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    // ESC to close mobile menu
    if (e.key === 'Escape' && navMenu?.classList.contains('mobile-open')) {
        navMenu.classList.remove('mobile-open');
        mobileMenuBtn?.classList.remove('active');
    }
});

// Performance optimization: Lazy load animations
const lazyAnimate = (element) => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    observer.observe(element);
};

// Apply lazy animation to floating pieces
document.querySelectorAll('.floating-piece').forEach(piece => {
    piece.style.animationPlayState = 'paused';
    lazyAnimate(piece);
});

