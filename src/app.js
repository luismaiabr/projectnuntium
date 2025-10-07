// /src/app.js

const express = require('express');

// Importa as rotas
const productRoutes = require('./modules/products/product.routes');
const userRoutes = require('./modules/users/user.routes');

const app = express();

app.use(express.json());

// Registra as rotas na aplicação com um prefixo /api
app.use('/api', productRoutes);
app.use('/api', userRoutes); // Adicione esta linha

module.exports = app;