import DoctorAvailability from "../models/doctorAvailability.js";
import User from "../models/users.js";

export const seedDoctorAvailability = async () => {
    try {
        // Check if doctor availability already exist
        const existingAvailability = await DoctorAvailability.count();
        if (existingAvailability > 0) {
            console.log("Doctor availability already seeded. Skipping...");
            return;
        }

        // Get a user to use as doctor
        const doctor = await User.findOne();
        if (!doctor) {
            console.log("No doctors found. Skipping...");
            return;
        }

        const availability = [
            {
                doctorId: doctor.id,
                availableDate: "2026-04-15",
                availableTimeSlots: JSON.stringify(["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"])
            },
            {
                doctorId: doctor.id,
                availableDate: "2026-04-16",
                availableTimeSlots: JSON.stringify(["10:00 AM", "11:30 AM", "01:00 PM", "03:30 PM"])
            },
            {
                doctorId: doctor.id,
                availableDate: "2026-04-17",
                availableTimeSlots: JSON.stringify(["08:00 AM", "09:30 AM", "02:00 PM", "04:00 PM", "05:00 PM"])
            },
            {
                doctorId: doctor.id,
                availableDate: "2026-04-20",
                availableTimeSlots: JSON.stringify(["10:00 AM", "11:00 AM", "12:00 PM", "03:00 PM"])
            }
        ];

        await DoctorAvailability.bulkCreate(availability);
        console.log("Doctor availability seeded successfully");
    } catch (error) {
        console.error("Error seeding doctor availability:", error.message);
        throw error;
    }
};
