require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./connect_db/db');
const productRoutes = require('./routing/productRoutes');
const authRoutes = require('./routing/authRoutes');
const authMiddleware = require('./auth/authMiddleware');

const app = express();

// Middleware
app.use(cors({
    origin: true, // Reflects the request origin, better than '*' for some cases
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: [
        'Content-Type',
        'Authorization',
        'x-auth-token',
        'X-Requested-With',
        'Accept',
        'Origin'
    ]
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes); // Auth routes stay public (login/register)
app.use('/api', authMiddleware, productRoutes); // Protect all product routes


// Database connection
connectDB();

// Root route for testing
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5002;

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;

