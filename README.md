# NWA Chess Academy website

A modern, responsive website for **NWA Chess Academy LLC** (Bentonville, AR).

## Features

- Modern, polished website design
- Responsive layout for all devices
- Smooth scrolling navigation
- Contact form
- Service listings

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Server

You have two server options:

**Option 1: Express Server (Port 3000)**
```bash
npm start
```
Or run directly:
```bash
node server.js
```
Website: **http://localhost:3000**

**Option 2: Native HTTP Server (Port 8080)**
```bash
npm run start:alt
```
Or run directly:
```bash
node server-alt.js
```
Website: **http://localhost:8080**

### Alternative: Python Server

If you prefer using Python, you can also run:
```bash
python3 -m http.server 8000
```

Then visit: **http://localhost:8000**

## Project Structure

```
nwa-chess-tutoring/
├── index.html      # Main HTML file
├── styles.css      # All styling
├── script.js       # JavaScript functionality
├── server.js       # Express server
├── package.json    # Node.js dependencies
└── README.md       # This file
```

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- Express.js (for server)

## License

MIT
