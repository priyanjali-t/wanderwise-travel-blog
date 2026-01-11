// JavaScript for blog page
// Contains blog page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('Blog page loaded');
    
    // Initialize blog page features
    initBlogFeatures();
});

function initBlogFeatures() {
    // Blog page specific functionality
    console.log('Initializing blog page features');
    
    // Initialize category filters
    initializeCategoryFilters();
    
    // Initialize load more functionality
    initializeLoadMore();
}

function initializeCategoryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const blogCards = document.querySelectorAll('.blog-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            // Filter blog cards
            blogCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function initializeLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Simulate loading more blog posts
            loadMorePosts();
        });
    }
}

function loadMorePosts() {
    // In a real implementation, this would fetch more posts from a server
    // For now, we'll just show any hidden blog cards
    
    const hiddenCards = document.querySelectorAll('.blog-card[style*="display: none"]');
    
    if (hiddenCards.length > 0) {
        // Show the next 3 hidden cards
        for (let i = 0; i < Math.min(3, hiddenCards.length); i++) {
            hiddenCards[i].style.display = 'block';
        }
        
        // If no more hidden cards, disable the button
        if (document.querySelectorAll('.blog-card[style*="display: none"]').length === 0) {
            const loadMoreBtn = document.getElementById('loadMoreBtn');
            if (loadMoreBtn) {
                loadMoreBtn.disabled = true;
                loadMoreBtn.textContent = 'No more posts';
                loadMoreBtn.style.backgroundColor = '#cccccc';
            }
        }
    } else {
        // If no hidden cards, disable the button
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) {
            loadMoreBtn.disabled = true;
            loadMoreBtn.textContent = 'No more posts';
            loadMoreBtn.style.backgroundColor = '#cccccc';
        }
    }
}

// Function to load blog posts dynamically
function loadBlogPosts(posts) {
    const blogGrid = document.querySelector('.blog-cards');
    
    posts.forEach(post => {
        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card';
        blogCard.setAttribute('data-category', post.category);
        
        blogCard.innerHTML = `
            <div class="blog-image" style="background-image: url('${post.image}');">
                <span class="category-pill">${post.category}</span>
            </div>
            <div class="blog-content">
                <h3 class="blog-title handwritten">${post.title}</h3>
                <p class="blog-description">${post.description}</p>
                <div class="blog-meta">
                    <div class="author">
                        <span class="author-icon">👤</span>
                        <span class="author-name">${post.author}</span>
                    </div>
                    <div class="date">
                        <span class="date-icon">📅</span>
                        <span class="publish-date">${post.date}</span>
                    </div>
                </div>
                <a href="${post.link}" class="read-more">Read more</a>
            </div>
        `;
        
        blogGrid.appendChild(blogCard);
    });
    
    // Reinitialize filters after adding new cards
    initializeCategoryFilters();
}