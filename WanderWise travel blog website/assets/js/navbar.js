// Reusable Responsive Navigation Bar JavaScript
// Travel Website Style

document.addEventListener('DOMContentLoaded', function() {
    // Initialize navigation functionality
    initNavigation();
});

function initNavigation() {
    // Mobile menu toggle functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        // Toggle mobile menu
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Set aria-expanded attribute for accessibility
            const isExpanded = navMenu.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                closeMobileMenu();
            }
        });
        
        // Close menu when clicking on a navigation link (on mobile)
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            // Skip the close button itself
            if (!link.classList.contains('close-mobile-menu')) {
                link.addEventListener('click', function() {
                    if (window.innerWidth <= 768) {
                        closeMobileMenu();
                    }
                });
            }
        });
        
        // Close menu when clicking the close button (on mobile)
        const closeButtons = navMenu.querySelectorAll('.close-mobile-menu');
        closeButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                if (window.innerWidth <= 768) {
                    closeMobileMenu();
                }
            });
        });
        
        
        
        // Close menu when window is resized to desktop size
        window.addEventListener('resize', function() {
            if (window.innerWidth > 1024) {
                closeMobileMenu();
            }
        });
    }
    
    // Update active navigation link based on current page
    updateActiveNavLink();
    
    // Add keyboard navigation support
    initKeyboardNavigation();
}

function closeMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    }
}

function updateActiveNavLink() {
    // Get current page from URL
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html';
    
    // Normalize the current page name
    const normalizedPage = currentPage.replace('pages/', '');
    
    // Define page mappings
    const pageMappings = {
        'index.html': 'home-link-nav',
        'about.html': 'about-link',
        'blog.html': 'blog-link',
        'contact.html': 'contact-link',
        'destination.html': 'destinations-link',
        'interactive-map.html': 'map-link',
        'categories.html': 'categories-link'
    };
    
    // Remove active class from all links
    const allNavLinks = document.querySelectorAll('.nav-link');
    allNavLinks.forEach(link => link.classList.remove('active'));
    
    // Add active class to current page link
    const activeLinkId = pageMappings[normalizedPage];
    if (activeLinkId) {
        const activeLink = document.getElementById(activeLinkId);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
}

function initKeyboardNavigation() {
    // Enhance keyboard navigation for menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (menuToggle) {
        menuToggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                menuToggle.click();
            }
        });
    }
    
    // Trap focus within mobile menu when it's open
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.addEventListener('keydown', function(e) {
            if (!navMenu.classList.contains('active')) return;
            
            // If Shift+Tab on the first element, go to the last element
            if (e.key === 'Tab' && e.shiftKey) {
                if (document.activeElement === navMenu.firstElementChild) {
                    navMenu.lastElementChild.querySelector('a')?.focus();
                    e.preventDefault();
                }
            }
            // If Tab on the last element, go to the first element
            else if (e.key === 'Tab') {
                if (document.activeElement === navMenu.lastElementChild.querySelector('a')) {
                    navMenu.firstElementChild.querySelector('a')?.focus();
                    e.preventDefault();
                }
            }
        });
    }
}

// Debounced resize handler for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize to close mobile menu when switching to desktop view
window.addEventListener('resize', debounce(function() {
    if (window.innerWidth > 1024) {
        closeMobileMenu();
    }
}, 250));

// Handle page visibility change (tab switching)
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        // Update active link when tab becomes visible again
        setTimeout(updateActiveNavLink, 100);
    }
});