// ================================
// Template System for Reusable Components
// ================================

/**
 * Creates the standard HTML head section
 * @param {Object} pageData - Page metadata
 * @returns {string} HTML head section
 */
function createPageHead(pageData) {
    return `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${pageData.title} - Guidon Ministries</title>
    <meta name="description" content="${pageData.description}">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Merriweather:wght@300;400;700&display=swap" rel="stylesheet">
    
    <!-- Favicon -->
    <link rel="icon" type="image/png" sizes="32x32" href="assets/images/logos/Round Gold.png">
    <link rel="icon" type="image/png" sizes="16x16" href="assets/images/logos/Round Gold.png">
    <link rel="apple-touch-icon" sizes="180x180" href="assets/images/logos/Round Gold.png">
    
    <!-- Font Awesome for icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    ${pageData.includeGivebutter ? `
    <!-- Givebutter -->
    <script
      async
      src="https://widgets.givebutter.com/latest.umd.cjs?acct=LWtzPkAFTBZx1y7c&p=other"
    ></script>
    ` : ''}
    
    <!-- Main stylesheet -->
    <link rel="stylesheet" href="css/styles.css">
    `;
}

/**
 * Creates a standard page hero section
 * @param {Object} heroData - Hero section data
 * @returns {string} HTML for page hero
 */
function createPageHero(heroData) {
    return `
        <section class="page-hero patriotic-bg">
            <div class="container">
                <div class="page-hero-content">
                    <h1 class="page-title">${heroData.title}</h1>
                    <div class="page-subtitle">${heroData.subtitle}</div>
                </div>
            </div>
        </section>
    `;
}

/**
 * Creates a section intro component
 * @param {Object} introData - Intro section data
 * @returns {string} HTML for section intro
 */
function createSectionIntro(introData) {
    return `
        <div class="section-intro">
            <h2>${introData.title}</h2>
            <p>${introData.description}</p>
        </div>
    `;
}

/**
 * Creates a two-column layout section
 * @param {Object} layoutData - Two-column layout data
 * @returns {string} HTML for two-column layout
 */
function createTwoColumnLayout(layoutData) {
    return `
        <section class="two-column-section">
            <div class="container">
                <div class="two-column-layout">
                    <div class="column">
                        <h2 class="section-title">${layoutData.left.title}</h2>
                        <p class="column-description">${layoutData.left.description}</p>
                        <p class="column-detail">${layoutData.left.detail}</p>
                        <a href="${layoutData.left.link}" class="cta-button">${layoutData.left.buttonText}</a>
                    </div>
                    <div class="column">
                        <h2 class="section-title">${layoutData.right.title}</h2>
                        <p class="column-description">${layoutData.right.description}</p>
                        <p class="column-detail">${layoutData.right.detail}</p>
                        <a href="${layoutData.right.link}" class="cta-button">${layoutData.right.buttonText}</a>
                    </div>
                </div>
            </div>
        </section>
    `;
}

/**
 * Creates a card grid section
 * @param {Object} gridData - Card grid data
 * @returns {string} HTML for card grid
 */
function createCardGrid(gridData) {
    const cardsHTML = gridData.cards.map(card => `
        <div class="${gridData.cardClass}">
            <i class="${card.icon}"></i>
            <h4>${card.title}</h4>
            <p>${card.description}</p>
            ${card.link ? `<a href="${card.link}" class="${card.linkClass}">${card.linkText}</a>` : ''}
        </div>
    `).join('');

    return `
        <div class="${gridData.containerClass}">
            <div class="container">
                ${gridData.title ? `<h3>${gridData.title}</h3>` : ''}
                <div class="${gridData.gridClass}">
                    ${cardsHTML}
                </div>
            </div>
        </div>
    `;
}

/**
 * Creates a pillar card component (for donation page)
 * @param {Object} pillar - Pillar data
 * @returns {string} HTML for pillar card
 */
function createPillarCard(pillar) {
    const featuresList = pillar.features.map(feature => `<li>${feature}</li>`).join('');
    
    return `
        <div class="pillar-card">
            <i class="${pillar.icon}"></i>
            <h3>${pillar.title}</h3>
            <ul>
                ${featuresList}
            </ul>
        </div>
    `;
}

/**
 * Creates a donation method card
 * @param {Object} method - Donation method data
 * @returns {string} HTML for donation method card
 */
function createDonationMethodCard(method) {
    const detailsHTML = method.details ? `<div class="mailing-address">${method.details}</div>` : '';
    
    return `
        <div class="donation-method">
            <i class="${method.icon}"></i>
            <h4>${method.title}</h4>
            <p>${method.description}</p>
            ${detailsHTML}
        </div>
    `;
}

/**
 * Creates a board member card
 * @param {Object} member - Board member data
 * @returns {string} HTML for board member card
 */
function createBoardMemberCard(member) {
    const expertiseTags = member.expertise.map(skill => 
        `<span class="expertise-tag">${skill}</span>`
    ).join('');

    return `
        <div class="board-member">
            <div class="member-photo">
                <div class="photo-placeholder">
                    <i class="${member.photoIcon}"></i>
                </div>
            </div>
            <div class="member-info">
                <h3 class="member-name">${member.name}</h3>
                <p class="member-title">${member.title}</p>
                <p class="member-bio">${member.bio}</p>
                <div class="member-expertise">
                    ${expertiseTags}
                </div>
            </div>
        </div>
    `;
}

/**
 * Creates a meeting option card
 * @param {Object} option - Meeting option data
 * @returns {string} HTML for meeting option card
 */
function createMeetingOptionCard(option) {
    return `
        <div class="meeting-option">
            <i class="${option.icon}"></i>
            <h4>${option.title}</h4>
            <p>${option.description}</p>
        </div>
    `;
}

/**
 * Creates a contact option card
 * @param {Object} contact - Contact option data
 * @returns {string} HTML for contact option card
 */
function createContactOptionCard(contact) {
    return `
        <div class="contact-option">
            <i class="${contact.icon}"></i>
            <h4>${contact.title}</h4>
            <p>${contact.details}</p>
            <small>${contact.note}</small>
        </div>
    `;
}

/**
 * Creates a governance item
 * @param {Object} item - Governance item data
 * @returns {string} HTML for governance item
 */
function createGovernanceItem(item) {
    return `
        <div class="governance-item">
            <i class="${item.icon}"></i>
            <h4>${item.title}</h4>
            <p>${item.description}</p>
        </div>
    `;
}

/**
 * Creates an expansion item
 * @param {Object} item - Expansion item data
 * @returns {string} HTML for expansion item
 */
function createExpansionItem(item) {
    return `
        <div class="expansion-item">
            <i class="${item.icon}"></i>
            <h4>${item.title}</h4>
            <p>${item.description}</p>
        </div>
    `;
}

/**
 * Creates an involvement card
 * @param {Object} involvement - Involvement option data
 * @returns {string} HTML for involvement card
 */
function createInvolvementCard(involvement) {
    return `
        <div class="involvement-card">
            <i class="${involvement.icon}"></i>
            <h4>${involvement.title}</h4>
            <p>${involvement.description}</p>
            <a href="${involvement.link}" class="involvement-link">${involvement.linkText}</a>
        </div>
    `;
}

/**
 * Creates a support card
 * @param {Object} support - Support option data
 * @returns {string} HTML for support card
 */
function createSupportCard(support) {
    const featuresList = support.features.map(feature => `<li>${feature}</li>`).join('');
    const buttonHTML = support.buttonText ? 
        `<a href="${support.buttonLink}" class="support-button">${support.buttonText}</a>` : '';

    return `
        <div class="support-card">
            <i class="${support.icon}"></i>
            <h4>${support.title}</h4>
            <p>${support.description}</p>
            <ul>
                ${featuresList}
            </ul>
            ${buttonHTML}
        </div>
    `;
}

/**
 * Creates a tips list component
 * @param {Object} tips - Tips data
 * @returns {string} HTML for tips list
 */
function createTipsList(tips) {
    const tipsList = tips.items.map(tip => 
        `<li><i class="${tips.icon}"></i> ${tip}</li>`
    ).join('');

    return `
        <div class="tips-list">
            <h4>${tips.title}</h4>
            <ul>
                ${tipsList}
            </ul>
        </div>
    `;
}

/**
 * Renders multiple components of the same type
 * @param {string} containerId - ID of container element
 * @param {Array} data - Array of data objects
 * @param {Function} componentFunction - Function to create component HTML
 */
function renderComponents(containerId, data, componentFunction) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container with id "${containerId}" not found`);
        return;
    }

    if (!Array.isArray(data) || data.length === 0) {
        container.innerHTML = '<p>No data available.</p>';
        return;
    }

    const componentsHTML = data.map(item => componentFunction(item)).join('');
    container.innerHTML = componentsHTML;
}

// Export functions for use in other scripts
window.TemplateSystem = {
    createPageHead,
    createPageHero,
    createSectionIntro,
    createTwoColumnLayout,
    createCardGrid,
    createPillarCard,
    createDonationMethodCard,
    createBoardMemberCard,
    createMeetingOptionCard,
    createContactOptionCard,
    createGovernanceItem,
    createExpansionItem,
    createInvolvementCard,
    createSupportCard,
    createTipsList,
    renderComponents
};
