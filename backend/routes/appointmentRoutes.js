import express from 'express';
import { getAppointments, createAppointment } from '../controllers/appointmentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getAppointments);
router.post('/', protect, createAppointment);

export default router;
