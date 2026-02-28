import express from 'express';
import { getPatients, registerPatient } from '../controllers/patientController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getPatients);
router.post('/', protect, restrictTo('Receptionist', 'Admin'), registerPatient);

export default router;
