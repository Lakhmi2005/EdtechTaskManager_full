const Task = require('../models/Task');
const User = require('../models/User');
const mongoose = require('mongoose');

const createTask = async (req, res, next) => {
  try {
    const { userId, title, description, dueDate, progress } = req.body;
    if (!userId || userId !== req.user.id) return res.status(403).json({ success:false, message:'userId must match logged in user' });

    const task = new Task({ userId, title, description, dueDate, progress });
    await task.save();
    res.json({ success:true, task });
  } catch (err) { next(err); }
};

const getTasks = async (req, res, next) => {
  try {
    const { id: userId, role } = req.user;

    if (role === 'student') {
      const tasks = await Task.find({ userId }).sort({ createdAt: -1 });
      return res.json({ success:true, tasks });
    }

    if (role === 'teacher') {
      const students = await User.find({ teacherId: mongoose.Types.ObjectId(userId) }).select('_id');
      const studentIds = students.map(s => s._id);

      const tasks = await Task.find({
        $or: [
          { userId: mongoose.Types.ObjectId(userId) },
          { userId: { $in: studentIds } }
        ]
      }).sort({ createdAt: -1 });

      return res.json({ success:true, tasks });
    }

    return res.status(403).json({ success:false, message:'Unknown role' });
  } catch (err) { next(err); }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { id: userId } = req.user;
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ success:false, message:'Task not found' });

    if (task.userId.toString() !== userId) return res.status(403).json({ success:false, message:'Only task owner can update' });

    const { title, description, progress, dueDate } = req.body;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (progress !== undefined) task.progress = progress;
    if (dueDate !== undefined) task.dueDate = dueDate;

    await task.save();
    res.json({ success:true, task });
  } catch (err) { next(err); }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { id: userId } = req.user;
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ success:false, message:'Task not found' });

    if (task.userId.toString() !== userId) return res.status(403).json({ success:false, message:'Only task owner can delete' });

    await task.deleteOne();
    res.json({ success:true, message:'Task deleted' });
  } catch (err) { next(err); }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
