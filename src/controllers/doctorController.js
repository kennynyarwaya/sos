import DoctorAvailability from '../database/models/doctorAvailability.js';
import User from '../database/models/users.js';

export const getAvailableDoctors = async (req, res) => {
    try {
        const doctors = await User.findAll({
            where: { role: 'doctor' },
            attributes: ['id', 'fullName', 'email', 'phoneNUmber', 'profile_image']
        });

        res.json({ doctors });
    } catch (error) {
        console.error('Get doctors error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const getDoctorAvailability = async (req, res) => {
    try {
        const { doctorId } = req.params;
        const { date } = req.query;

        let whereCondition = { doctorId };

        if (date) {
            whereCondition.availableDate = date;
        }

        const availability = await DoctorAvailability.findAll({
            where: whereCondition,
            order: [['availableDate', 'ASC']]
        });

        res.json({ availability });
    } catch (error) {
        console.error('Get doctor availability error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const setDoctorAvailability = async (req, res) => {
    try {
        const { availableDate, availableTimeSlots } = req.body;
        const doctorId = req.user.id;

        // Check if user is a doctor
        if (req.user.role !== 'doctor') {
            return res.status(403).json({ message: 'Only doctors can set availability' });
        }

        // Check if availability already exists for this date
        const existingAvailability = await DoctorAvailability.findOne({
            where: { doctorId, availableDate }
        });

        if (existingAvailability) {
            // Update existing availability
            await existingAvailability.update({ availableTimeSlots: JSON.stringify(availableTimeSlots) });
            res.json({
                message: 'Availability updated successfully',
                availability: existingAvailability
            });
        } else {
            // Create new availability
            const availability = await DoctorAvailability.create({
                doctorId,
                availableDate,
                availableTimeSlots: JSON.stringify(availableTimeSlots)
            });
            res.status(201).json({
                message: 'Availability set successfully',
                availability
            });
        }
    } catch (error) {
        console.error('Set doctor availability error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const updateDoctorAvailability = async (req, res) => {
    try {
        const { id } = req.params;
        const { availableTimeSlots } = req.body;

        const availability = await DoctorAvailability.findByPk(id);
        if (!availability) {
            return res.status(404).json({ message: 'Availability not found' });
        }

        // Check if user is the doctor who created this availability
        if (req.user.role !== 'doctor' || availability.doctorId !== req.user.id) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        await availability.update({ availableTimeSlots: JSON.stringify(availableTimeSlots) });

        res.json({
            message: 'Availability updated successfully',
            availability
        });
    } catch (error) {
        console.error('Update doctor availability error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const deleteDoctorAvailability = async (req, res) => {
    try {
        const { id } = req.params;

        const availability = await DoctorAvailability.findByPk(id);
        if (!availability) {
            return res.status(404).json({ message: 'Availability not found' });
        }

        // Check if user is the doctor who created this availability
        if (req.user.role !== 'doctor' || availability.doctorId !== req.user.id) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        await availability.destroy();

        res.json({ message: 'Availability deleted successfully' });
    } catch (error) {
        console.error('Delete doctor availability error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};