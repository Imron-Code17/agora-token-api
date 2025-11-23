require('dotenv').config();
const express = require('express');
const cors = require('cors');
const tokenRoutes = require('./routes/tokenRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Load Agora config (akan exit jika credentials tidak ada)
require('./config/agora');

// Routes
app.use('/api', tokenRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        code: 200,
        message: 'Agora Token API is running',
        timestamp: new Date().toISOString()
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        code: 200,
        message: 'Agora Token Generation API',
        endpoints: {
            generate_token: 'POST /api/token-generate',
            health_check: 'GET /health'
        },
        usage: {
            method: 'POST',
            url: '/api/token-generate',
            body: {
                channel_name: "your_channel_name"
            }
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        code: 404,
        message: `Route ${req.method} ${req.url} not found`
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).json({
        code: 500,
        message: 'Internal server error'
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Agora Token API Server started on port ${PORT}`);
    console.log(`📍 Health check: http://localhost:${PORT}/health`);
    console.log(`📍 Generate token: POST http://localhost:${PORT}/api/token-generate`);
});

module.exports = app;