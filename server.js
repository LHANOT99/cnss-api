
const express = require('express');
const dotenv = require('dotenv');
const sequelize = require('./config/database');

// Import Models and Associations
require('./models');

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware
app.use(express.json());
const assureRoutes = require('./routes/assures');

app.use('/api/assures', assureRoutes);

// Health route (Objectif 01)
app.get('/api/health', (req, res) => {
    res.status(200).json({
        message: 'CNSS API is working successfully'
    });
});

// Port
const PORT = process.env.PORT || 3000;

// Connect to MySQL and create tables
async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('MySQL connected successfully');

        await sequelize.sync();
        console.log('All tables created successfully');

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Unable to connect to database:', error);
    }
}

// Start server
startServer();
