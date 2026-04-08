import appointment from "../models/appointments.js";
import User from "../models/users.js";

export const seedAppointments = async () => {
    try {
        // Check if appointments already exist
        const existingAppointments = await appointment.count();
        if (existingAppointments > 0) {
            console.log("Appointments already seeded. Skipping...");
            return;
        }

        // Get users to use their IDs
        const users = await User.findAll();
        if (users.length < 2) {
            console.log("Not enough users for appointments. Skipping...");
            return;
        }

        const doctor = users[0]; // First user as doctor
        const patient = users[1]; // Second user as patient

        const appointments = [
            {
                doctorId: doctor.id,
                patientId: patient.id,
                appointmentDate: "2026-04-15",
                appointmentTime: "10:00 AM",
                status: "scheduled"
            },
            {
                doctorId: doctor.id,
                patientId: patient.id,
                appointmentDate: "2026-04-20",
                appointmentTime: "02:00 PM",
                status: "scheduled"
            },
            {
                doctorId: doctor.id,
                patientId: patient.id,
                appointmentDate: "2026-04-10",
                appointmentTime: "11:30 AM",
                status: "completed"
            }
        ];

        await appointment.bulkCreate(appointments);
        console.log("Appointments seeded successfully");
    } catch (error) {
        console.error("Error seeding appointments:", error.message);
        throw error;
    }
};
