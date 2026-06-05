import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Task from '../models/Task.js';
import { schoolTasks } from './sampleTasks.js';

dotenv.config({ path: '../.env' });
await connectDB();

try {
  await Task.deleteMany();
  await User.deleteMany();

  const user = await User.create({
    name: 'Indus Coordinator',
    email: 'coordinator@indusschool.edu',
    password: 'Password@123'
  });

  await Task.insertMany(
    schoolTasks.map((task, idx) => ({
      ...task,
      user: user._id,
      dueDate: new Date(Date.now() + (idx + 1) * 24 * 60 * 60 * 1000),
      reminderAt: new Date(Date.now() + idx * 12 * 60 * 60 * 1000),
      position: idx,
      completed: task.status === 'done',
      tags: ['Indus', 'IB', task.category]
    }))
  );

  console.log('Seed data inserted');
} catch (error) {
  console.error(error);
} finally {
  await mongoose.connection.close();
}
