# WanderWise Travel Blog

Welcome to WanderWise, your ultimate travel companion for discovering amazing destinations and travel stories.

## How to Run the Website

Since this website uses JavaScript to dynamically load components (headers, footers, etc.), you'll need to serve it using a local web server to avoid CORS (Cross-Origin Resource Sharing) errors.

### Method 1: Using Python
If you have Python installed:
```bash
# Navigate to the project directory
cd "c:\PRIYANJALI PRO\PROJECTS\WanderWise travel blog website"

# Start the server (Python 3+)
python -m http.server 8000
```

Then open your browser and go to `http://localhost:8000`

### Method 2: Using Node.js
If you have Node.js installed:
```bash
# Install live-server globally
npm install -g live-server

# Navigate to the project directory
cd "c:\PRIYANJALI PRO\PROJECTS\WanderWise travel blog website"

# Start the server
live-server
```

### Method 3: Using PHP
If you have PHP installed:
```bash
# Navigate to the project directory
cd "c:\PRIYANJALI PRO\PROJECTS\WanderWise travel blog website"

# Start the server
php -S localhost:8000
```

## Features

- Responsive design that works on all devices
- Dynamic component loading for headers, footers, and newsletters
- Interactive maps and destination listings
- Blog posts and travel stories
- Newsletter subscription

## Project Structure

- `assets/` - Contains CSS and JavaScript files
- `components/` - Reusable HTML components (header, footer, etc.)
- `data/` - JSON files with content data
- `pages/` - Individual page HTML files

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- No frameworks or external dependencies