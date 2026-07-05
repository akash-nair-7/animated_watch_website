// ========================================
// SMOOTH SCROLLING & NAVIGATION
// ========================================

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// SCROLL ANIMATIONS
// ========================================

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-active');
        }
    });
}, observerOptions);

// Add fade-in class to elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.about-card, .watch-card, .feature-item, .why-card, .testimonial-card'
    );

    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// ========================================
// PARALLAX EFFECT FOR HERO SECTION
// ========================================

let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

function animateParallax() {
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    const heroWatch = document.querySelector('.hero-watch');
    if (heroWatch) {
        heroWatch.style.transform = `translate(${targetX * 20}px, ${targetY * 20}px)`;
    }

    // Move lava orbs
    const orbs = document.querySelectorAll('.lava-glow-orb');
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 10;
        orb.style.transform = `translate(${targetX * speed}px, ${targetY * speed}px)`;
    });

    requestAnimationFrame(animateParallax);
}

animateParallax();

// ========================================
// DYNAMIC GLOW EFFECT ON WATCH CARDS
// ========================================

const watchCards = document.querySelectorAll('.watch-card');

watchCards.forEach(card => {
    const imageWrapper = card.querySelector('.watch-image-wrapper');

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        const glowEffect = card.querySelector('.watch-glow-effect');
        if (glowEffect) {
            glowEffect.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255, 107, 53, 0.4), transparent 60%)`;
        }
    });

    card.addEventListener('mouseleave', () => {
        const glowEffect = card.querySelector('.watch-glow-effect');
        if (glowEffect) {
            glowEffect.style.background = `radial-gradient(circle, rgba(255, 107, 53, 0.3), transparent 70%)`;
        }
    });
});

// ========================================
// SCROLL PROGRESS INDICATOR
// ========================================

window.addEventListener('scroll', () => {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        const scrolled = window.scrollY;
        if (scrolled > 100) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    }
});

// ========================================
// CTA BUTTON GLOW ANIMATION
// ========================================

const ctaButtons = document.querySelectorAll('.cta-button');

ctaButtons.forEach(button => {
    button.addEventListener('mouseenter', function (e) {
        const buttonGlow = this.querySelector('.button-glow');
        if (buttonGlow) {
            buttonGlow.style.opacity = '1';
        }
    });

    button.addEventListener('mouseleave', function (e) {
        const buttonGlow = this.querySelector('.button-glow');
        if (buttonGlow) {
            buttonGlow.style.opacity = '0';
        }
    });

    button.addEventListener('click', function (e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        this.appendChild(ripple);

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        setTimeout(() => ripple.remove(), 600);
    });
});

// ========================================
// ANIMATED COUNTER FOR STATS (if needed)
// ========================================

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ========================================
// WATCH CARD INTERACTIONS
// ========================================

const watchCtaButtons = document.querySelectorAll('.watch-cta');

watchCtaButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const watchCard = this.closest('.watch-card');
        const watchName = watchCard.querySelector('.watch-name').textContent;

        // Pulse animation
        watchCard.style.animation = 'pulse 0.5s ease-in-out';
        setTimeout(() => {
            watchCard.style.animation = '';
        }, 500);

        // In a real scenario, this would open a modal or navigate to product page
        console.log(`Viewing details for: ${watchName}`);
    });
});

// ========================================
// SECTION REVEAL ANIMATIONS
// ========================================

const sections = document.querySelectorAll('section');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    section.classList.add('section-hidden');
    sectionObserver.observe(section);
});

// ========================================
// LAVA GLOW ORBS ANIMATION
// ========================================

const lavaOrbs = document.querySelectorAll('.lava-glow-orb, .cta-glow-orb');

function animateLavaOrbs() {
    lavaOrbs.forEach((orb, index) => {
        const time = Date.now() * 0.001;
        const offset = index * 2;

        const x = Math.sin(time * 0.3 + offset) * 50;
        const y = Math.cos(time * 0.2 + offset) * 50;
        const scale = 1 + Math.sin(time * 0.5 + offset) * 0.1;

        orb.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    });

    requestAnimationFrame(animateLavaOrbs);
}

animateLavaOrbs();

// ========================================
// CSS ANIMATIONS (Added dynamically)
// ========================================

// Add CSS for fade-in animation
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    .fade-in-active {
        opacity: 1;
        transform: translateY(0);
    }
    
    .section-hidden {
        opacity: 0.3;
        transform: translateY(20px);
        transition: opacity 0.8s ease-out, transform 0.8s ease-out;
    }
    
    .section-visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.02);
        }
    }
`;
document.head.appendChild(style);

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize
const handleResize = debounce(() => {
    // Recalculate positions if needed
    console.log('Window resized');
}, 250);

window.addEventListener('resize', handleResize);

// ========================================
// LOADING ANIMATION
// ========================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Fade in hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease-out';
    }
});

// Add loading styles
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(loadingStyle);

console.log('AURUM Premium Watches - Website Loaded Successfully');
