import Appointment from '../database/models/appointments.js';
import DoctorAvailability from '../database/models/doctorAvailability.js';
import Notification from '../database/models/notifications.js';
import User from '../database/models/users.js';

export const createAppointment = async (req, res) => {
    try {
        const { doctorId, appointmentDate, appointmentTime } = req.body;
        const patientId = req.user.id;

        // Check if doctor exists and is a doctor
        const doctor = await User.findOne({
            where: { id: doctorId, role: 'doctor' }
        });
        if (!doctor) {
            return res.status(404).json({ message: 'Doctor not found' });
        }

        // Check if the time slot is available
        const availability = await DoctorAvailability.findOne({
            where: {
                doctorId,
                availableDate: appointmentDate
            }
        });

        if (!availability) {
            return res.status(400).json({ message: 'Doctor is not available on this date' });
        }

        const timeSlots = JSON.parse(availability.availableTimeSlots);
        if (!timeSlots.includes(appointmentTime)) {
            return res.status(400).json({ message: 'Time slot not available' });
        }

        // Check if appointment already exists for this time
        const existingAppointment = await Appointment.findOne({
            where: {
                doctorId,
                appointmentDate,
                appointmentTime,
                status: 'scheduled'
            }
        });

        if (existingAppointment) {
            return res.status(400).json({ message: 'Time slot already booked' });
        }

        // Create appointment
        const appointment = await Appointment.create({
            doctorId,
            patientId,
            appointmentDate,
            appointmentTime,
            status: 'scheduled'
        });

        // Create notification for patient
        await Notification.create({
            userId: patientId,
            message: `Your appointment with Dr. ${doctor.fullName} is scheduled for ${appointmentDate} at ${appointmentTime}`
        });

        // Create notification for doctor
        await Notification.create({
            userId: doctorId,
            message: `New appointment scheduled with ${req.user.fullName} on ${appointmentDate} at ${appointmentTime}`
        });

        res.status(201).json({
            message: 'Appointment created successfully',
            appointment
        });
    } catch (error) {
        console.error('Create appointment error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const getAppointments = async (req, res) => {
    try {
        const userId = req.user.id;
        const userRole = req.user.role;

        let whereCondition = {};

        if (userRole === 'patient') {
            whereCondition.patientId = userId;
        } else if (userRole === 'doctor') {
            whereCondition.doctorId = userId;
        } else if (userRole === 'admin') {
            // Admin can see all appointments
        } else {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        const appointments = await Appointment.findAll({
            where: whereCondition,
            include: [
                {
                    model: User,
                    as: 'doctor',
                    attributes: ['id', 'fullName', 'email']
                },
                {
                    model: User,
                    as: 'patient',
                    attributes: ['id', 'fullName', 'email']
                }
            ],
            order: [['appointmentDate', 'ASC'], ['appointmentTime', 'ASC']]
        });

        res.json({ appointments });
    } catch (error) {
        console.error('Get appointments error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const updateAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const userId = req.user.id;
        const userRole = req.user.role;

        const appointment = await Appointment.findByPk(id);
        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        // Check permissions
        if (userRole === 'patient' && appointment.patientId !== userId) {
            return res.status(403).json({ message: 'Unauthorized' });
        }
        if (userRole === 'doctor' && appointment.doctorId !== userId) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        // Update appointment
        await appointment.update({ status });

        // Create notification
        const patient = await User.findByPk(appointment.patientId);
        const doctor = await User.findByPk(appointment.doctorId);

        if (status === 'cancelled') {
            await Notification.create({
                userId: appointment.patientId,
                message: `Your appointment with Dr. ${doctor.fullName} on ${appointment.appointmentDate} has been cancelled`
            });
            await Notification.create({
                userId: appointment.doctorId,
                message: `Appointment with ${patient.fullName} on ${appointment.appointmentDate} has been cancelled`
            });
        }

        res.json({
            message: 'Appointment updated successfully',
            appointment
        });
    } catch (error) {
        console.error('Update appointment error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const cancelAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const userRole = req.user.role;

        const appointment = await Appointment.findByPk(id);
        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        // Check permissions
        if (userRole === 'patient' && appointment.patientId !== userId) {
            return res.status(403).json({ message: 'Unauthorized' });
        }
        if (userRole === 'doctor' && appointment.doctorId !== userId) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        // Update status to cancelled
        await appointment.update({ status: 'cancelled' });

        // Create notifications
        const patient = await User.findByPk(appointment.patientId);
        const doctor = await User.findByPk(appointment.doctorId);

        await Notification.create({
            userId: appointment.patientId,
            message: `Your appointment with Dr. ${doctor.fullName} on ${appointment.appointmentDate} has been cancelled`
        });
        await Notification.create({
            userId: appointment.doctorId,
            message: `Appointment with ${patient.fullName} on ${appointment.appointmentDate} has been cancelled`
        });

        res.json({ message: 'Appointment cancelled successfully' });
    } catch (error) {
        console.error('Cancel appointment error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};