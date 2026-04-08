# SOS Healthcare Management System

A Node.js/Express API for managing healthcare appointments, doctors, and patients.

## Features

- User authentication (patients, doctors, admins)
- Appointment booking and management
- Doctor availability management
- Notification system
- MySQL database with Sequelize ORM

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up your environment variables in `.env`:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=internship
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

3. Run database migrations and seeds:
```bash
npm run db
```

4. Start the development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user

### Users (Protected)
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Appointments (Protected)
- `POST /api/appointments` - Create appointment
- `GET /api/appointments` - Get user's appointments
- `PUT /api/appointments/:id` - Update appointment status
- `DELETE /api/appointments/:id/cancel` - Cancel appointment

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:doctorId/availability` - Get doctor availability
- `POST /api/doctors/availability` - Set doctor availability (doctors only)
- `PUT /api/doctors/availability/:id` - Update availability (doctors only)
- `DELETE /api/doctors/availability/:id` - Delete availability (doctors only)

### Notifications (Protected)
- `GET /api/notifications` - Get user notifications
- `GET /api/notifications/unread-count` - Get unread count
- `PUT /api/notifications/:id/read` - Mark notification as read
- `PUT /api/notifications/mark-all-read` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

### Health Check
- `GET /api/health` - Server health check

## Authentication

Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## User Roles

- **patient**: Can book appointments and view their own data
- **doctor**: Can manage availability and view their appointments
- **admin**: Can view all data (full access)

## Sample API Usage

### Register a patient:
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "phoneNumber": "1234567890",
    "password": "password123",
    "role": "patient",
    "date_of_birth": "1990-01-01",
    "gender": "male"
  }'
```

### Login:
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Book an appointment (use token from login):
```bash
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "doctorId": "doctor-uuid",
    "appointmentDate": "2024-01-15",
    "appointmentTime": "10:00"
  }'
```