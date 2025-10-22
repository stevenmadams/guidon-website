// ================================
// URL Router for Clean URLs
// ================================

// This script handles routing for clean URLs like /adams or /hill
// and redirects to the appropriate pages

(function() {
    // Get the current path (removing leading slash)
    const path = window.location.pathname.replace(/^\//, '').replace(/\/$/, '');
    
    // Skip if we're already on a specific page
    if (path.includes('.html') || path === '') {
        return;
    }
    
    // Split path to handle potential subdirectories
    const segments = path.split('/');
    const slug = segments[segments.length - 1];
    
    // If no slug, don't do anything
    if (!slug) {
        return;
    }
    
    // Check missionaries
    fetch('data/missionaries.json')
        .then(response => response.json())
        .then(missionaries => {
            const missionary = missionaries.find(m => m.slug === slug);
            if (missionary) {
                // Redirect to missionary page with slug
                window.location.href = `missionary.html?slug=${slug}`;
                return true;
            }
            
            // If not a missionary, check locations
            return fetch('data/locations.json')
                .then(response => response.json())
                .then(locations => {
                    const location = locations.find(l => l.slug === slug);
                    if (location) {
                        // Redirect to location page with slug
                        window.location.href = `location.html?slug=${slug}`;
                        return true;
                    }
                    
                    // If neither missionary nor location, might be a 404
                    console.log('Slug not found:', slug);
                    return false;
                });
        })
        .catch(error => {
            console.error('Router error:', error);
        });
})();

