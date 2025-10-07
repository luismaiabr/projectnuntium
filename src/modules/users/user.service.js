// user service placeholder
// /src/modules/users/user.service.js

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

/**
 * Cria um novo usuário com senha criptografada.
 */
const create = async (userData) => {
    // Gera o hash da senha antes de salvar no banco
    const hashedPassword = await bcrypt.hash(userData.password, 10); // 10 é o "salt rounds"

    return prisma.user.create({
        data: {
            ...userData,
            password: hashedPassword, // Salva a senha criptografada
        },
        select: { // O 'select' evita que a senha seja retornada na resposta
            id: true,
            name: true,
            email: true,
            situationId: true,
            createdAt: true,
            updatedAt: true,
        }
    });
};

/**
 * Encontra todos os usuários com paginação.
 */
const findAll = async (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;
    return prisma.user.findMany({
        skip: skip,
        take: parseInt(limit),
        select: { // Garante que a senha nunca seja exposta nos endpoints de lista
            id: true,
            name: true,
            email: true,
            situation: true, // Inclui os dados da situação relacionada
        }
    });
};

/**
 * Encontra um usuário pelo seu ID.
 */
const findById = async (id) => {
    return prisma.user.findUnique({
        where: { id: parseInt(id) },
        select: {
            id: true,
            name: true,
            email: true,
            situation: true,
        }
    });
};

/**
 * Atualiza os dados de um usuário.
 */
const update = async (id, userData) => {
    // Se a senha estiver sendo atualizada, criptografa a nova senha
    if (userData.password) {
        userData.password = await bcrypt.hash(userData.password, 10);
    }

    return prisma.user.update({
        where: { id: parseInt(id) },
        data: userData,
        select: {
            id: true,
            name: true,
            email: true,
            situationId: true,
        }
    });
};

/**
 * Deleta um usuário pelo seu ID.
 */
const remove = async (id) => {
    return prisma.user.delete({
        where: { id: parseInt(id) },
    });
};


module.exports = {
    create,
    findAll,
    findById,
    update,
    remove,
};
