import express from 'express';
import { createPrescription, getPatientPrescriptions } from '../controllers/prescriptionController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, restrictTo('Doctor', 'Admin'), createPrescription);
router.get('/patient/:patientId', protect, getPatientPrescriptions);

export default router;
