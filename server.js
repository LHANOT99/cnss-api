
const express = require('express');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());

// Test route
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'CNSS API is running successfully'
    });
});

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`CNSS API running on port ${PORT}`);
});
