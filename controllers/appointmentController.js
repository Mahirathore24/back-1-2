const Appointment = require("../models/Appointment");


// CREATE APPOINTMENT
const createAppointment = async (req, res) => {

    try {

        const { title, date, time, description } = req.body;

        const appointment = await Appointment.create({
            title,
            date,
            time,
            description,
            user: req.user
        });

        res.status(201).json({
            success: true,
            message: "Appointment created",
            appointment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// GET ALL APPOINTMENTS
const getAppointments = async (req, res) => {

    try {

        const appointments = await Appointment.find({
            user: req.user
        });

        res.status(200).json({
            success: true,
            appointments
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// UPDATE APPOINTMENT
const updateAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        // Check ownership
        if (appointment.user.toString() !== req.user) {

            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });

        }

        const updatedAppointment =
            await Appointment.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.status(200).json({
            success: true,
            message: "Appointment updated",
            updatedAppointment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// DELETE APPOINTMENT
const deleteAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {

            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });

        }

        // Check ownership
        if (appointment.user.toString() !== req.user) {

            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });

        }

        await appointment.deleteOne();

        res.status(200).json({
            success: true,
            message: "Appointment deleted"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


module.exports = {
    createAppointment,
    getAppointments,
    updateAppointment,
    deleteAppointment
};