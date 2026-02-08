require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./connect_db/db');
const productRoutes = require('./routing/productRoutes');
const authRoutes = require('./routing/authRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', productRoutes);
app.use('/api/auth', authRoutes);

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

