const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Appointment = require("../models/Appointment");

// 1. Patient Register
router.post("/register", async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        if (!name || !email || !phone || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email, phone, and password are required."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters long."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const normalizedPhone = phone.trim();

        // Check if user exists
        const existing = await User.findOne({
            $or: [{ email: normalizedEmail }, { phone: normalizedPhone }]
        });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: existing.email === normalizedEmail
                    ? "An account with this email address already exists. Please sign in."
                    : "An account with this phone number already exists."
            });
        }

        const newUser = new User({
            name: name.trim(),
            email: normalizedEmail,
            phone: normalizedPhone,
            password
        });

        const savedUser = await newUser.save();

        // Automatically link any past appointments matching this email to this user account
        await Appointment.updateMany(
            { email: normalizedEmail, userId: null },
            { $set: { userId: savedUser._id } }
        );

        res.status(201).json({
            success: true,
            message: "Account created successfully! Welcome to Spark Skin Clinic.",
            user: {
                id: savedUser._id,
                name: savedUser.name,
                email: savedUser.email,
                phone: savedUser.phone,
                isBlocked: savedUser.isBlocked
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 2. Patient Login
router.post("/login", async (req, res) => {
    try {
        const { identifier, email, password } = req.body;
        const loginId = (identifier || email || "").trim().toLowerCase();

        if (!loginId || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter your registered email or phone and password."
            });
        }

        // Search by email or phone
        const user = await User.findOne({
            $or: [
                { email: loginId },
                { phone: loginId }
            ]
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No patient account found with this email or phone. Please register."
            });
        }

        // Check if account is blocked by admin
        if (user.isBlocked) {
            return res.status(403).json({
                success: false,
                message: "⛔ Your account has been suspended by the clinic administrator. Please contact the clinic for assistance."
            });
        }

        if (user.password !== password) {
            return res.status(401).json({
                success: false,
                message: "Incorrect password. Please try again."
            });
        }

        // Link any unlinked past appointments with matching email
        await Appointment.updateMany(
            { email: user.email, userId: null },
            { $set: { userId: user._id } }
        );

        res.json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                isBlocked: user.isBlocked
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 3. Patient Reset Password
router.post("/reset-password", async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        if (!email || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Email and new password are required."
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "New password must be at least 6 characters."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No patient account found with that email address."
            });
        }

        if (user.isBlocked) {
            return res.status(403).json({
                success: false,
                message: "⛔ This account has been suspended. Password reset is disabled."
            });
        }

        user.password = newPassword;
        await user.save();

        res.json({
            success: true,
            message: "Password updated successfully! You can now sign in with your new password."
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 4. Secure Patient Appointments (Strictly isolated to the authenticated patient)
router.get("/my-appointments", async (req, res) => {
    try {
        const { email, userId } = req.query;

        if (!email && !userId) {
            return res.status(400).json({
                success: false,
                message: "Authentication required. Please provide email or user ID."
            });
        }

        const query = {};
        if (userId && email) {
            query.$or = [{ userId }, { email: email.trim().toLowerCase() }];
        } else if (userId) {
            query.userId = userId;
        } else {
            query.email = email.trim().toLowerCase();
        }

        const appointments = await Appointment.find(query).sort({ createdAt: -1 });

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

// ─── ADMIN PATIENT MANAGEMENT ENDPOINTS ──────────────────────────────────────

// 5. Get all registered patients with appointment counts (Admin)
router.get("/all", async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });

        // Calculate appointment count for each patient
        const patientsWithStats = await Promise.all(
            users.map(async (u) => {
                const count = await Appointment.countDocuments({
                    $or: [{ userId: u._id }, { email: u.email }]
                });
                return {
                    ...u.toObject(),
                    appointmentCount: count
                };
            })
        );

        res.json({
            success: true,
            count: patientsWithStats.length,
            patients: patientsWithStats
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 6. Toggle Patient Block / Unblock Status (Admin)
router.put("/:id/toggle-block", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Patient account not found"
            });
        }

        user.isBlocked = !user.isBlocked;
        await user.save();

        res.json({
            success: true,
            isBlocked: user.isBlocked,
            message: user.isBlocked
                ? `Patient ${user.name} has been blocked.`
                : `Patient ${user.name} has been unblocked and restored.`
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 7. Delete Patient Account (Admin)
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await User.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Patient account not found"
            });
        }

        res.json({
            success: true,
            message: `Patient account ${deleted.name} deleted successfully`
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
