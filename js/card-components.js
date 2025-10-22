// ================================
// Modular Card Components for Locations and Missionaries
// ================================

// JSON-based data loading - no external dependencies needed

/**
 * Creates a location card component
 * @param {Object} location - Location data object
 * @returns {string} HTML string for the location card
 */
function createLocationCard(location) {
    return `
        <div class="missionary-card-simple">
            <div class="missionary-photo-circle">
                <img src="${location.images?.main || `assets/images/locations/${location.id}.png`}" alt="${location.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="photo-placeholder" style="display: none;">
                    <i class="${location.icon}"></i>
                </div>
            </div>
            <div class="missionary-info">
                <h4>${location.name}</h4>
                <p class="missionary-location">${location.city}, ${location.state}</p>
            </div>
            <a href="location.html?id=${location.id}" class="missionary-link">Learn More</a>
        </div>
    `;
}

/**
 * Creates a simple missionary card component
 * @param {Object} missionary - Missionary data object
 * @returns {string} HTML string for the missionary card
 */
function createMissionaryCardSimple(missionary) {
    const isDisabled = missionary.name === 'Coming Soon';
    const linkClass = isDisabled ? 'missionary-link disabled' : 'missionary-link';
    const linkText = isDisabled ? 'Coming Soon' : 'Learn More';
    const linkHref = isDisabled ? '#' : `missionary.html?id=${missionary.id}`;
    
    
    return `
        <div class="missionary-card-simple">
            <div class="missionary-photo-circle">
                <img src="${missionary.photo.url || `assets/images/missionaries/${missionary.id}.png?t=${Date.now()}`}" alt="${missionary.name}" onerror="console.error('Failed to load missionary image:', this.src); this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="photo-placeholder" style="display: none;">
                    <i class="${missionary.photo.placeholder}"></i>
                </div>
            </div>
            <div class="missionary-info">
                <h4>${missionary.name}</h4>
                <p class="missionary-location">${missionary.location}</p>
            </div>
            <a href="${linkHref}" class="${linkClass}">${linkText}</a>
        </div>
    `;
}

/**
 * Creates a detailed missionary profile component
 * @param {Object} missionary - Missionary data object
 * @returns {string} HTML string for the missionary profile
 */
function createMissionaryProfile(missionary) {
    const servicesList = missionary.ministryFocus.map(service => 
        `<li>${service}</li>`
    ).join('');

    return `
        <div class="missionary-profile">
            <div class="missionary-header">
                <div class="missionary-photo">
                    <img src="assets/images/missionaries/${missionary.id}.png" alt="${missionary.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="photo-placeholder" style="display: none;">
                        <i class="fas fa-users"></i>
                    </div>
                </div>
                <div class="missionary-intro">
                    <h3>${missionary.name}</h3>
                    <p class="missionary-location">Serving at ${missionary.location}</p>
                </div>
            </div>

            <div class="missionary-content">
                <div class="missionary-story">
                    <h4>Their Story</h4>
                    <p>${missionary.description}</p>
                </div>

                <div class="missionary-details">
                    <div class="detail-section">
                        <h5>Ministry Focus</h5>
                        <ul class="ministry-focus">
                            ${servicesList}
                        </ul>
                    </div>
                    <div class="contact-section">
                        <h5>Contact Information</h5>
                        <p><i class="fas fa-phone"></i> ${missionary.contact.phone}</p>
                        <p><i class="fas fa-envelope"></i> ${missionary.contact.email}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/**
 * Loads and parses CSV data
 * @param {string} csvText - Raw CSV text
 * @returns {Array} Array of objects with CSV data
 */
function parseCSV(csvText) {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    
    return lines.slice(1).map(line => {
        // Handle quoted values properly
        const values = [];
        let current = '';
        let inQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                values.push(current.trim());
                current = '';
            } else {
                current += char;
            }
        }
        values.push(current.trim());
        
        const obj = {};
        headers.forEach((header, index) => {
            obj[header] = values[index] ? values[index].replace(/^"|"$/g, '') : '';
        });
        return obj;
    });
}

/**
 * Loads data from JSON files
 * @param {string} filename - Name of JSON file (without extension)
 * @returns {Promise<Array>} Promise that resolves to array of data objects
 */
// Load JSON data from local files
async function loadJSONData(filename) {
    try {
        console.log(`Loading data from ${filename}...`);
        const response = await fetch(`data/${filename}.json`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(`Loaded ${data.length} items from ${filename}:`, data);
        return data;
    } catch (error) {
        console.error(`Error loading JSON data from ${filename}:`, error);
        return [];
    }
}

/**
 * Loads CSV data from a file (fallback method)
 * @param {string} filePath - Path to CSV file
 * @returns {Promise<Array>} Promise that resolves to array of data objects
 */
async function loadCSVData(filePath) {
    try {
        const response = await fetch(filePath);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const csvText = await response.text();
        return parseCSV(csvText);
    } catch (error) {
        console.error(`Error loading CSV data from ${filePath}:`, error);
        return [];
    }
}

/**
 * Renders location cards from JSON data
 * @param {string} containerId - ID of container element
 * @param {string} dataSource - 'json' or CSV file path
 */
async function renderLocationCards(containerId, dataSource = 'json') {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container with id "${containerId}" not found`);
        return;
    }

    console.log('Loading locations from:', dataSource);
    const locations = dataSource === 'json' ? 
        await loadJSONData('locations') : 
        await loadCSVData(dataSource);
    console.log('Loaded locations:', locations);
    
    if (locations.length === 0) {
        container.innerHTML = '<p>No locations found.</p>';
        return;
    }

    const cardsHTML = locations.map(location => createLocationCard(location)).join('');
    container.innerHTML = cardsHTML;
}

/**
 * Renders missionary cards from JSON data
 * @param {string} containerId - ID of container element
 * @param {string} dataSource - 'json' or CSV file path
 * @param {boolean} simple - Whether to render simple cards or detailed profiles
 */
async function renderMissionaryCards(containerId, dataSource = 'json', simple = true) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container with id "${containerId}" not found`);
        return;
    }

    console.log('Loading missionaries from:', dataSource);
    const missionaries = dataSource === 'json' ? 
        await loadJSONData('missionaries') : 
        await loadCSVData(dataSource);
    console.log('Loaded missionaries:', missionaries);
    
    if (missionaries.length === 0) {
        container.innerHTML = '<p>No missionaries found.</p>';
        return;
    }

    let cardsHTML;
    if (simple) {
        cardsHTML = missionaries.map(missionary => createMissionaryCardSimple(missionary)).join('');
    } else {
        cardsHTML = missionaries.map(missionary => createMissionaryProfile(missionary)).join('');
    }
    
    container.innerHTML = cardsHTML;
}

// Export functions for use in other scripts
const CardComponents = {
    createLocationCard,
    createMissionaryCardSimple,
    createMissionaryProfile,
    loadCSVData,
    loadJSONData,
    renderLocationCards,
    renderMissionaryCards
};

// Make it available globally
window.CardComponents = CardComponents;

// Export for modules
export default CardComponents;
