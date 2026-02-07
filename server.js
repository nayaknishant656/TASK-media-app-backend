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

// Connect to Database first
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5002;

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to connect to the database. Server not started.');
        process.exit(1);
    }
};

startServer();
