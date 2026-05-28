const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createAppointment,
    getAppointments,
    updateAppointment,
    deleteAppointment
} = require("../controllers/appointmentController");


// Create Appointment
router.post("/", protect, createAppointment);


// Get All Appointments
router.get("/", protect, getAppointments);


// Update Appointment
router.put("/:id", protect, updateAppointment);


// Delete Appointment
router.delete("/:id", protect, deleteAppointment);


module.exports = router;