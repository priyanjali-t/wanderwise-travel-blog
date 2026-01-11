// JavaScript for home page
// Contains home page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('Home page loaded');
    
    // Initialize home page features
    initHomeFeatures();
});

function initHomeFeatures() {
    // Home page specific functionality
    console.log('Initializing home page features');
    
    // Initialize smooth scrolling for anchor links
    initializeSmoothScrolling();
    
    // Initialize interactive elements
    initializeInteractiveElements();
    
    // Initialize newsletter subscription
    initializeNewsletterSubscription();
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
    // Add hover effects to article cards
    const articleCards = document.querySelectorAll('.article-card');
    articleCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
    
    // Add hover effects to destination cards
    const destinationCards = document.querySelectorAll('.destination-card');
    destinationCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
    
    // Add click events to map pins
    const mapPins = document.querySelectorAll('.map-pin');
    mapPins.forEach(pin => {
        pin.addEventListener('click', function() {
            const destination = this.getAttribute('data-destination');
            alert(`You clicked on ${destination}!`);
        });
    });
    
    // Add click events to start journey button
    const startJourneyButton = document.querySelector('.start-journey-btn');
    if (startJourneyButton) {
        startJourneyButton.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real implementation, this would navigate to the destinations page
            window.location.href = 'pages/destination.html';
        });
    }
    
    // Add click events to destination cards
    destinationCards.forEach(card => {
        card.addEventListener('click', function() {
            // In a real implementation, this would navigate to the destination detail page
            alert('Navigating to destination...');
        });
    });
    
    // Add click events to article cards
    articleCards.forEach(card => {
        card.addEventListener('click', function() {
            // In a real implementation, this would navigate to the blog post
            alert('Navigating to article...');
        });
    });
}

function initializeNewsletterSubscription() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (!email) {
                alert('Please enter your email address.');
                return;
            }
            
            // In a real implementation, you would send the email to a server
            // For now, we'll just show a success message
            alert('Thank you for subscribing to our newsletter!');
            
            // Reset form
            emailInput.value = '';
        });
    }
}

// Function to load recent articles dynamically
function loadRecentArticles() {
    // In a real implementation, this would fetch recent articles from a server
    console.log('Loading recent articles...');
}

// Function to load popular destinations dynamically
function loadPopularDestinations() {
    // In a real implementation, this would fetch popular destinations from a server
    console.log('Loading popular destinations...');
}