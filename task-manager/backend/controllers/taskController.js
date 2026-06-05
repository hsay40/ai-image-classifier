import Task from '../models/Task.js';
import ActivityLog from '../models/ActivityLog.js';

const logAction = (userId, action, metadata = {}) =>
  ActivityLog.create({ user: userId, action, metadata });

export const getTasks = async (req, res) => {
  const { search = '', category, status, priority } = req.query;

  const filters = {
    user: req.user._id,
    title: { $regex: search, $options: 'i' }
  };
  if (category) filters.category = category;
  if (status) filters.status = status;
  if (priority) filters.priority = priority;

  const tasks = await Task.find(filters).sort({ status: 1, position: 1, dueDate: 1 });
  return res.json(tasks);
};

export const createTask = async (req, res) => {
  const task = await Task.create({ ...req.body, user: req.user._id });
  await logAction(req.user._id, 'TASK_CREATED', { taskId: task._id, title: task.title });
  return res.status(201).json(task);
};

export const updateTask = async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  await logAction(req.user._id, 'TASK_UPDATED', { taskId: task._id });
  return res.json(task);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  await logAction(req.user._id, 'TASK_DELETED', { taskId: req.params.id });
  return res.json({ message: 'Task deleted successfully' });
};

export const getTaskAnalytics = async (req, res) => {
  const [total, completed, upcoming, overdue] = await Promise.all([
    Task.countDocuments({ user: req.user._id }),
    Task.countDocuments({ user: req.user._id, completed: true }),
    Task.countDocuments({ user: req.user._id, dueDate: { $gte: new Date() }, completed: false }),
    Task.countDocuments({ user: req.user._id, dueDate: { $lt: new Date() }, completed: false })
  ]);

  return res.json({ total, completed, pending: total - completed, upcoming, overdue });
};

export const exportTasksCsv = async (req, res) => {
  const tasks = await Task.find({ user: req.user._id }).sort({ dueDate: 1 });
  const header = 'Title,Category,Status,Priority,Due Date,Completed\n';
  const rows = tasks
    .map(
      (task) =>
        `"${task.title.replaceAll('"', '""')}",${task.category},${task.status},${task.priority},${task.dueDate ? task.dueDate.toISOString() : ''},${task.completed}`
    )
    .join('\n');

  res.header('Content-Type', 'text/csv');
  res.attachment('tasks-export.csv');
  return res.send(header + rows);
};

export const getActivity = async (req, res) => {
  const activity = await ActivityLog.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(20);
  return res.json(activity);
};
