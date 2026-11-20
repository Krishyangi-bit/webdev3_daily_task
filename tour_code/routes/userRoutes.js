const express = require('express');
const userRouter = express.Router();

const userController = require('../controller/userController');

const protect = require('../middleware/authMiddleware');
const restrictTo = require('../middleware/roleMiddleware');

// GET all users
userRouter.get('/users', protect, userController.getAllUsers);

// GET user by ID
userRouter.get('/users/:id',protect, userController.getUserById);

// UPDATE user by ID
userRouter.put('/users/:id', protect, restrictTo('superadmin'), userController.updateUserById);

// DELETE user by ID
userRouter.delete('/users/:id', protect, restrictTo('superadmin'), userController.deleteUserById); 

module.exports = userRouter;