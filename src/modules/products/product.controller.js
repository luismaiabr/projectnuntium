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

// Controller para listar ids das categorias
const listCategoryIds = async (req, res) => {
  try {
    // Tenta carregar um model local se existir (ajuste o caminho conforme sua estrutura)
    let Category = null;
    try {
      Category = require('../../models/category.model');
    } catch (err) {
      // model não encontrado — fallback para resposta vazia
    }

    if (Category && typeof Category.find === 'function') {
      // Exemplo para Mongoose
      const docs = await Category.find({}, { _id: 1 }).lean();
      const ids = docs.map(d => d._id);
      return res.json(ids);
    }

    // Se não houver model, retorna array vazio (ou substitua pela lógica real)
    return res.json([]);
  } catch (err) {
    console.error('Erro listando ids de categorias:', err);
    return res.status(500).json({ error: 'Erro interno' });
  }
};

// ... outros controllers

// ✅ Export all functions in one object
module.exports = {
    getAllProducts,
    createProduct,
    listCategoryIds, // Add the function here
};
// ... outros controllers
