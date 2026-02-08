const Product = require('../models/Product');

// @desc    Create a new product
// @route   POST /api/products
// @access  Public
const createProduct = async (req, res) => {
    try {
        const { name, price, description } = req.body;

        const product = new Product({
            name,
            price,
            description,
        });

        const createdProduct = await product.save();

        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const fetchDataFromDatabase = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


module.exports = {
    createProduct,
    fetchDataFromDatabase,
};

