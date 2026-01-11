// Single Blog Page JavaScript for WanderWise
// Contains functionality specific to the single blog post page

document.addEventListener('DOMContentLoaded', function() {
    // Initialize single blog page features
    initSingleBlogFeatures();
    

});

// Initialize single blog page features
function initSingleBlogFeatures() {
    // Initialize share buttons
    initShareButtons();
    
    // Initialize related posts
    initRelatedPosts();
    
    // Initialize author information
    initAuthorInfo();
    
    // Load comments if enabled
    initComments();
}

// Initialize share buttons
function initShareButtons() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.getAttribute('data-platform');
            const url = encodeURIComponent(window.location.href);
            const title = encodeURIComponent(document.title);
            
            let shareUrl = '';
            
            switch(platform) {
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                    break;
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
                    break;
                case 'linkedin':
                    shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                    break;
            }
            
            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });
}

// Initialize related posts
function initRelatedPosts() {
    const relatedPosts = document.querySelectorAll('.related-post');
    
    relatedPosts.forEach(post => {
        post.addEventListener('click', function() {
            const postId = this.getAttribute('data-post-id');
            window.location.href = `single-blog.html?id=${postId}`;
        });
    });
}

// Initialize author information
function initAuthorInfo() {
    const authorInfo = document.querySelector('.author-info');
    
    if (authorInfo) {
        // Add hover effect
        authorInfo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        authorInfo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
}

// Initialize comments
function initComments() {
    const commentForm = document.querySelector('.comment-form');
    
    if (commentForm) {
        commentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = this.querySelector('input[name="name"]');
            const emailInput = this.querySelector('input[name="email"]');
            const commentInput = this.querySelector('textarea[name="comment"]');
            
            const name = nameInput.value;
            const email = emailInput.value;
            const comment = commentInput.value;
            
            if (name && email && comment) {
                // In a real implementation, this would save the comment
                // For now, we'll just show a success message
                alert('Comment submitted successfully!');
                
                // Reset form
                nameInput.value = '';
                emailInput.value = '';
                commentInput.value = '';
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
}



// Function to initialize reading progress indicator
function initReadingProgress() {
    const blogPost = document.querySelector('.blog-post-content');
    if (!blogPost) return;
    
    const blogPostHeight = blogPost.offsetHeight;
    
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        
        const progress = (scrollPosition / (documentHeight - windowHeight)) * 100;
        
        // Update progress bar if it exists
        const progressBar = document.querySelector('.reading-progress');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
    });
}