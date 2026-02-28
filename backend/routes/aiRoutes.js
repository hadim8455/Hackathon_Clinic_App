import express from 'express';
import { checkSymptoms, explainPrescription, flagRisk, predictAnalytics } from '../controllers/aiController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/symptom-checker', protect, restrictTo('Doctor', 'Admin'), checkSymptoms);
router.post('/explain-prescription', protect, explainPrescription);
router.post('/risk-flagging', protect, restrictTo('Doctor', 'Admin'), flagRisk);
router.get('/predictive-analytics', protect, restrictTo('Admin'), predictAnalytics);

export default router;
