import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import cron from 'node-cron';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import Task from './models/Task.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/notifications', notificationRoutes);

app.use(notFound);
app.use(errorHandler);

cron.schedule('0 * * * *', async () => {
  const reminderWindow = new Date(Date.now() + 6 * 60 * 60 * 1000);
  const tasks = await Task.find({ completed: false, reminderAt: { $lte: reminderWindow, $gte: new Date() } })
    .select('title reminderAt user')
    .lean();

  if (tasks.length) {
    console.log(`[Reminder Job] ${tasks.length} reminders due soon.`);
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend server running on port ${PORT}`));
