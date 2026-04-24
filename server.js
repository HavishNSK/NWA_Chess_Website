const express = require('express');
const path = require('path');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;
/** Listen on all interfaces so phones on the same Wi-Fi can connect (override with HOST=127.0.0.1). */
const HOST = process.env.HOST || '0.0.0.0';

function getLanIPv4Addresses() {
    const results = [];
    const nets = os.networkInterfaces();
    if (!nets) return results;
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            const isIPv4 = net.family === 'IPv4' || net.family === 4;
            if (isIPv4 && !net.internal) {
                results.push(net.address);
            }
        }
    }
    return results;
}

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Route for the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(PORT, HOST, () => {
    console.log(`Server: http://localhost:${PORT}`);
    console.log(`Serving: ${__dirname}`);
    const lan = getLanIPv4Addresses();
    if (lan.length) {
        console.log('\nPhone (same Wi-Fi), try:');
        for (const addr of lan) {
            console.log(`   http://${addr}:${PORT}`);
        }
    } else {
        console.log('\nPhone: use this machine\'s Wi-Fi IP and port ' + PORT + ' (same network).');
    }
});
