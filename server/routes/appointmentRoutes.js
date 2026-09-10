const express = require("express");
const Appointment = require("../models/Appointment");
const User = require("../models/User");

const router = express.Router();

// 1. Create appointment (Authenticated Patients Only)
router.post("/", async (req, res) => {
    try {
        const { name, email, phone, treatment, date, message, userId } = req.body;

        if (!name || !email || !phone || !treatment || !date) {
            return res.status(400).json({
                success: false,
                message: "Name, email, phone, treatment, and date are required."
            });
        }

        // Require registered/logged-in patient account
        let user = null;
        if (userId) {
            user = await User.findById(userId);
        }
        if (!user && email) {
            user = await User.findOne({ email: email.trim().toLowerCase() });
        }

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required: Please sign in or create a patient account before booking an appointment."
            });
        }

        if (user.isBlocked) {
            return res.status(403).json({
                success: false,
                message: "⛔ Your account has been suspended by the clinic administrator. You cannot book appointments."
            });
        }

        const appointment = new Appointment({
            userId: user._id,
            name: name.trim(),
            email: user.email,
            phone: phone.trim() || user.phone,
            treatment,
            date,
            message: message || ""
        });

        const savedAppointment = await appointment.save();

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            appointment: savedAppointment
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// 2. Get all appointments (Admin Only)
router.get("/", async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({
            createdAt: -1
        });

        res.json({
            success: true,
            count: appointments.length,
            appointments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 3. Update appointment status (Admin Only)
router.put("/:id/status", async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ["Pending", "Confirmed", "Completed", "Cancelled"];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status value"
            });
        }

        const updated = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        res.json({
            success: true,
            message: `Appointment status updated to ${status}`,
            appointment: updated
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 4. Delete appointment (Admin Only)
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Appointment.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        res.json({
            success: true,
            message: "Appointment deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;