import express from 'express';
import {
    createAppointment,
    getAppointments,
    updateAppointment,
    cancelAppointment
} from '../controllers/appointmentController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All appointment routes require authentication
router.use(authenticate);

router.post('/', createAppointment);
router.get('/', getAppointments);
router.put('/:id', updateAppointment);
router.delete('/:id/cancel', cancelAppointment);

export default router;