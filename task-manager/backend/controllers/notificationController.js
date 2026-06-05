import Task from '../models/Task.js';

export const getUpcomingNotifications = async (req, res) => {
  const inNext48h = new Date(Date.now() + 48 * 60 * 60 * 1000);
  const tasks = await Task.find({
    user: req.user._id,
    completed: false,
    dueDate: { $gte: new Date(), $lte: inNext48h }
  }).sort({ dueDate: 1 });

  return res.json(
    tasks.map((task) => ({
      id: task._id,
      message: `${task.title} is due on ${new Date(task.dueDate).toLocaleString()}`,
      dueDate: task.dueDate
    }))
  );
};
