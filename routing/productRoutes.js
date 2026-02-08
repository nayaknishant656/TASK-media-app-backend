const express = require('express');
const router = express.Router();
const { createProduct, fetchDataFromDatabase } = require('../controllers/productController');

router.post('/products', createProduct);
router.get('/products', fetchDataFromDatabase);

module.exports = router;



