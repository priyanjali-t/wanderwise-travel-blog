// JavaScript for search page
// Contains search page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('Search page loaded');
    
    // Initialize search page features
    initSearchFeatures();
});

function initSearchFeatures() {
    // Search page specific functionality
    console.log('Initializing search page features');
    
    // Initialize search functionality
    initializeSearch();
    
    // Initialize filter functionality
    initializeFilters();
    
    // Initialize blog card interactions
    initializeBlogCardInteractions();
    
    // Initialize load more functionality
    initializeLoadMore();
}

function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            // In a real implementation, this would filter the blog cards
            // based on the search term
            console.log(`Searching for: ${searchTerm}`);
            
            // Filter blog cards based on search term
            filterBlogCardsBySearch(searchTerm);
        });
        
        // Handle form submission
        const searchForm = searchInput.closest('form');
        if (searchForm) {
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const searchTerm = searchInput.value.toLowerCase();
                console.log(`Searching for: ${searchTerm}`);
                
                // Filter blog cards based on search term
                filterBlogCardsBySearch(searchTerm);
            });
        }
    }
}

function filterBlogCardsBySearch(searchTerm) {
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(card => {
        const title = card.querySelector('.blog-title').textContent.toLowerCase();
        const description = card.querySelector('.blog-description').textContent.toLowerCase();
        const author = card.querySelector('.author').textContent.toLowerCase();
        
        if (
            title.includes(searchTerm) ||
            description.includes(searchTerm) ||
            author.includes(searchTerm)
        ) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function initializeFilters() {
    const filterSelects = document.querySelectorAll('.filter-select');
    
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            const filterType = this.name || this.id;
            const filterValue = this.value;
            
            console.log(`Filter ${filterType} changed to ${filterValue}`);
            
            // In a real implementation, this would filter the blog cards
            // based on the selected filter
            filterBlogCardsByFilter(filterType, filterValue);
        });
    });
}

function filterBlogCardsByFilter(filterType, filterValue) {
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(card => {
        // In a real implementation, this would apply the filter
        // For now, we'll just show all cards
        card.style.display = 'block';
    });
}

function initializeBlogCardInteractions() {
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(card => {
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.12)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.08)';
        });
        
        // Add click event to read more button
        const readMoreBtn = card.querySelector('.read-more');
        if (readMoreBtn) {
            readMoreBtn.addEventListener('click', function(e) {
                e.preventDefault();
                // In a real implementation, this would navigate to the blog post
                console.log('Navigating to blog post...');
            });
        }
    });
}

function initializeLoadMore() {
    const loadMoreBtn = document.querySelector('.load-more-btn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // In a real implementation, this would load more blog posts
            console.log('Loading more posts...');
            
            // For now, we'll just show an alert
            alert('Loading more posts...');
        });
    }
}

// Function to load blog posts dynamically
function loadBlogPosts() {
    // In a real implementation, this would fetch blog posts from a server
    console.log('Loading blog posts...');
}