# URL Routing with Slugs

## Overview

This system allows you to use clean URLs like `guidonministries.org/adams` or `guidonministries.org/hill` instead of query parameters like `missionary.html?id=1`.

## How It Works

### 1. Slug Fields in JSON Data

Each missionary and location now has a `slug` field:

**missionaries.json:**
```json
{
  "id": "1",
  "slug": "adams",
  "name": "Steven & Hannah Adams",
  ...
}
```

**locations.json:**
```json
{
  "id": "1",
  "slug": "hill",
  "name": "Hill Air Force Base",
  ...
}
```

### 2. Router Script (`js/router.js`)

The router script runs on every page load and:
- Checks if the current URL path matches a slug (e.g., `/adams`)
- Fetches the missionaries.json and locations.json data
- If a matching slug is found, redirects to the appropriate page with the slug parameter
- Example: `/adams` → `missionary.html?slug=adams`

### 3. Updated Page Scripts

Both `missionary.html` and `location.html` now support:
- Legacy ID-based URLs: `missionary.html?id=1`
- New slug-based URLs: `missionary.html?slug=adams`

The pages check for both parameters and find the correct data by either method.

### 4. Server Configuration (`.htaccess`)

For Apache servers, the `.htaccess` file is included for future server-side routing if needed.

## Usage

### Adding a New Missionary

1. Add to `data/missionaries.json`:
```json
{
  "id": "2",
  "slug": "smith",  // URL will be /smith
  "name": "John Smith",
  ...
}
```

2. The missionary will automatically be accessible at:
   - `yoursite.com/smith`
   - `missionary.html?slug=smith`
   - `missionary.html?id=2` (legacy)

### Adding a New Location

1. Add to `data/locations.json`:
```json
{
  "id": "2",
  "slug": "travis",  // URL will be /travis
  "name": "Travis Air Force Base",
  ...
}
```

2. The location will automatically be accessible at:
   - `yoursite.com/travis`
   - `location.html?slug=travis`
   - `location.html?id=2` (legacy)

## Slug Guidelines

**Good slugs:**
- `adams` - simple last name
- `hill` - simple location identifier
- `smith-family` - family unit with hyphen
- `fort-bragg` - multi-word location

**Bad slugs:**
- `Steven Adams` - no spaces
- `smith&jones` - no special characters
- `ADAMS` - use lowercase
- `missionary-1` - use meaningful names, not IDs

## Testing

1. **Local testing:** The router works with file:// protocol, but some features may require a local server
2. **Development server:** Use Python's built-in server:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000/adams`

3. **Production:** Upload all files including `.htaccess` to your web server

## Backwards Compatibility

All existing links using IDs (`missionary.html?id=1`) will continue to work. The system supports both methods simultaneously.

## URL Structure

```
yoursite.com/
├── index.html              (home page)
├── /adams                  → redirects to missionary.html?slug=adams
├── /hill                   → redirects to location.html?slug=hill
├── missionary.html?id=1    ✅ Legacy ID method still works
├── missionary.html?slug=adams  ✅ Slug method works
└── location.html?slug=hill     ✅ Slug method works
```

## Troubleshooting

**Clean URLs not working?**
1. Make sure `js/router.js` is included on your index page
2. Check browser console for errors
3. Ensure JSON files are accessible and properly formatted
4. For production, verify `.htaccess` is uploaded (Apache servers)

**404 errors on clean URLs?**
- The router script handles this client-side, so direct navigation to `/adams` might show a 404 initially before the router runs
- For server-side handling, configure your web server or use the `.htaccess` file

## Future Enhancements

- Server-side routing for better SEO
- Custom 404 page for invalid slugs
- Automatic slug generation from names
- Slug validation and duplicate detection

