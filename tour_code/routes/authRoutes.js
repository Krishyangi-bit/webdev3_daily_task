const express = require('express');
const authrRouter = express.Router();
const authController = require('../controller/authController');

authrRouter.post('/register', authController.registerUser);
authrRouter.post('/login', authController.loginUser);
authrRouter.post('/logout' ,authController.logoutUser);

module.exports = authrRouter;