// product routes placeholder
const { Router } = require('express');
const productController = require('./product.controller');

const router = Router();

router.get('/products', productController.getAllProducts);
router.post('/products', productController.createProduct);
// ... outras rotas

module.exports = router;