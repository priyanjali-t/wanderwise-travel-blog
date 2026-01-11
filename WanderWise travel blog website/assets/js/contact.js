// JavaScript for contact page
// Contains contact page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('Contact page loaded');
    
    // Initialize contact page features
    initContactFeatures();
});

function initContactFeatures() {
    // Contact page specific functionality
    console.log('Initializing contact page features');
    
    // Initialize form submission
    initializeFormSubmission();
    
    // Initialize FAQ accordion
    initializeFAQAccordion();
    
    // Initialize newsletter subscription
    initializeNewsletterSubscription();
}

function initializeFormSubmission() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            // In a real implementation, you would send the data to a server
            // For now, we'll just show a success message
            alert('Thank you for your message! We will get back to you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }
}

function initializeFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            // Toggle active class on question
            this.classList.toggle('active');
            
            // Toggle arrow rotation
            const arrow = this.querySelector('.faq-arrow');
            if (arrow) {
                arrow.style.transform = this.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
            }
            
            // Toggle answer visibility
            const answer = this.nextElementSibling;
            if (answer) {
                if (this.classList.contains('active')) {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    answer.classList.add('open');
                } else {
                    answer.style.maxHeight = '0';
                    answer.classList.remove('open');
                }
            }
            
            // Close other open FAQ items
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== this && otherQuestion.classList.contains('active')) {
                    otherQuestion.classList.remove('active');
                    
                    const otherArrow = otherQuestion.querySelector('.faq-arrow');
                    if (otherArrow) {
                        otherArrow.style.transform = 'rotate(0deg)';
                    }
                    
                    const otherAnswer = otherQuestion.nextElementSibling;
                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = '0';
                        otherAnswer.classList.remove('open');
                    }
                }
            });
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

// Function to validate email format
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}