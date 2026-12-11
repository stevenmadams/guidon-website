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
        loadPageHero('page-hero', title, subtitle, heroContainer.getAttribute('data-photo'));
    }
}

function loadHeader() {
    // This function is a placeholder for future header component loading
    // For now, we'll rely on each page having the correct head elements
}

const HERO_PHOTOS = {
    'hill-hangar': { pos: 'center 62%', credit: 'Base Operations and the control tower at Hill Air Force Base. U.S. Air Force photo.' },
    'f35-takeoff': { pos: '60% 40%', credit: 'An F-35A of the 388th Fighter Wing departs Hill AFB. U.S. Air Force photo by Capt. Kippun Sumner.' },
    'f35-night': { pos: 'center 55%', credit: 'An F-35A on the flightline at Hill AFB. U.S. Air Force photo.' },
    'f35-formation': { pos: 'center 50%', credit: 'F-35As from the 388th and 419th Fighter Wings over the Utah Test and Training Range. U.S. Air Force photo by Staff Sgt. Cory Payne.' }
};

function photoCreditHTML(credit) {
    return `<button type="button" class="photo-credit" aria-label="Photo credit"><span class="photo-credit-icon" aria-hidden="true">i</span><span class="photo-credit-text">${credit}</span></button>`;
}

function loadPageHero(containerId, title, subtitle, photo) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error('❌ Page hero container not found!');
        return;
    }
    
    
    const key = HERO_PHOTOS[photo] ? photo : 'hill-hangar';
    const hp = Object.assign({ file: key }, HERO_PHOTOS[key]);
    const heroHTML = `
        <section class="page-hero patriotic-bg has-photo" style="--hero-img:url('/assets/images/hill/${hp.file}.jpg');--hero-pos:${hp.pos}">
            ${photoCreditHTML(hp.credit)}
            <div class="container">
                <div class="page-hero-content">
                    <h1 class="page-title">${title}</h1>
                    <div class="page-subtitle" style="display: block !important; font-family: 'Merriweather', serif !important; font-size: 18px !important; font-weight: 300 !important; line-height: 30.6px !important; width: 100% !important; max-width: 900px !important; margin: 0 auto !important; color: rgba(250, 243, 227, 0.9) !important; text-align: center !important; padding: 0 2rem !important; letter-spacing: 0.18px !important; box-sizing: border-box !important;">${subtitle}</div>
                </div>
            </div>
        </section>
    `;
    
    container.innerHTML = heroHTML;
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
            container.querySelectorAll('.footer-year').forEach(el => { el.textContent = new Date().getFullYear(); });
            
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
            <a href="pillars.html" class="nav-link">Four Pillars</a>
                        <a href="join.html" class="nav-link">Join</a>
            <a href="partner.html" class="nav-link">Partner</a>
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
    
    // Only initialize navigation once
    if (navigationInitialized) {
        return;
    }
    
    // Mobile navigation toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');


    if (navToggle && navMenu) {
        
        navToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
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

// "Get involved" anywhere on the site opens the Hill AFB chooser popup.
(function () {
    function isInvolve(a) {
        return a.hasAttribute('data-involve') || /^\s*get involved\b/i.test(a.textContent || '');
    }
    function dialog() {
        var dlg = document.getElementById('involve-dialog');
        if (dlg) return dlg;
        dlg = document.createElement('dialog');
        dlg.id = 'involve-dialog';
        dlg.className = 'involve-dialog';
        dlg.setAttribute('aria-labelledby', 'involve-title');
        dlg.innerHTML =
            '<button type="button" class="involve-close" aria-label="Close" data-close>&times;</button>' +
            '<p class="hp-label">Get involved</p>' +
            '<h2 id="involve-title">Stationed at Hill AFB, Utah?</h2>' +
            '<div class="involve-actions">' +
            '<a href="join.html" class="btn btn-gold">Yes</a>' +
            '<a href="partner.html" class="btn btn-navy">No</a>' +
            '</div>';
        dlg.addEventListener('click', function (e) {
            if (e.target === dlg || e.target.hasAttribute('data-close')) dlg.close();
        });
        document.body.appendChild(dlg);
        return dlg;
    }
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a, button');
        if (!a || !isInvolve(a) || a.closest('.involve-dialog')) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        var dlg = dialog();
        if (typeof dlg.showModal !== 'function') return; // old browsers just follow the link
        e.preventDefault();
        dlg.showModal();
    });
})();

// Any call or text link to Steven opens a small "Text or call?" chooser.
(function () {
    var NUM = '2399139080', SHOW = '(239) 913-9080';
    function isPhone(a) {
        var h = (a.getAttribute('href') || '').replace(/\D/g, '');
        return /^(sms|tel):/i.test(a.getAttribute('href') || '') && h.indexOf(NUM) !== -1;
    }
    function dialog() {
        var dlg = document.getElementById('reach-dialog');
        if (dlg) return dlg;
        dlg = document.createElement('dialog');
        dlg.id = 'reach-dialog';
        dlg.className = 'involve-dialog reach-dialog';
        dlg.setAttribute('aria-labelledby', 'reach-title');
        dlg.innerHTML =
            '<button type="button" class="involve-close" aria-label="Close" data-close>&times;</button>' +
            '<p class="hp-label">Connect with Steven</p>' +
            '<h2 id="reach-title">Text or call?</h2>' +
            '<div class="involve-actions">' +
            '<a href="sms:+1' + NUM + '" class="btn btn-gold" data-reach-text>Text</a>' +
            '<a href="tel:+1' + NUM + '" class="btn btn-navy">Call</a>' +
            '</div>' +
            '<p class="reach-number">' + SHOW + '</p>';
        dlg.addEventListener('click', function (e) {
            if (e.target === dlg || e.target.hasAttribute('data-close')) dlg.close();
        });
        document.body.appendChild(dlg);
        return dlg;
    }
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a');
        if (!a || !isPhone(a) || a.closest('.reach-dialog')) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        var dlg = dialog();
        if (typeof dlg.showModal !== 'function') return;
        e.preventDefault();
        // keep any prefilled text message from the link that was tapped
        var href = a.getAttribute('href') || '';
        var body = /body=/.test(href) ? href.slice(href.indexOf('?')) : '';
        dlg.querySelector('[data-reach-text]').setAttribute('href', 'sms:+1' + NUM + body);
        dlg.showModal();
    });
})();
