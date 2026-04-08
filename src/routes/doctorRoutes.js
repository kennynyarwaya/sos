import express from 'express';
import {
    getAvailableDoctors,
    getDoctorAvailability,
    setDoctorAvailability,
    updateDoctorAvailability,
    deleteDoctorAvailability
} from '../controllers/doctorController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAvailableDoctors);
router.get('/:doctorId/availability', getDoctorAvailability);

// Protected routes (doctors only)
router.post('/availability', authenticate, setDoctorAvailability);
router.put('/availability/:id', authenticate, updateDoctorAvailability);
router.delete('/availability/:id', authenticate, deleteDoctorAvailability);

export default router;