// JavaScript for subscribe page
// Contains subscribe page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('Subscribe page loaded');
    
    // Initialize subscribe page features
    initSubscribeFeatures();
});

function initSubscribeFeatures() {
    // Subscribe page specific functionality
    console.log('Initializing subscribe page features');
    
    // Initialize form validation
    initializeFormValidation();
    
    // Initialize testimonial interactions
    initializeTestimonialInteractions();
}

function initializeFormValidation() {
    const subscriptionForm = document.querySelector('.subscription-form');
    
    if (subscriptionForm) {
        subscriptionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = document.querySelector('.email-input');
            const email = emailInput.value.trim();
            
            // Validate email format
            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // In a real implementation, you would send the email to a server
            // For now, we'll just show a success message
            alert('Thank you for subscribing to WanderWise! Check your email for confirmation.');
            
            // Reset form
            emailInput.value = '';
        });
    }
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function initializeTestimonialInteractions() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.12)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.08)';
        });
    });
}

// Function to show loading state during form submission
function showLoadingState() {
    const subscribeBtn = document.querySelector('.subscribe-btn');
    const originalText = subscribeBtn.textContent;
    
    subscribeBtn.textContent = 'Subscribing...';
    subscribeBtn.disabled = true;
    
    // Reset after a delay to simulate API call
    setTimeout(() => {
        subscribeBtn.textContent = originalText;
        subscribeBtn.disabled = false;
    }, 2000);
}

// Function to handle successful subscription
function handleSuccessfulSubscription() {
    // In a real implementation, this would handle the successful subscription response
    console.log('Successfully subscribed to WanderWise newsletter');
}