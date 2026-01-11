// JavaScript for destination detail page
// Contains destination detail page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('Destination detail page loaded');
    
    // Initialize destination detail page features
    initDestinationDetailFeatures();
});

function initDestinationDetailFeatures() {
    // Destination detail page specific functionality
    console.log('Initializing destination detail page features');
    
    // Initialize smooth scrolling for anchor links
    initializeSmoothScrolling();
    
    // Initialize any other interactive elements
    initializeInteractiveElements();
}

function initializeSmoothScrolling() {
    // Add smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initializeInteractiveElements() {
    // Add any interactive elements specific to this page
    console.log('Initializing interactive elements');
    
    // Add hover effects to blog cards if they exist
    const blogCards = document.querySelectorAll('.blog-card');
    blogCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
    
    // Add click events to read more buttons
    const readMoreButtons = document.querySelectorAll('.read-more-btn');
    readMoreButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real implementation, this would navigate to the blog post
            alert('Navigating to blog post...');
        });
    });
    
    // Add click events to plan journey button
    const planJourneyButton = document.querySelector('.plan-journey-btn');
    if (planJourneyButton) {
        planJourneyButton.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real implementation, this would navigate to the planning page
            alert('Planning your journey to Patagonia...');
        });
    }
}

// Function to load related destinations or blogs dynamically
function loadRelatedContent() {
    // In a real implementation, this would fetch related content from a server
    console.log('Loading related content...');
}