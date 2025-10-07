// product controller placeholder
const productService = require('./product.service');

const getAllProducts = async (req, res) => {
    try {
        const { page, limit } = req.query;
        const products = await productService.findAll(page, limit);
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
};

const createProduct = async (req, res) => {
    try {
        const newProduct = await productService.create(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error: error.message });
    }
};

// ... outros controllers

module.exports = {
    getAllProducts,
    createProduct,
};