import express from 'express';
import {
  createTask,
  deleteTask,
  exportTasksCsv,
  getActivity,
  getTaskAnalytics,
  getTasks,
  updateTask
} from '../controllers/taskController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.get('/', getTasks);
router.post('/', createTask);
router.get('/analytics', getTaskAnalytics);
router.get('/export/csv', exportTasksCsv);
router.get('/activity', getActivity);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
