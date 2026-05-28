const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
    {

        title: {
            type: String,
            required: true,
            minlength: 3
        },

        date: {
            type: String,
            required: true
        },

        time: {
            type: String,
            required: true
        },

        description: {
            type: String
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }

    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Appointment",
    appointmentSchema
);