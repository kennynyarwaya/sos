import User from "./models/users.js";
import Appointment from "./models/appointments.js";
import DoctorAvailability from "./models/doctorAvailability.js";
import Notification from "./models/notifications.js";

// Define associations
User.hasMany(Appointment, { foreignKey: 'patientId', as: 'patientAppointments' });
User.hasMany(Appointment, { foreignKey: 'doctorId', as: 'doctorAppointments' });
User.hasMany(DoctorAvailability, { foreignKey: 'doctorId', as: 'availability' });
User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' });

Appointment.belongsTo(User, { foreignKey: 'patientId', as: 'patient' });
Appointment.belongsTo(User, { foreignKey: 'doctorId', as: 'doctor' });

DoctorAvailability.belongsTo(User, { foreignKey: 'doctorId', as: 'doctor' });

Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });
