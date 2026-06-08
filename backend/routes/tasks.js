import express from 'express';
import Task from '../models/Task.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all tasks for the authenticated user
router.get('/', auth, async (req, res) => {
  try {
    const { search, completed, priority, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    const conditions = [{ $or: [{ user: req.user._id }, { userId: req.user._id }] }];

    // Filter by completion status
    if (completed !== undefined) {
      conditions.push({ completed: completed === 'true' });
    }

    if (req.query.status) {
      conditions.push({ status: req.query.status });
    }

    // Filter by priority
    if (priority) {
      conditions.push({ priority });
    }

    // Search in title and description
    if (search) {
      conditions.push({
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ],
      });
    }

    const query = { $and: conditions };
    const tasks = await Task.find(query).sort({ [sortBy]: sortOrder === 'desc' ? -1 : 1 });

    res.json({ tasks });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create a new task
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, priority, status } = req.body;
    const taskStatus = status || 'pending';

    const task = new Task({
      title,
      description,
      status: taskStatus,
      completed: taskStatus === 'completed',
      priority: priority || 'medium',
      user: req.user._id,
      userId: req.user._id,
    });

    await task.save();
    await task.populate('user', 'username');

    res.status(201).json({ task });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get a specific task
router.get('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      $or: [{ user: req.user._id }, { userId: req.user._id }],
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ task });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update a task
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, description, completed, priority, status } = req.body;
    const update = {};

    if (title !== undefined) update.title = title;
    if (description !== undefined) update.description = description;
    if (priority !== undefined) update.priority = priority;

    if (status !== undefined) {
      update.status = status;
      update.completed = status === 'completed';
    } else if (completed !== undefined) {
      update.completed = completed;
      update.status = completed ? 'completed' : 'pending';
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, $or: [{ user: req.user._id }, { userId: req.user._id }] },
      update,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ task });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete a task
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      $or: [{ user: req.user._id }, { userId: req.user._id }],
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
