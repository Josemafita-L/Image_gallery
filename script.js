// script.js
// Image data array
const images = [
    {
        id: 1,
        title: "Mountain View",
        category: "nature",
        imageUrl: "images/mountain.png"
    },
    {
        id: 2,
        title: "Forest Path",
        category: "nature",
        imageUrl: "images/forestpath.png"
    },
     {
        id: 3,
        title: "River",
        category: "nature",
        imageUrl: "images/river.png"
    },
    {
        id: 4,
        title: "Beach Sunset",
        category: "travel",
        imageUrl: "images/beach_sunset.png"
    },
    {
        id: 5,
        title: "City Skyline",
        category: "urban",
        imageUrl: "images/city_skyline.png"
    },
    {
        id: 6,
        title: "Delicious Pizza",
        category: "food",
        imageUrl: "images/pizza.png"
    },
    {
        id: 7,
        title: "Biriyani",
        category: "food",
        imageUrl: "images/biriyani.png"
    },
     {
        id: 8,
        title: "Coffee Break",
        category: "food",
        imageUrl: "images/coffeebreak.png"
    },
    {
        id: 9,
        title: "Portrait Photography",
        category: "people",
        imageUrl: "images/portrait.png"
    },
    {
        id: 10,
        title: "Friends Laughing",
        category: "people",
        imageUrl: "images/friends_laughing.png"
    },
    {
        id: 11,
        title: "Elephant in Wildlife",
        category: "animals",
        imageUrl: "images/elephant.png"
    },
    {
        id: 12,
        title: "Lion",
        category: "animals",
        imageUrl: "images/lion.png"
    },
     {
        id: 13,
        title: "Colorful Birds",
        category: "animals",
        imageUrl: "images/birds.png"
    },
    {
        id: 14,
        title: "Ancient Temple",
        category: "travel",
        imageUrl: "images/temple.png"
    },
    {
        id: 15,
        title: "Street Art",
        category: "urban",
        imageUrl: "images/art.png"
    }
];

// DOM elements
const gallery = document.getElementById('gallery');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const resetAllBtn = document.getElementById('resetAll');
const emptyState = document.getElementById('emptyState');
const imageCount = document.getElementById('imageCount');
const activeFilter = document.getElementById('activeFilter');

// Current filter state
let currentFilter = 'all';
let currentSearch = '';

// Initialize gallery
function initGallery() {
    displayImages(images);
    updateImageCount(images.length);
    
    // Set up event listeners
    filterButtons.forEach(button => {
        button.addEventListener('click', handleFilterClick);
    });
    
    searchInput.addEventListener('input', handleSearch);
    clearSearchBtn.addEventListener('click', clearSearch);
    resetAllBtn.addEventListener('click', resetAllFilters);
}

// Display images in gallery
function displayImages(imagesToDisplay) {
    gallery.innerHTML = '';
    
    if (imagesToDisplay.length === 0) {
        emptyState.style.display = 'block';
        gallery.style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    gallery.style.display = 'grid';
    
    imagesToDisplay.forEach(image => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.setAttribute('data-category', image.category);
        
        galleryItem.innerHTML = `
            <img src="${image.imageUrl}" alt="${image.title}" loading="lazy">
            <div class="item-info">
                <h3 class="item-title">${image.title}</h3>
                <span class="item-category category-${image.category}">${image.category.charAt(0).toUpperCase() + image.category.slice(1)}</span>
            </div>
        `;
        
        gallery.appendChild(galleryItem);
        galleryItem.addEventListener('click', () => {
    document.getElementById('imageModal').style.display = 'flex';
    document.getElementById('modalImage').src = image.imageUrl;
    document.getElementById('modalTitle').textContent = image.title;
});

    });
}

// Handle filter button click
function handleFilterClick(e) {
    const category = e.target.dataset.category;
    
    // Update active button
    filterButtons.forEach(button => {
        button.classList.remove('active');
    });
    e.target.classList.add('active');
    
    currentFilter = category;
    applyFilters();
}

// Handle search input
function handleSearch() {
    currentSearch = searchInput.value.toLowerCase().trim();
    
    // Show/hide clear button
    if (currentSearch.length > 0) {
        clearSearchBtn.style.display = 'block';
    } else {
        clearSearchBtn.style.display = 'none';
    }
    
    applyFilters();
}

// Clear search
function clearSearch() {
    searchInput.value = '';
    currentSearch = '';
    clearSearchBtn.style.display = 'none';
    applyFilters();
}

// Reset all filters
function resetAllFilters() {
    // Reset filter buttons
    filterButtons.forEach(button => {
        button.classList.remove('active');
        if (button.dataset.category === 'all') {
            button.classList.add('active');
        }
    });
    
    // Reset search
    searchInput.value = '';
    currentSearch = '';
    clearSearchBtn.style.display = 'none';
    
    // Reset filter state
    currentFilter = 'all';
    
    // Apply filters
    applyFilters();
}

// Apply both filter and search
function applyFilters() {
    let filteredImages = images;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        filteredImages = filteredImages.filter(image => image.category === currentFilter);
    }
    
    // Apply search filter
    if (currentSearch.length > 0) {
        filteredImages = filteredImages.filter(image => 
            image.title.toLowerCase().includes(currentSearch)
        );
    }
    
    // Display filtered images
    displayImages(filteredImages);
    
    // Update UI information
    updateImageCount(filteredImages.length);
    updateActiveFilterText();
}

// Update image count
function updateImageCount(count) {
    imageCount.textContent = `${count} image${count !== 1 ? 's' : ''}`;
}

// Update active filter text
function updateActiveFilterText() {
    let filterText = '';
    
    if (currentFilter !== 'all') {
        filterText = `Category: ${currentFilter.charAt(0).toUpperCase() + currentFilter.slice(1)}`;
    }
    
    if (currentSearch.length > 0) {
        if (filterText.length > 0) {
            filterText += ` | Search: "${currentSearch}"`;
        } else {
            filterText = `Search: "${currentSearch}"`;
        }
    }
    
    activeFilter.textContent = filterText;
}

// Initialize the gallery when page loads
document.addEventListener('DOMContentLoaded', initGallery);

const modal = document.getElementById('imageModal');
const modalClose = document.querySelector('.modal-close');

modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});
