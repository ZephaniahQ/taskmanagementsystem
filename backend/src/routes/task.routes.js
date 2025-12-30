const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const { authenticate } = require('../middleware/auth');

router.post('/', authenticate, taskController.createTask);
router.get('/', authenticate, taskController.getTasks);
router.put('/:id', authenticate, taskController.updateTask);
router.patch('/:id/toggle', authenticate, taskController.toggleTaskComplete);
router.delete('/:id', authenticate, taskController.deleteTask);

module.exports = router;
