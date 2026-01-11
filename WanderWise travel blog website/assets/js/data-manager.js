// Data Manager Module for WanderWise
// Handles JSON data loading with caching and error handling

class DataManager {
    constructor() {
        this.cache = {};
        this.loadingPromises = {}; // Track ongoing fetch requests
    }

    // Load JSON data with caching
    async loadData(url) {
        // Return cached data if available
        if (this.cache[url]) {
            return this.cache[url];
        }

        // Return existing promise if already loading
        if (this.loadingPromises[url]) {
            return this.loadingPromises[url];
        }

        // Start new fetch request
        this.loadingPromises[url] = fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                // Cache the data
                this.cache[url] = data;
                // Remove the loading promise
                delete this.loadingPromises[url];
                return data;
            })
            .catch(error => {
                console.error(`Error loading data from ${url}:`, error);
                // Remove the loading promise on error
                delete this.loadingPromises[url];
                throw error;
            });

        return this.loadingPromises[url];
    }

    // Preload common data sets
    async preloadData() {
        try {
            await Promise.all([
                this.loadData('../data/blogs.json'),
                this.loadData('../data/destinations.json'),
                this.loadData('../data/categories.json')
            ]);
        } catch (error) {
            console.warn('Error preloading data:', error);
        }
    }

    // Clear cache
    clearCache() {
        this.cache = {};
        // Don't cancel ongoing requests, just let them finish
        this.loadingPromises = {};
    }

    // Get cached data without making a request
    getCachedData(url) {
        return this.cache[url] || null;
    }
}

// Create a global instance
const dataManager = new DataManager();

// Preload data when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    dataManager.preloadData();
});

// Export for use in other modules (if needed in a modular setup)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DataManager;
}