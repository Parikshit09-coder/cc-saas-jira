const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /api/tasks — fetch all tasks (newest first)
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/tasks — create a new task
router.post('/', async (req, res) => {
  try {
    const { title, description, status, priority, assigneeId } = req.body;
    if (!title?.trim()) return res.status(400).json({ error: 'Title is required' });

    const task = await Task.create({ title, description, status, priority, assigneeId });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/tasks/:id — update a task (title, desc, status, priority, assignee)
router.put('/:id', async (req, res) => {
  try {
    const { title, description, status, priority, assigneeId } = req.body;
    const update = {};
    if (title !== undefined)      update.title       = title;
    if (description !== undefined) update.description = description;
    if (status !== undefined)     update.status      = status;
    if (priority !== undefined)   update.priority    = priority;
    if (assigneeId !== undefined) update.assigneeId  = assigneeId;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: update },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/tasks/:id — delete a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/tasks/:id/comments — add a comment
router.post('/:id/comments', async (req, res) => {
  try {
    const { userId, text } = req.body;
    if (!text?.trim()) return res.status(400).json({ error: 'Comment text is required' });

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $push: { comments: { userId, text, createdAt: new Date() } } },
      { new: true }
    );
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/tasks/:id/comments/:commentId — remove a comment
router.delete('/:id/comments/:commentId', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $pull: { comments: { _id: req.params.commentId } } },
      { new: true }
    );
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
