// ================================
// Guidon Ministries Website JavaScript
// ================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ================================
    // Mobile Navigation Toggle
    // ================================
    // NOTE: Mobile nav toggle is now handled in components.js
    // after the navigation component is loaded

    // ================================
    // Smooth Scrolling for Navigation Links
    // ================================
    // NOTE: Smooth scrolling is now handled in components.js
    // after the navigation component is loaded

    // ================================
    // Navbar Background on Scroll
    // ================================
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        // The navbar is loaded asynchronously, so look it up on each scroll
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class for styling
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScrollTop = scrollTop;
    });

    // ================================
    // Donate Button Handler
    // ================================
    // Donate buttons now navigate directly to donate.html
    // No special handling needed - links work naturally

    // ================================
    // Social Media Links Handler
    // ================================
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle placeholder links (YouTube for now)
            if (href === '#') {
                e.preventDefault();
                const platform = this.getAttribute('aria-label').toLowerCase();
                alert(`${platform} coming soon! Follow us on our other social platforms in the meantime.`);
            }
            // Real social media links will open normally due to target="_blank"
        });
    });

    // ================================
    // Intersection Observer for Animations
    // ================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe sections for animations
    const sectionsToAnimate = document.querySelectorAll('.mission, .hero-content');
    sectionsToAnimate.forEach(section => {
        observer.observe(section);
    });

    // ================================
    // Keyboard Navigation Enhancement
    // ================================
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        const navMenu = document.querySelector('.nav-menu');
        const navToggle = document.querySelector('.nav-toggle');
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (navToggle) navToggle.classList.remove('active');
        }
    });

    // ================================
    // Performance: Debounced Scroll Handler
    // ================================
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

    // Apply debouncing to scroll handler if needed for performance
    const debouncedScrollHandler = debounce(function() {
        // Additional scroll-based functionality can be added here
    }, 10);

    window.addEventListener('scroll', debouncedScrollHandler);

    // ================================
    // Initialize Carousel
    // ================================
    initializeCarousel();

    // ================================
    // Console Welcome Message
    // ================================
    console.log('🚩 Guidon Website Loaded Successfully');
    console.log('Serving with Purpose, Leading with Faith');
});

// ================================
// Additional Utility Functions
// ================================

// Function to handle form submissions (for future contact forms)
function handleFormSubmission(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Form validation and submission logic would go here
        console.log('Form submission handled');
    });
}

// Function to lazy load images (for future image content)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if images with data-src exist
if (document.querySelectorAll('img[data-src]').length > 0) {
    lazyLoadImages();
}

// ================================
// Carousel Functionality
// ================================
function initializeCarousel() {
    const track = document.getElementById('carousel-track');
    
    if (!track) return; // Exit if carousel doesn't exist on this page
    
    // The carousel now uses pure CSS animations
    // No JavaScript needed for the infinite scroll effect
}
