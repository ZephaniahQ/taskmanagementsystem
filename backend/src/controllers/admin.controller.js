const User = require('../models/user.model');
const Task = require('../models/task.model');

exports.getDashboard = async (req, res, next) => {
  try {
    const totalUsers = await User.getCount();
    const totalTasks = await Task.getCount();

    res.json({
      success: true,
      data: {
        totalUsers,
        totalTasks
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.getAll();

    res.json({
      success: true,
      data: { 
        users,
        count: users.length
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.toggleBlockUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if user exists
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Prevent admin from blocking themselves
    if (parseInt(id) === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot block yourself'
      });
    }

    const updatedUser = await User.toggleBlock(id);

    res.json({
      success: true,
      message: `User ${updatedUser.is_blocked ? 'blocked' : 'unblocked'} successfully`,
      data: { user: updatedUser }
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllTasks = async (req, res, next) => {
  try {
    const tasks = await Task.getAll();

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

    await Task.delete(id);

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
