// JavaScript for categories page
// Contains categories page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('Categories page loaded');
    
    // Initialize categories page features
    initCategoryFeatures();
});

function initCategoryFeatures() {
    // Category page specific functionality
    console.log('Initializing category page features');
    
    // Add click event listeners to category cards
    addCategoryClickListeners();
}

function addCategoryClickListeners() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            // Get the category name from the card title
            const categoryName = this.querySelector('.category-title').textContent.trim().toLowerCase();
            
            // Navigate to blog page with category filter
            window.location.href = `pages/blog.html?category=${categoryName}`;
        });
    });
}

// Function to filter categories (if needed for future enhancement)
function filterCategories(category) {
    const allCards = document.querySelectorAll('.category-card');
    
    allCards.forEach(card => {
        const cardTitle = card.querySelector('.category-title').textContent.trim().toLowerCase();
        
        if (category === 'all' || cardTitle.includes(category.toLowerCase())) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}