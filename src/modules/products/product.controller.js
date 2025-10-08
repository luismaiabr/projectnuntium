// product controller placeholder
const productService = require('./product.service');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const getAllProducts = async (req, res) => {
    try {
        const { page, limit } = req.query;
        const products = await productService.findAll(page, limit);
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
};

// In your controller file
const deleteProduct = async (req, res) => {
    try {
        // 1. Extrai o ID dos parâmetros da rota (ex: /products/123)
        const { id } = req.params;
        const productId = parseInt(id, 10);

        // 2. Valida se o ID é um número válido
        if (isNaN(productId)) {
            return res.status(400).json({ error: 'O ID do produto deve ser um número válido.' });
        }

        // 3. Usa o Prisma para deletar o produto
        await prisma.product.delete({
            where: {
                id: productId,
            },
        });

        // 4. Responde com status 204 (No Content), indicando sucesso na exclusão
        res.status(204).send();

    } catch (err) {
        // 5. Trata erros comuns, como produto não encontrado
        if (err.code === 'P2025') {
            // Este código de erro do Prisma indica que o registro a ser deletado não foi encontrado
            return res.status(404).json({ error: 'Produto não encontrado.' });
        }

        // Para outros erros inesperados, retorna um erro 500
        console.error('Falha ao deletar produto:', err);
        res.status(500).json({ error: 'Ocorreu um erro inesperado ao deletar o produto.' });
    }
};
const createProduct = async (req, res) => {
    try {
        // Data is now sourced from the request body
        const { name, productCategoryId, situationId } = req.body;

        // 1. Validate the incoming data
        if (!name || !productCategoryId || !situationId) {
            // Send a 400 Bad Request response if data is missing
            return res.status(400).json({ 
                error: 'Missing required fields: name, productCategoryId, and situationId are required.' 
            });
        }
        
        // 2. Call Prisma to create the product in the database
        const newProduct = await prisma.product.create({
            data: {
                name: name,
                productCategoryId: parseInt(productCategoryId),
                situationId: parseInt(situationId),
            },
            include: {
                category: true,
                situation: true,
            },
        });

        // 3. Create a clean response object to avoid circular references
        const responseProduct = {
            id: newProduct.id,
            name: newProduct.name,
            categoryName: newProduct.category.name,
            situationDescription: newProduct.situation.description,
        };

        // 4. Send a 201 Created success response with the new product data
        res.status(201).json(responseProduct);

    } catch (err) {
        // 5. Catch any errors and send a 500 Internal Server Error response
        console.error('Failed to create product:', err);
        res.status(500).json({ error: 'An unexpected error occurred while creating the product.' });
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
    deleteProduct
};
// ... outros controllers
