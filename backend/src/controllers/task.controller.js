const Task = require('../models/task.model');
const { validateRequired } = require('../utils/validation');

exports.createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    // Validate required fields
    const missing = validateRequired(['title'], req.body);
    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }

    const task = await Task.create({
      userId: req.user.id,
      title,
      description: description || ''
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: { task }
    });
  } catch (error) {
    next(error);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.findByUserId(req.user.id);

    res.json({
      success: true,
      data: { 
        tasks,
        count: tasks.length
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    // Validate at least one field is provided
    if (title === undefined && description === undefined) {
      return res.status(400).json({
        success: false,
        message: 'At least one field (title or description) is required'
      });
    }

    // Check if task exists
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Check if task belongs to user
    if (task.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to update this task'
      });
    }

    const updatedTask = await Task.update(id, { title, description });

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: { task: updatedTask }
    });
  } catch (error) {
    next(error);
  }
};

exports.toggleTaskComplete = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if task exists
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Check if task belongs to user
    if (task.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to modify this task'
      });
    }

    const updatedTask = await Task.toggleComplete(id);

    res.json({
      success: true,
      message: 'Task status updated successfully',
      data: { task: updatedTask }
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if task exists
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Check if task belongs to user
    if (task.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this task'
      });
    }

    await Task.delete(id);

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
