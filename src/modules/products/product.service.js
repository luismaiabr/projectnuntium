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
    return prisma.product.create({ data: productData });
};

// ... outros métodos (update, delete)

module.exports = {
    findAll,
    findById,
    create,
};