const express = require('express');
const router = express.Router();
const { createProduct, fetchDataFromDatabase } = require('../controllers/productController');
// const authMiddleware = require('../auth/authMiddleware');

router.post('/products', createProduct);
router.get('/products', fetchDataFromDatabase);

module.exports = router;
