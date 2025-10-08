// product routes placeholder
const { Router } = require('express');
const productController = require('./product.controller');

const router = Router();

router.get('/products', productController.getAllProducts);
router.post('/products', productController.createProduct);
router.delete('/products/:id', productController.deleteProduct);
router.get('/categories/ids', productController.listCategoryIds);
// ... outras rotas

module.exports = router;