# Development Server Setup for Clean URLs

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install Express.js which is needed for the development server.

### 2. Start the Server

```bash
npm start
```

Or:

```bash
node server.js
```

### 3. Access Clean URLs

Your site will be running at `http://localhost:3000`

**Clean URLs now work!**
- `http://localhost:3000/adams` → Steven & Hannah Adams page
- `http://localhost:3000/hill` → Hill Air Force Base page

**Traditional URLs still work:**
- `http://localhost:3000/missionary.html?slug=adams`
- `http://localhost:3000/location.html?slug=hill`

## How It Works

The `server.js` file:
1. Serves all static files (HTML, CSS, JS, images)
2. Intercepts clean URL requests like `/adams`
3. Reads the JSON data to find matching slugs
4. Redirects to the appropriate page with the slug parameter

## Why Do I Need This?

When you navigate directly to `/adams`, your browser makes a request to the server for a file called `adams`. Without server-side routing:
- The server returns a 404 (file not found)
- JavaScript never gets a chance to run

With this server:
- The server recognizes `/adams` as a slug
- Redirects to `missionary.html?slug=adams`
- The page loads correctly!

## For Production

For production deployment, you'll need similar routing configuration:

### Apache (.htaccess)
Already included! The `.htaccess` file handles routing on Apache servers.

### Nginx
Add to your nginx config:
```nginx
location / {
    try_files $uri $uri/ /index.html;
}

location ~ ^/([a-z0-9\-]+)$ {
    # Check if it's a missionary or location slug
    # Redirect accordingly
}
```

### Node.js/Express
Use the `server.js` file in production, or integrate it into your existing Node app.

### Static Hosts (Netlify, Vercel)
These platforms support redirects via configuration files:

**netlify.toml:**
```toml
[[redirects]]
  from = "/:slug"
  to = "/missionary.html?slug=:slug"
  status = 200
  force = false
  conditions = {Role = ["missionary"]}
```

## Troubleshooting

### Port 3000 already in use?
Change the port in `server.js`:
```javascript
const PORT = process.env.PORT || 8080; // Use 8080 instead
```

Or set environment variable:
```bash
PORT=8080 npm start
```

### Clean URLs not working?
1. Make sure the server is running (`npm start`)
2. Check that your slug exists in `data/missionaries.json` or `data/locations.json`
3. Verify the slug matches exactly (case-sensitive)

### Need to add a new slug?
Just update the JSON files - no server restart needed! The server reads the files on each request.

## Alternative: Client-Side Only

If you can't use a Node server, you can still use query parameters:
- `missionary.html?slug=adams`
- `location.html?slug=hill`

These work without any server configuration!

