// ================================
// Page Generator Utility
// ================================

/**
 * Generate a new page from the template
 * @param {string} pageTitle - The title of the page
 * @param {string} heroTitle - The hero section title
 * @param {string} heroSubtitle - The hero section subtitle
 * @param {string} pageContent - The main content HTML
 * @param {string} additionalStyles - Additional CSS links (optional)
 * @param {string} additionalScripts - Additional JavaScript (optional)
 */
function generatePage(pageTitle, heroTitle, heroSubtitle, pageContent, additionalStyles = '', additionalScripts = '') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${pageTitle} - Guidon Ministries</title>
    
    <!-- Font Awesome for icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Merriweather:wght@300;400;700&display=swap" rel="stylesheet">
    
    <!-- Main stylesheet -->
    <link rel="stylesheet" href="css/styles.css">
    
    ${additionalStyles}
</head>
<body>
    <!-- Navigation will be loaded here -->
    <div id="nav"></div>

    <!-- Hero Section -->
    <div id="page-hero" data-title="${heroTitle}" data-subtitle="${heroSubtitle}"></div>

    <!-- Main Content -->
    <main class="main-content">
        ${pageContent}
    </main>

    <!-- Footer will be loaded here -->
    <div id="footer"></div>

    <!-- JavaScript -->
    <script src="js/components.js"></script>
    ${additionalScripts}
</body>
</html>`;
}

// Example usage:
// const newPage = generatePage(
//     'Contact',
//     'Contact Us',
//     'Get in touch with our team',
//     '<section class="contact-section"><div class="container"><h2>Contact Form</h2></div></section>'
// );
