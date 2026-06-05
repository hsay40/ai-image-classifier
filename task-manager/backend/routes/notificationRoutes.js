import express from 'express';
import protect from '../middleware/authMiddleware.js';
import { getUpcomingNotifications } from '../controllers/notificationController.js';

const router = express.Router();

router.get('/', protect, getUpcomingNotifications);

export default router;
