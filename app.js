// Static Data - Belmont North Properties
const PROPERTIES = [
  {
    address: { street: "3 Dalton Close", sal: "Belmont North", state: "NSW" },
    price: 950000,
    property_type: "House",
    attributes: { bedrooms: 3, bathrooms: 1, garage_spaces: 2, land_size: "607.0" },
    listing_date: "2025-10-03",
    gnaf_pid: "GANSW704082298"
  },
  {
    address: { street: "17 Dulungra Avenue", sal: "Belmont North", state: "NSW" },
    price: 1350000,
    property_type: "House",
    attributes: { bedrooms: 5, bathrooms: 3, garage_spaces: 2, land_size: "605" },
    listing_date: "2025-10-08",
    gnaf_pid: "GANSW715835616"
  },
  {
    address: { street: "46 Arlington Street", sal: "Belmont North", state: "NSW" },
    price: 1500000,
    property_type: "House",
    attributes: { bedrooms: 6, bathrooms: 4, garage_spaces: 4, land_size: "638.6" },
    listing_date: "2025-08-22",
    gnaf_pid: "GANSW704076654"
  },
  {
    address: { street: "75 Buttaba Avenue", sal: "Belmont North", state: "NSW" },
    price: 1100000,
    property_type: "House",
    attributes: { bedrooms: 3, bathrooms: 2, garage_spaces: 6, land_size: "696.0" },
    listing_date: "2025-10-23",
    gnaf_pid: "GANSW704083961"
  },
  {
    address: { street: "Unit 13, 348 Pacific Highway", sal: "Belmont North", state: "NSW" },
    price: 650000,
    property_type: "Unit",
    attributes: { bedrooms: 3, bathrooms: 1, garage_spaces: 1, land_size: null },
    listing_date: "2025-10-22",
    gnaf_pid: "GANSW717131278"
  },
  {
    address: { street: "30 John Fisher Road", sal: "Belmont North", state: "NSW" },
    price: 875000,
    property_type: "House",
    attributes: { bedrooms: 3, bathrooms: 1, garage_spaces: 3, land_size: "556.4" },
    listing_date: "2025-10-20",
    gnaf_pid: "GANSW704076321"
  }
];

// Static Amenities Data
const AMENITIES = {
  "Green Spaces": { count: 25, items: ["Lenaghan Oval"] },
  "Bus Stop": { count: 8, items: [] },
  "School": { count: 3, items: ["Belmont North Public School", "Belmont Christian College", "St Joseph's Catholic Primary"] },
  "Restaurant": { count: 4, items: ["Ocean Jewel Takeaway", "Jewells Cafe", "Jewells Tavern", "The Stables"] },
  "Supermarket": { count: 1, items: ["Coles"] }
};

// DOM Elements
const elements = {
  propertiesGrid: document.getElementById('propertiesGrid'),
  amenitiesModal: document.getElementById('amenitiesModal'),
  modalTitle: document.getElementById('modalTitle'),
  modalBody: document.getElementById('modalBody'),
  closeModal: document.getElementById('closeModal'),
  totalProperties: document.getElementById('totalProperties'),
  avgPrice: document.getElementById('avgPrice'),
  priceRange: document.getElementById('priceRange')
};

// Initialize Application
function init() {
  setupEventListeners();
  calculateStats();
  renderProperties();
}

// Event Listeners
function setupEventListeners() {
  // Modal close
  elements.closeModal.addEventListener('click', closeModal);
  elements.amenitiesModal.addEventListener('click', (e) => {
    if (e.target === elements.amenitiesModal) closeModal();
  });
}

// Calculate Dashboard Stats
function calculateStats() {
  const total = PROPERTIES.length;
  const prices = PROPERTIES.map(p => p.price);
  const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  elements.totalProperties.textContent = total;
  elements.avgPrice.textContent = formatPrice(avgPrice);
  elements.priceRange.textContent = `${formatPrice(minPrice)} - ${formatPrice(maxPrice)}`;
}

// Render properties
function renderProperties() {
  elements.propertiesGrid.innerHTML = PROPERTIES.map(property => {
    const address = property.address.street;
    const location = `${property.address.sal}, ${property.address.state}`;
    const landSize = property.attributes.land_size ? `${property.attributes.land_size} m²` : 'N/A';
    
    return `
      <div class="property-card">
        <div class="property-header">
          <div class="property-address">${escapeHtml(address)}</div>
          <div class="property-location">${escapeHtml(location)}</div>
          <div class="property-price">${formatPrice(property.price)}</div>
        </div>
        <div class="property-body">
          <span class="property-type">${escapeHtml(property.property_type)}</span>
          <div class="property-features">
            <div class="feature">
              <span class="feature-icon">🛏️</span>
              <span>${property.attributes.bedrooms} bedrooms</span>
            </div>
            <div class="feature">
              <span class="feature-icon">🛁</span>
              <span>${property.attributes.bathrooms} bathrooms</span>
            </div>
            <div class="feature">
              <span class="feature-icon">🚗</span>
              <span>${property.attributes.garage_spaces} garage spaces</span>
            </div>
            <div class="feature">
              <span class="feature-icon">📏</span>
              <span>${landSize}</span>
            </div>
          </div>
          <div class="property-meta">
            Listed: ${formatDate(property.listing_date)}
          </div>
        </div>
        <div class="property-footer">
          <button class="btn btn--primary btn--full-width" onclick="viewAmenities('${property.gnaf_pid}', '${escapeHtml(address)}')">
            View Amenities
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// View amenities for a property
function viewAmenities(gnafPid, address) {
  openModal();
  elements.modalTitle.textContent = address;
  elements.modalBody.innerHTML = '<div class="modal-loading"><div class="spinner"></div><p>Loading amenities...</p></div>';

  // Show amenities after a short delay for loading effect
  setTimeout(() => {
    renderAmenities();
  }, 500);
}

// Render amenities in modal
function renderAmenities() {
  const categories = [
    { key: 'Green Spaces', label: 'Green Spaces', icon: '🌳' },
    { key: 'Bus Stop', label: 'Bus Stops', icon: '🚌' },
    { key: 'School', label: 'Schools', icon: '🏫' },
    { key: 'Restaurant', label: 'Restaurants', icon: '🍽️' },
    { key: 'Supermarket', label: 'Supermarkets', icon: '🛒' }
  ];

  let html = '';

  categories.forEach(category => {
    const amenityData = AMENITIES[category.key];
    if (amenityData) {
      const count = amenityData.count;
      const items = amenityData.items;

      html += `
        <div class="amenity-category">
          <div class="amenity-header">
            <div class="amenity-title">
              <span class="amenity-icon">${category.icon}</span>
              <h3>${category.label}</h3>
            </div>
            <span class="amenity-count">${count}</span>
          </div>
          ${items.length > 0 ? `
            <ul class="amenity-list">
              ${items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `;
    }
  });

  elements.modalBody.innerHTML = html;
}

// Modal functions
function openModal() {
  elements.amenitiesModal.classList.add('active');
}

function closeModal() {
  elements.amenitiesModal.classList.remove('active');
}

// Utility functions
function formatPrice(price) {
  if (!price || price === 0) return '$0';
  return '$' + price.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

function formatDate(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Make viewAmenities globally accessible
window.viewAmenities = viewAmenities;

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}