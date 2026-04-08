import Notification from "../models/notifications.js";
import User from "../models/users.js";

export const seedNotifications = async () => {
    try {
        // Check if notifications already exist
        const existingNotifications = await Notification.count();
        if (existingNotifications > 0) {
            console.log("Notifications already seeded. Skipping...");
            return;
        }

        // Get users
        const users = await User.findAll();
        if (users.length === 0) {
            console.log("No users found. Skipping...");
            return;
        }

        const notifications = [
            {
                userId: users[0].id,
                message: "Your appointment is scheduled for tomorrow at 10:00 AM",
                isRead: false
            },
            {
                userId: users[0].id,
                message: "Doctor has confirmed your appointment",
                isRead: true
            },
            {
                userId: users[1].id,
                message: "New appointment request from patient",
                isRead: false
            },
            {
                userId: users[1].id,
                message: "Your prescription is ready for pickup",
                isRead: false
            },
            {
                userId: users[0].id,
                message: "Reminder: Follow-up appointment in 2 days",
                isRead: true
            },
            {
                userId: users[1].id,
                message: "Payment received successfully",
                isRead: true
            }
        ];

        await Notification.bulkCreate(notifications);
        console.log("Notifications seeded successfully");
    } catch (error) {
        console.error("Error seeding notifications:", error.message);
        throw error;
    }
};
