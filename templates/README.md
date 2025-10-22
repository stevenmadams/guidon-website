# Page Templates & Components

This directory contains reusable templates and components to follow the DRY (Don't Repeat Yourself) principle.

## Page Template

### `page-template.html`
A complete HTML page template that includes:
- Standard DOCTYPE and meta tags
- Font Awesome 6.5.1
- Google Fonts (Cinzel & Merriweather)
- Main stylesheet
- Navigation placeholder
- Hero section placeholder
- Main content area
- Footer placeholder
- Components JavaScript

### Usage
1. Copy `page-template.html` to create a new page
2. Replace the placeholder values:
   - `{{PAGE_TITLE}}` - Page title
   - `{{HERO_TITLE}}` - Hero section title
   - `{{HERO_SUBTITLE}}` - Hero section subtitle
   - `{{PAGE_CONTENT}}` - Main page content
   - `{{ADDITIONAL_STYLES}}` - Extra CSS links (optional)
   - `{{ADDITIONAL_SCRIPTS}}` - Extra JavaScript (optional)

## JavaScript Page Generator

### `js/page-generator.js`
A utility function to programmatically generate pages from the template.

### Usage
```javascript
const newPage = generatePage(
    'Contact',                    // Page title
    'Contact Us',                // Hero title
    'Get in touch with our team', // Hero subtitle
    '<section class="contact-section"><div class="container"><h2>Contact Form</h2></div></section>', // Content
    '<link rel="stylesheet" href="custom.css">', // Additional styles (optional)
    '<script src="custom.js"></script>'          // Additional scripts (optional)
);
```

## Benefits

1. **DRY Principle**: No more repeating header elements across pages
2. **Consistency**: All pages use the same fonts, stylesheets, and structure
3. **Maintainability**: Update fonts or styles in one place
4. **Speed**: Faster page creation with templates
5. **Quality**: Reduced chance of missing elements or typos

## Current Pages Using This System

All pages should use this template system going forward. Existing pages can be updated to use the template structure.
