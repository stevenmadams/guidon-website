// Simple development server with clean URL routing
// Run with: node server.js

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(__dirname));

// API endpoint to check if a slug exists
app.get('/api/check-slug/:slug', async (req, res) => {
    const slug = req.params.slug;
    
    try {
        // Check missionaries
        const missionariesData = fs.readFileSync(path.join(__dirname, 'data/missionaries.json'), 'utf8');
        const missionaries = JSON.parse(missionariesData);
        const missionary = missionaries.find(m => m.slug === slug);
        
        if (missionary) {
            return res.json({ type: 'missionary', slug: slug });
        }
        
        // Check locations
        const locationsData = fs.readFileSync(path.join(__dirname, 'data/locations.json'), 'utf8');
        const locations = JSON.parse(locationsData);
        const location = locations.find(l => l.slug === slug);
        
        if (location) {
            return res.json({ type: 'location', slug: slug });
        }
        
        // Not found
        res.status(404).json({ error: 'Slug not found' });
    } catch (error) {
        console.error('Error checking slug:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Handle clean URLs - redirect to appropriate page
app.get('/:slug', (req, res, next) => {
    const slug = req.params.slug;
    
    // Skip if it's a file with extension
    if (path.extname(slug)) {
        return next();
    }
    
    // Skip known directories
    if (['assets', 'css', 'js', 'data', 'components', 'scripts', 'templates'].includes(slug)) {
        return next();
    }
    
    try {
        // Check missionaries
        const missionariesData = fs.readFileSync(path.join(__dirname, 'data/missionaries.json'), 'utf8');
        const missionaries = JSON.parse(missionariesData);
        const missionary = missionaries.find(m => m.slug === slug);
        
        if (missionary) {
            return res.redirect(`/missionary.html?slug=${slug}`);
        }
        
        // Check locations
        const locationsData = fs.readFileSync(path.join(__dirname, 'data/locations.json'), 'utf8');
        const locations = JSON.parse(locationsData);
        const location = locations.find(l => l.slug === slug);
        
        if (location) {
            return res.redirect(`/location.html?slug=${slug}`);
        }
        
        // If not found, let it fall through to 404
        next();
    } catch (error) {
        console.error('Error in routing:', error);
        next();
    }
});

// Fallback for HTML5 history API (for other routes)
app.get('*', (req, res, next) => {
    // If the request is for a file that exists, serve it
    const filePath = path.join(__dirname, req.path);
    if (fs.existsSync(filePath) && !fs.statSync(filePath).isDirectory()) {
        return next();
    }
    
    // Otherwise, serve index.html (for SPA behavior if needed)
    // Comment this out if you don't want fallback to index
    // res.sendFile(path.join(__dirname, 'index.html'));
    
    next();
});

app.listen(PORT, () => {
    console.log(`
    ✅ Guidon Ministries Development Server Running!
    
    🌐 Server: http://localhost:${PORT}
    
    📍 Clean URLs:
       http://localhost:${PORT}/adams    → Steven & Hannah Adams
       http://localhost:${PORT}/hill     → Hill Air Force Base
    
    📄 Direct URLs still work:
       http://localhost:${PORT}/missionary.html?slug=adams
       http://localhost:${PORT}/location.html?slug=hill
    
    Press Ctrl+C to stop the server
    `);
});

