import express from "express";
import cors from "cors";
import "dotenv/config";
import "./src/database/index.js"; // Import models to register them with Sequelize
import sequelize from "./src/config/db.js";
import { seedUsers } from "./src/database/seeds/users.js";
import { seedAppointments } from "./src/database/seeds/appointments.js";
import { seedDoctorAvailability } from "./src/database/seeds/doctorAvailability.js";
import { seedNotifications } from "./src/database/seeds/notifications.js";

// Import routes
import userRoutes from "./src/routes/userRoutes.js";
import appointmentRoutes from "./src/routes/appointmentRoutes.js";
import doctorRoutes from "./src/routes/doctorRoutes.js";
import notificationRoutes from "./src/routes/notificationRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/notifications', notificationRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

const runSeeds = async () => {
    try {
        await seedUsers();
        await seedAppointments();
        await seedDoctorAvailability();
        await seedNotifications();
        console.log("All seeds completed successfully");
    } catch (error) {
        console.error("Error running seeds:", error);
    }
};

sequelize.authenticate()
.then(() => sequelize.sync({ alter: false })) // Set to true to alter existing tables
.then(() => runSeeds())
.then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
        console.log(`Your database is running🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥`);
    });
})
.catch((err) => {
    console.error("Unable to connect to the database:", err);
    process.exit(1);
});
