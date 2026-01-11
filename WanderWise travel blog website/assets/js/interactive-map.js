// JavaScript for interactive map page
// Contains interactive map page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('Interactive map page loaded');
    
    // Initialize map page features
    initMapFeatures();
});

function initMapFeatures() {
    // Map page specific functionality
    console.log('Initializing map page features');
    
    // Add event listeners to map markers
    initializeMarkerInteractions();
    
    // Initialize horizontal scrolling functionality
    initializeHorizontalScrolling();
}

function initializeMarkerInteractions() {
    const markers = document.querySelectorAll('.map-marker');
    
    markers.forEach(marker => {
        // Add click event to navigate to destination detail
        marker.addEventListener('click', function() {
            const locationName = this.getAttribute('data-location');
            const encodedLocation = encodeURIComponent(locationName);
            
            // Navigate to destination detail page with location parameter
            window.location.href = `pages/destination-detail.html?location=${encodedLocation}`;
        });
        
        // Add mouseover event to show tooltip
        marker.addEventListener('mouseover', function() {
            const tooltip = this.querySelector('.marker-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '1';
                tooltip.style.visibility = 'visible';
            }
        });
        
        // Add mouseout event to hide tooltip
        marker.addEventListener('mouseout', function() {
            const tooltip = this.querySelector('.marker-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '0';
                tooltip.style.visibility = 'hidden';
            }
        });
        
        // Touch events for mobile devices
        marker.addEventListener('touchstart', function(e) {
            e.preventDefault(); // Prevent default behavior
            const tooltip = this.querySelector('.marker-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '1';
                tooltip.style.visibility = 'visible';
            }
        });
        
        // Touch end event to hide tooltip
        marker.addEventListener('touchend', function(e) {
            const tooltip = this.querySelector('.marker-tooltip');
            if (tooltip) {
                // Add a small delay before hiding to allow for better touch interaction
                setTimeout(() => {
                    tooltip.style.opacity = '0';
                    tooltip.style.visibility = 'hidden';
                }, 2000); // Hide after 2 seconds
            }
        });
        
        // Touch cancel event to hide tooltip
        marker.addEventListener('touchcancel', function() {
            const tooltip = this.querySelector('.marker-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '0';
                tooltip.style.visibility = 'hidden';
            }
        });
    });
}

// Function to add a new marker dynamically (if needed in the future)
function addMarker(topPercent, leftPercent, locationName) {
    const mapContainer = document.querySelector('.map-container');
    const marker = document.createElement('div');
    
    marker.className = 'map-marker';
    marker.style.top = `${topPercent}%`;
    marker.style.left = `${leftPercent}%`;
    marker.setAttribute('data-location', locationName);
    
    const tooltip = document.createElement('div');
    tooltip.className = 'marker-tooltip';
    tooltip.textContent = locationName;
    
    marker.appendChild(tooltip);
    mapContainer.appendChild(marker);
    
    // Add event listeners to the new marker
    initializeMarkerInteractions();
}

// Function to initialize horizontal scrolling functionality
function initializeHorizontalScrolling() {
    const mapContainer = document.querySelector('.map-container');
    
    if (!mapContainer) return;
    
    let isDown = false;
    let startX;
    let startY;
    let scrollLeft;
    let scrollTop;
    
    // Mouse events for desktop and touch devices
    mapContainer.addEventListener('mousedown', (e) => {
        if (e.target.classList.contains('map-marker') || 
            e.target.classList.contains('marker-tooltip')) {
            return; // Don't initiate drag if clicking on marker or tooltip
        }
        isDown = true;
        startX = e.pageX - mapContainer.offsetLeft;
        startY = e.pageY - mapContainer.offsetTop;
        scrollLeft = mapContainer.scrollLeft;
        scrollTop = mapContainer.scrollTop;
        mapContainer.style.cursor = 'grabbing';
        
        // Prevent context menu on long press
        e.preventDefault();
    });
    
    mapContainer.addEventListener('mouseleave', () => {
        isDown = false;
        mapContainer.style.cursor = 'default';
    });
    
    mapContainer.addEventListener('mouseup', () => {
        isDown = false;
        mapContainer.style.cursor = 'default';
    });
    
    mapContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const x = e.pageX - mapContainer.offsetLeft;
        const y = e.pageY - mapContainer.offsetTop;
        const walkX = (x - startX) * 2; // Horizontal scroll multiplier
        const walkY = (y - startY) * 2; // Vertical scroll multiplier
        mapContainer.scrollLeft = scrollLeft - walkX;
        mapContainer.scrollTop = scrollTop - walkY;
        
        // Prevent text selection during drag
        e.preventDefault();
    });
    
    // Touch events for mobile
    mapContainer.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        isDown = true;
        startX = touch.pageX - mapContainer.offsetLeft;
        startY = touch.pageY - mapContainer.offsetTop;
        scrollLeft = mapContainer.scrollLeft;
        scrollTop = mapContainer.scrollTop;
        
        // Prevent default only when needed
        if (e.cancelable) {
            e.preventDefault();
        }
    }, { passive: false });
    
    mapContainer.addEventListener('touchend', () => {
        isDown = false;
    });
    
    mapContainer.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const touch = e.touches[0];
        const x = touch.pageX - mapContainer.offsetLeft;
        const y = touch.pageY - mapContainer.offsetTop;
        const walkX = (x - startX) * 2; // Horizontal scroll multiplier
        const walkY = (y - startY) * 2; // Vertical scroll multiplier
        mapContainer.scrollLeft = scrollLeft - walkX;
        mapContainer.scrollTop = scrollTop - walkY;
        
        // Prevent scrolling the page when dragging the map
        if (e.cancelable) {
            e.preventDefault();
        }
    }, { passive: false });
    
    // Add wheel event for mouse wheel scrolling
    mapContainer.addEventListener('wheel', (e) => {
        e.preventDefault();
        mapContainer.scrollLeft += e.deltaX * 1.5; // Horizontal scrolling
        mapContainer.scrollTop += e.deltaY * 1.5;  // Vertical scrolling
    }, { passive: false });
}

// Function to filter markers based on user input (if needed in the future)
function filterMarkers(searchTerm) {
    const markers = document.querySelectorAll('.map-marker');
    
    markers.forEach(marker => {
        const locationName = marker.getAttribute('data-location').toLowerCase();
        
        if (locationName.includes(searchTerm.toLowerCase())) {
            marker.style.opacity = '1';
            marker.style.visibility = 'visible';
            marker.style.display = 'block';
        } else {
            marker.style.opacity = '0';
            marker.style.visibility = 'hidden';
            marker.style.display = 'none';
        }
    });
}