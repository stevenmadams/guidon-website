// ================================
// Component Loader for Static HTML
// ================================

let navigationInitialized = false;

document.addEventListener('DOMContentLoaded', function() {
    loadComponents();
});

function loadComponents() {
    // Load header
    loadHeader();
    
    // Load navigation
    loadComponent('nav', 'components/nav.html');
    
    // Load footer
    loadComponent('footer', 'components/footer.html');
    
    // Load page hero if it exists
    const heroContainer = document.getElementById('page-hero');
    if (heroContainer) {
        const title = heroContainer.getAttribute('data-title');
        const subtitle = heroContainer.getAttribute('data-subtitle');
        loadPageHero('page-hero', title, subtitle);
    }
}

function loadHeader() {
    // This function is a placeholder for future header component loading
    // For now, we'll rely on each page having the correct head elements
    console.log('✅ Header loading (placeholder)');
}

function loadPageHero(containerId, title, subtitle) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error('❌ Page hero container not found!');
        return;
    }
    
    console.log('✅ Loading page hero with title:', title);
    console.log('📝 Subtitle:', subtitle);
    console.log('🔥 UPDATED VERSION - FONT FAMILY ADDED');
    
    const heroHTML = `
        <section class="page-hero patriotic-bg">
            <div class="container">
                <div class="page-hero-content">
                    <h1 class="page-title">${title}</h1>
                    <div class="page-subtitle" style="display: block !important; font-family: 'Merriweather', serif !important; font-size: 18px !important; font-weight: 300 !important; line-height: 30.6px !important; width: 100% !important; max-width: 900px !important; margin: 0 auto !important; color: rgba(250, 243, 227, 0.9) !important; text-align: center !important; padding: 0 2rem !important; letter-spacing: 0.18px !important; box-sizing: border-box !important;">${subtitle}</div>
                </div>
            </div>
        </section>
    `;
    
    container.innerHTML = heroHTML;
    console.log('✅ Hero HTML injected');
    console.log('🔍 Subtitle element:', container.querySelector('.page-subtitle'));
}

function loadComponent(containerId, filePath) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.warn(`Container with id "${containerId}" not found`);
        return;
    }

    // Check if we're running from a file:// protocol (local development)
    if (window.location.protocol === 'file:') {
        // For local development, load components inline
        loadComponentInline(containerId);
        return;
    }

    // For web servers, use fetch
    fetch(filePath)
        .then(response => {
            if (!response.ok && response.status !== 304) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(html => {
            container.innerHTML = html;
            
            // Re-initialize any JavaScript that might be needed for the loaded content
            initializeLoadedContent();
        })
        .catch(error => {
            console.error(`Error loading component ${filePath}:`, error);
            // Fallback: load inline components
            loadComponentInline(containerId);
        });
}

function loadComponentInline(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (containerId === 'nav') {
        container.innerHTML = `
            <!-- Navigation -->
            <nav class="navbar">
                <div class="nav-container">
                    <div class="nav-logo">
                        <a href="index.html">
                            <img src="assets/images/logos/Full Gold.png" alt="Guidon" class="nav-logo-img">
                        </a>
                    </div>
                    <div class="nav-menu">
                        <a href="index.html" class="nav-link">Home</a>
                        <a href="about.html" class="nav-link">About</a>
                        <a href="locations.html" class="nav-link">Find Us</a>
                        <a href="donate.html" class="nav-link nav-donate-btn">Donate</a>
                    </div>
                    <div class="nav-toggle">
                        <span class="bar"></span>
                        <span class="bar"></span>
                        <span class="bar"></span>
                    </div>
                </div>
            </nav>
        `;
    }
    
    // Initialize the loaded content
    initializeLoadedContent();
}

function initializeLoadedContent() {
    console.log('🔧 Initializing loaded content...');
    
    // Only initialize navigation once
    if (navigationInitialized) {
        console.log('⚠️ Navigation already initialized, skipping...');
        return;
    }
    
    // Mobile navigation toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    console.log('📍 navToggle:', navToggle);
    console.log('📍 navMenu:', navMenu);

    if (navToggle && navMenu) {
        console.log('✅ Setting up mobile menu...');
        
        navToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('🔥 CLICKED!');
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            console.log('Classes after toggle:', navMenu.className);
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
        
        navigationInitialized = true;
        console.log('✅ Navigation initialized!');
    }
    
    // Add smooth scrolling for internal anchor links
    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Only handle internal links (starting with #)
                if (href && href.startsWith('#') && href !== '#') {
                    e.preventDefault();
                    
                    const targetSection = document.querySelector(href);
                    if (targetSection) {
                        const navbar = document.querySelector('.navbar');
                        const navHeight = navbar ? navbar.offsetHeight : 0;
                        const targetPosition = targetSection.offsetTop - navHeight;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }

    // Re-initialize social media links handler for loaded footer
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
}
