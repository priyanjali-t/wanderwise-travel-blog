// Main JavaScript for WanderWise
// Contains component loader logic and common functionality

// Cache DOM selectors
const domCache = {};

// Function to cache DOM elements
function getCachedElement(id) {
    if (!domCache[id]) {
        domCache[id] = document.getElementById(id);
    }
    return domCache[id];
}

document.addEventListener('DOMContentLoaded', function() {
    // Load navbar component
    loadComponent('header', 'components/navbar.html');
    
    // Load footer component
    loadComponent('footer', 'components/footer.html');
    
    // Load newsletter component if the element exists on the page
    if (getCachedElement('newsletter-form')) {
        loadComponent('newsletter-form', 'components/newsletter-form.html');
    }
    
    // Initialize common functionality
    initCommonFeatures();
    
    // Initialize scroll to top button
    initScrollToTopButton();
    
    // Update active navigation link after components are loaded
    setTimeout(updateActiveNavLink, 100);
    
    // Adjust logo image path after components are loaded
    setTimeout(adjustLogoImagePath, 150);
});

// Component cache to prevent repeated fetch calls
const componentCache = {};

// Function to load HTML components
function loadComponent(elementId, filePath) {
    // Return cached component if available
    if (componentCache[filePath]) {
        const element = document.getElementById(elementId);
        if (element) {
            element.innerHTML = componentCache[filePath];
            
            // After loading components, update active navigation link
            setTimeout(updateActiveNavLink, 50);
            
            // Adjust navigation paths after components are loaded
            setTimeout(adjustNavigationPaths, 60);
            
            // Initialize mobile menu after header is loaded
            if (elementId === 'header') {
                initMobileMenu();
            }
        } else {
            console.error(`Element with ID '${elementId}' not found when loading cached component.`);
        }
        return;
    }
    
    // Determine the correct path based on current location
    let fullPath;
    
    // Check if we're in a subdirectory by looking at the current path
    const currentPath = window.location.pathname.replace(/\\/g, '/');
    const pathSegments = currentPath.split('/');
    
    // Count directory levels excluding the filename
    let dirLevels = 0;
    for (let i = 0; i < pathSegments.length - 1; i++) {  // Exclude last segment (filename)
        if (pathSegments[i] !== '' && !pathSegments[i].includes('.html')) {
            dirLevels++;
        }
    }
    
    // If we're in a subdirectory (more than 0 directory levels counted), we need to go up
    if (dirLevels > 0) {
        fullPath = '../'.repeat(dirLevels) + filePath;
    } else {
        fullPath = filePath;
    }
    
    fetch(fullPath)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            // Cache the component for future use
            componentCache[filePath] = data;
            
            const element = document.getElementById(elementId);
            if (element) {
                element.innerHTML = data;
                
                // After loading components, update active navigation link
                setTimeout(updateActiveNavLink, 50);
                
                // Adjust navigation paths after components are loaded
                setTimeout(adjustNavigationPaths, 60);
                
                // Adjust logo image path after components are loaded
                setTimeout(adjustLogoImagePath, 115);
                
                // Initialize mobile menu after header is loaded
                if (elementId === 'header') {
                    initMobileMenu();
                }
            } else {
                console.error(`Element with ID '${elementId}' not found when loading component.`);
            }
        })
        .catch(error => {
            console.error('Error loading component:', error);
            
            // Fallback for file:// protocol where fetch doesn't work due to CORS
            if (window.location.protocol === 'file:' && error.name === 'TypeError') {
                console.warn('Direct file access detected. Components may not load properly due to CORS restrictions. Please run a local server to serve the files. For example: python -m http.server or live-server.');
            }
        });
}

// Function to adjust logo image path based on current page location
function adjustLogoImagePath() {
    // Use setTimeout to ensure the DOM is fully loaded and navbar is inserted
    setTimeout(() => {
        const logoImg = document.getElementById('logo-img');
        if (logoImg) {
            // Check if we're in a subdirectory by looking at the current path
            let currentPath = window.location.pathname.replace(/\\/g, '/');
            
            // Remove leading slash for consistent processing
            if (currentPath.startsWith('/')) {
                currentPath = currentPath.substring(1);
            }
            
            // For Windows file paths that start with drive letter (e.g., 'C:/...'), extract the relevant part
            if (/^[A-Za-z]:/.test(currentPath)) {
                // Extract path after the drive letter and colon
                const driveMatch = currentPath.match(/[A-Za-z]:[/\\](.*)/);
                if (driveMatch && driveMatch[1]) {
                    currentPath = driveMatch[1];
                }
            }
            
            const pathSegments = currentPath.split('/');
            
            // Count directory levels excluding the filename
            let dirLevels = 0;
            for (let i = 0; i < pathSegments.length - 1; i++) {  // Exclude last segment (filename)
                if (pathSegments[i] !== '' && !pathSegments[i].includes('.html')) {
                    dirLevels++;
                }
            }
            
            // If we're in a subdirectory, adjust the image path
            if (dirLevels >= 1) {
                // Only update if the path doesn't already start with ../
                if (!logoImg.src.includes('../assets/images/icons/logo.png')) {
                    logoImg.src = '../assets/images/icons/logo.png';
                }
            } else {
                // Only update if the path doesn't already start without ../
                if (!logoImg.src.includes('assets/images/icons/logo.png') || logoImg.src.includes('../assets/images/icons/logo.png')) {
                    logoImg.src = 'assets/images/icons/logo.png';
                }
            }
        }
    }, 100); // Slight delay to ensure navbar component is fully loaded
}

// Function to adjust navigation paths based on current page location
function adjustNavigationPaths() {
    // Check if we're in a subdirectory by looking at the current path
    let currentPath = window.location.pathname.replace(/\\/g, '/');
    
    // Remove leading slash for consistent processing
    if (currentPath.startsWith('/')) {
        currentPath = currentPath.substring(1);
    }
    
    // For Windows file paths that start with drive letter (e.g., 'C:/...'), extract the relevant part
    if (/^[A-Za-z]:/.test(currentPath)) {
        // Extract path after the drive letter and colon
        const driveMatch = currentPath.match(/[A-Za-z]:[/\\](.*)/);
        if (driveMatch && driveMatch[1]) {
            currentPath = driveMatch[1];
        }
    }
    
    const pathSegments = currentPath.split('/');
    
    // Count directory levels excluding the filename
    let dirLevels = 0;
    for (let i = 0; i < pathSegments.length - 1; i++) {  // Exclude last segment (filename)
        if (pathSegments[i] !== '' && !pathSegments[i].includes('.html')) {
            dirLevels++;
        }
    }
    
    // If we're in the pages directory (one level deep), adjust navigation links
    if (dirLevels >= 1) {  // At least one directory level deep
        const navLinks = document.querySelectorAll('.nav-menu a, .footer a, .navbar-logo');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            
            // Skip if href is null or undefined
            if (!href) return;
            
            // If href starts with 'pages/' and we're already in a pages directory,
            // we need to adjust the path
            if (href.startsWith('pages/')) {
                // Add '../' to go up one level to reach the root
                link.setAttribute('href', '../' + href);
            }
            // If href is 'index.html' and we're in a subdirectory, adjust to go up to root
            else if (href === 'index.html') {
                link.setAttribute('href', '../' + href);
            }
        });
    }
}

// Initialize common features
function initCommonFeatures() {
    // Throttle function to limit function calls
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
    
    // Smooth scrolling for anchor links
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
    
    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(form)) {
                e.preventDefault();
            }
        });
    });
}

// Initialize mobile menu
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        // Create mobile menu toggle if it doesn't exist
        if (!menuToggle.classList.contains('mobile-menu-toggle')) {
            menuToggle.classList.add('mobile-menu-toggle');
        }
        
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Add animation class for smooth transition
            navMenu.classList.toggle('animate');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
}

// Scroll to top functionality
function initScrollToTopButton() {
    // Create the scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.id = 'scrollToTopBtn';
    scrollToTopBtn.innerHTML = '🢁';
    scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
    scrollToTopBtn.style.display = 'none'; // Initially hidden
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {  // Show after scrolling down 300px
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top when button is clicked
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Form validation function
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// Utility function to get URL parameters
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Function to update active navigation link
function updateActiveNavLink() {
    // Get the current page from the URL path
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html'; // Default to index.html if empty
    
    // Normalize the current page name (handle both root and pages/ directory)
    const normalizedPage = currentPage.replace('pages/', '').replace(/^\/+/, '');
    
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const hrefPage = href.split('/').pop();
        
        // Check if the href matches the current page
        if (hrefPage === normalizedPage || (hrefPage === 'index.html' && normalizedPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Special case for about page
    if (normalizedPage === 'about.html') {
        const aboutLink = document.getElementById('about-link');
        if (aboutLink) {
            aboutLink.classList.add('active');
        }
    }
    
    // Special case for blog page
    if (normalizedPage === 'blog.html') {
        const blogLink = document.getElementById('blog-link');
        if (blogLink) {
            blogLink.classList.add('active');
        }
    }
    
    // Special case for categories page
    if (normalizedPage === 'categories.html') {
        const categoriesLink = document.getElementById('categories-link');
        if (categoriesLink) {
            categoriesLink.classList.add('active');
        }
    }
    
    // Special case for contact page
    if (normalizedPage === 'contact.html') {
        const contactLink = document.getElementById('contact-link');
        if (contactLink) {
            contactLink.classList.add('active');
        }
    }
    
    // Special case for destinations page
    if (normalizedPage === 'destination.html') {
        const destinationsLink = document.getElementById('destinations-link');
        if (destinationsLink) {
            destinationsLink.classList.add('active');
        }
    }
    
    // Special case for home page
    if (normalizedPage === 'index.html') {
        const homeLink = document.querySelector('.nav-menu a[href*="index.html"], .nav-menu a:first-child');
        if (homeLink) {
            homeLink.classList.add('active');
        }
    }
    
    // Special case for map page
    if (normalizedPage === 'interactive-map.html') {
        const mapLink = document.getElementById('map-link');
        if (mapLink) {
            mapLink.classList.add('active');
        }
    }
    
    // Special case for destination detail page
    if (normalizedPage === 'destination-detail.html') {
        const destDetailLink = document.getElementById('destinations-link');
        if (destDetailLink) {
            destDetailLink.classList.add('active');
        }
    }
    
    // Special case for newsletter page
    if (normalizedPage === 'newsletter.html') {
        const newsletterLink = document.querySelector('.nav-menu a[href*="newsletter"], .nav-menu a[href*="subscribe"]');
        if (newsletterLink) {
            newsletterLink.classList.add('active');
        }
    }
    
    // Special case for search page
    if (normalizedPage === 'search.html') {
        const searchLink = document.querySelector('.nav-menu a[href*="search"], .nav-menu a[href*="discover"]');
        if (searchLink) {
            searchLink.classList.add('active');
        }
    }
}