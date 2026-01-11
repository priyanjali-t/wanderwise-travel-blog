// JavaScript for destinations page
// Contains destinations page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('Destinations page loaded');
    
    // Initialize destinations page features
    initDestinationFeatures();
});

function initDestinationFeatures() {
    // Destination page specific functionality
    console.log('Initializing destination page features');
    
    // Initialize filter functionality
    initializeFilterChips();
    
    // Initialize search functionality
    initializeSearch();
    
    // Initialize destination card interactions
    initializeDestinationCardInteractions();
    
    // Initialize load more functionality
    initializeLoadMore();
}

function initializeFilterChips() {
    const filterChips = document.querySelectorAll('.filter-chip');
    
    filterChips.forEach(chip => {
        chip.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // If it's the clear filters button
            if (this.classList.contains('clear-filters')) {
                // Remove active class from all filter chips except clear button
                document.querySelectorAll('.filter-chip:not(.clear-filters)').forEach(otherChip => {
                    otherChip.classList.remove('active');
                });
                
                // Apply 'all' filter
                applyFilters('all');
                return;
            }
            
            // For other filter chips, toggle active state
            this.classList.toggle('active');
            
            // Apply filters
            applyFilters(filterValue);
        });
    });
}

function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            // In a real implementation, this would filter the destination cards
            // based on the search term
            console.log(`Searching for: ${searchTerm}`);
            
            // Filter destination cards based on search term
            filterDestinationsBySearch(searchTerm);
        });
    }
}

function filterDestinationsBySearch(searchTerm) {
    // Get all active filters
    const activeFilters = document.querySelectorAll('.filter-chip.active:not(.clear-filters)');
    
    if (activeFilters.length === 0) {
        // If no active filters, just apply search
        const destinationCards = document.querySelectorAll('.destination-card');
        
        destinationCards.forEach(card => {
            const destinationName = card.querySelector('.destination-name').textContent.toLowerCase();
            const destinationCountry = card.querySelector('.destination-country').textContent.toLowerCase();
            const destinationDescription = card.querySelector('.destination-description').textContent.toLowerCase();
            
            if (
                destinationName.includes(searchTerm) ||
                destinationCountry.includes(searchTerm) ||
                destinationDescription.includes(searchTerm)
            ) {
                card.style.opacity = '1';
                card.style.visibility = 'visible';
                card.style.height = '';
                card.style.padding = '';
                card.style.margin = '';
                card.style.position = '';
                card.style.zIndex = '';
            } else {
                card.style.opacity = '0';
                card.style.visibility = 'hidden';
                card.style.height = '0';
                card.style.padding = '0';
                card.style.margin = '0';
                card.style.overflow = 'hidden';
            }
        });
    } else {
        // If filters are active, apply both search and filter
        // Get the filter values
        for (const filter of activeFilters) {
            const filterValue = filter.getAttribute('data-filter');
            applyFilters(filterValue);
        }
    }
}

function initializeDestinationCardInteractions() {
    const destinationCards = document.querySelectorAll('.destination-card');
    
    destinationCards.forEach(card => {
        card.addEventListener('click', function() {
            // Get destination name and country
            const destinationName = this.querySelector('.destination-name').textContent;
            const destinationCountry = this.querySelector('.destination-country').textContent;
            
            // In a real implementation, this would navigate to the destination detail page
            console.log(`Navigating to ${destinationName}, ${destinationCountry}`);
            
            // For now, we'll just show an alert
            alert(`Navigating to ${destinationName}, ${destinationCountry}`);
        });
    });
}

function initializeLoadMore() {
    const loadMoreBtn = document.querySelector('.load-more-btn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // In a real implementation, this would load more destination cards
            console.log('Loading more destinations...');
            
            // For now, we'll just show an alert
            alert('Loading more destinations...');
        });
    }
}

// Function to apply filters
function applyFilters(filterValue) {
    const destinationCards = document.querySelectorAll('.destination-card');
    const searchInput = document.querySelector('.search-input');
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    
    // If 'all' filter is selected, show all cards
    if (filterValue === 'all') {
        destinationCards.forEach(card => {
            card.style.opacity = '1';
            card.style.visibility = 'visible';
            card.style.height = '';
            card.style.padding = '';
            card.style.margin = '';
            card.style.position = '';
            card.style.zIndex = '';
        });
        
        // Clear all active filter chips except clear button
        document.querySelectorAll('.filter-chip:not(.clear-filters)').forEach(chip => {
            chip.classList.remove('active');
        });
        
        // Reapply search filter if there's a search term
        if (searchTerm) {
            filterDestinationsBySearch(searchTerm);
        }
        return;
    }
    
    // Get all active filters
    const activeFilters = document.querySelectorAll('.filter-chip.active:not(.clear-filters)');
    
    destinationCards.forEach(card => {
        const destinationName = card.querySelector('.destination-name').textContent.toLowerCase();
        const destinationCountry = card.querySelector('.destination-country').textContent.toLowerCase();
        const destinationDescription = card.querySelector('.destination-description').textContent.toLowerCase();
        
        // Check if the card matches any active filter
        let matchesFilter = false;
        
        if (activeFilters.length === 0) {
            // If no active filters, show all cards (but still apply search filter)
            matchesFilter = true;
        } else {
            // Check if the destination matches any of the active filters
            for (const filter of activeFilters) {
                const filterText = filter.getAttribute('data-filter').toLowerCase();
                const cardRegion = card.getAttribute('data-region');
                        
                // Match against region data attribute, country or other criteria
                if (cardRegion === filterText || 
                    destinationCountry.toLowerCase().includes(filterText) || 
                    destinationName.toLowerCase().includes(filterText) ||
                    filterText === 'all') {
                    matchesFilter = true;
                    break;
                }
            }
        }
        
        // Check if card matches search term
        const matchesSearch = !searchTerm || 
            destinationName.includes(searchTerm) ||
            destinationCountry.includes(searchTerm) ||
            destinationDescription.includes(searchTerm);
        
        // Show card if it matches both filter and search criteria
        if (matchesFilter && matchesSearch) {
            card.style.opacity = '1';
            card.style.visibility = 'visible';
            card.style.height = '';
            card.style.padding = '';
            card.style.margin = '';
            card.style.position = '';
            card.style.zIndex = '';
        } else {
            card.style.opacity = '0';
            card.style.visibility = 'hidden';
            card.style.height = '0';
            card.style.padding = '0';
            card.style.margin = '0';
            card.style.overflow = 'hidden';
        }
    });
}

// Function to update the UI after filtering
function updateUIAfterFilter() {
    // In a real implementation, this would update the UI after filtering
    console.log('UI updated after filtering');
}