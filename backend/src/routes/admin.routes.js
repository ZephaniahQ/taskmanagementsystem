const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { authenticate, isAdmin } = require('../middleware/auth');

router.get('/dashboard', authenticate, isAdmin, adminController.getDashboard);
router.get('/users', authenticate, isAdmin, adminController.getAllUsers);
router.patch('/users/:id/toggle-block', authenticate, isAdmin, adminController.toggleBlockUser);
router.get('/tasks', authenticate, isAdmin, adminController.getAllTasks);
router.delete('/tasks/:id', authenticate, isAdmin, adminController.deleteTask);

module.exports = router;
