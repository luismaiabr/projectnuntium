// user routes placeholder
// /src/modules/users/user.routes.js

const { Router } = require('express');
const userController = require('./user.controller');

const router = Router();

router.post('/users', userController.createUser);
router.get('/users', userController.getAllUsers);
router.get('/users/:id', userController.getUserById);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);

module.exports = router;