# back-1-2

A Node.js + Express API for user auth and appointment management.

## Features
- User registration and login
- JWT-protected routes
- Appointment CRUD operations
- Centralized error handling and request logging

## Tech Stack
- Node.js
- Express
- MongoDB (via Mongoose)

## Getting Started

### Prerequisites
- Node.js (LTS recommended)
- MongoDB instance (local or hosted)

### Install
1) Install dependencies:

```bash
npm install
```

2) Create a `.env` file in the project root:

```bash
PORT=3000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_jwt_secret
```

3) Start the server:

```bash
npm start
```

## Scripts
- `npm start` - Start the server
- `npm run dev` - Start with nodemon (if configured)

## API Overview

### Auth
- `POST /api/auth/register` - Register a user
- `POST /api/auth/login` - Login and receive a token

### Appointments
- `GET /api/appointments` - List appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment

## Notes
- Protected routes require `Authorization: Bearer <token>`

## Project Structure
```
config/
	db.js
controllers/
	appointmentController.js
	authController.js
middleware/
	authMiddleware.js
	errorMiddleware.js
	loggerMiddleware.js
models/
	Appointment.js
	User.js
routes/
	appointmentRoutes.js
	authRoutes.js
server.js
```
