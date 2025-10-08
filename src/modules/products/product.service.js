// product service placeholder
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const findAll = async (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;
    return prisma.product.findMany({
        skip: skip,
        take: parseInt(limit),
        include: { // Inclui dados das tabelas relacionadas
            category: true,
            situation: true,
        }
    });
};

const findById = async (id) => {
    return prisma.product.findUnique({ where: { id: parseInt(id) } });
};

const create = async (productData) => {
    const { productCategoryId, situationId, ...rest } = productData;

    // validate referenced records exist
    if (productCategoryId) {
        const cat = await prisma.productCategory.findUnique({ where: { id: parseInt(productCategoryId) } });
        if (!cat) throw new Error(`Category not found with id ${productCategoryId}`);
    }
    if (situationId) {
        const sit = await prisma.situation.findUnique({ where: { id: parseInt(situationId) } });
        if (!sit) throw new Error(`Situation not found with id ${situationId}`);
    }

    return prisma.product.create({
        data: {
            ...rest,
            // connect relations explicitly (matches your schema relation fields)
            category: productCategoryId ? { connect: { id: parseInt(productCategoryId) } } : undefined,
            situation: situationId ? { connect: { id: parseInt(situationId) } } : undefined,
        },
    });
};

// ... outros métodos (update, delete)

module.exports = {
    findAll,
    findById,
    create,
};