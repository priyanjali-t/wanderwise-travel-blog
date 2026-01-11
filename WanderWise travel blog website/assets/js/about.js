// JavaScript for about page
// Contains about page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('About page loaded');
    
    // Initialize about page features
    initAboutFeatures();
});

function initAboutFeatures() {
    // About page specific functionality
    console.log('Initializing about page features');
    
    // Add any about page specific interactions here
    // For example, timeline animations, founder profile interactions, etc.
    
    // Smooth scrolling for timeline section
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        // Add animation when timeline items come into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        item.style.opacity = 0;
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(item);
    });
}