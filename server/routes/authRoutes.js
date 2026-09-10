const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin");

// ─── DEMO SUPER-ADMIN (always works as fallback) ─────────────────────────────
const DEMO_EMAIL = process.env.ADMIN_EMAIL || "admin@sparkskinclinic.com";
const DEMO_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

// ─── POST /api/auth/login ─────────────────────────────────────────────────────
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter username/email and password"
            });
        }

        // 1. Check MongoDB registered admins first
        const admin = await Admin.findOne({
            $or: [{ email: username.toLowerCase().trim() }, { username: username.trim() }]
        });

        if (admin) {
            if (admin.password !== password) {
                return res.status(401).json({
                    success: false,
                    message: "Incorrect password. Please try again."
                });
            }

            if (!admin.isApproved) {
                return res.status(403).json({
                    success: false,
                    isPending: true,
                    message: "⚠️ Your admin registration is pending approval by an existing clinic administrator. Please wait for an existing admin to approve your request."
                });
            }

            return res.json({
                success: true,
                message: "Login successful",
                user: {
                    id: admin._id,
                    username: admin.username,
                    email: admin.email,
                    fullName: admin.fullName,
                    isApproved: admin.isApproved
                }
            });
        }

        // 2. Fallback to demo super-admin credentials
        const isDemo =
            (username === "admin" || username.toLowerCase() === DEMO_EMAIL.toLowerCase()) &&
            password === DEMO_PASSWORD;

        if (isDemo) {
            return res.json({
                success: true,
                message: "Login successful",
                user: {
                    username: "admin",
                    email: DEMO_EMAIL,
                    fullName: "Clinic Administrator",
                    isApproved: true
                }
            });
        }

        return res.status(401).json({
            success: false,
            message: "No account found with that email or username."
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ─── POST /api/auth/register ──────────────────────────────────────────────────
router.post("/register", async (req, res) => {
    try {
        const { fullName, email, username, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Full name, email, and password are required."
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Prevent duplicate emails
        const existing = await Admin.findOne({ email: normalizedEmail });
        if (existing) {
            return res.status(409).json({
                success: false,
                message: "An admin account with this email already exists."
            });
        }

        const newAdmin = new Admin({
            fullName: fullName.trim(),
            email: normalizedEmail,
            username: username ? username.trim() : normalizedEmail.split("@")[0],
            password,
            isApproved: false
        });
        await newAdmin.save();

        res.status(201).json({
            success: true,
            isPending: true,
            message: "Admin registration request submitted! Your account is pending approval from an existing clinic administrator.",
            user: {
                id: newAdmin._id,
                email: newAdmin.email,
                fullName: newAdmin.fullName,
                isApproved: false
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ─── POST /api/auth/reset-password ───────────────────────────────────────────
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

        const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "No admin account found with that email address."
            });
        }

        if (!admin.isApproved) {
            return res.status(403).json({
                success: false,
                message: "This admin account is pending approval. Password reset is disabled."
            });
        }

        admin.password = newPassword;
        await admin.save();

        res.json({
            success: true,
            message: "Password updated successfully! You can now log in with your new password."
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ─── GET /api/auth/staff (List all admin accounts) ────────────────────────────
router.get("/staff", async (req, res) => {
    try {
        const staff = await Admin.find({}, "-password").sort({ createdAt: 1 });
        res.json({
            success: true,
            count: staff.length,
            staff
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ─── PUT /api/auth/staff/:id/approve (Approve admin request) ─────────────────
router.put("/staff/:id/approve", async (req, res) => {
    try {
        const admin = await Admin.findById(req.params.id);
        if (!admin) {
            return res.status(404).json({ success: false, message: "Admin not found" });
        }

        admin.isApproved = true;
        await admin.save();

        res.json({
            success: true,
            message: `Admin account for '${admin.fullName}' approved successfully!`,
            admin: {
                id: admin._id,
                fullName: admin.fullName,
                email: admin.email,
                isApproved: admin.isApproved
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ─── PUT /api/auth/staff/:id/revoke (Revoke admin access) ─────────────────────
router.put("/staff/:id/revoke", async (req, res) => {
    try {
        const admin = await Admin.findById(req.params.id);
        if (!admin) {
            return res.status(404).json({ success: false, message: "Admin not found" });
        }

        if (admin.email === DEMO_EMAIL || admin.username === "admin") {
            return res.status(403).json({
                success: false,
                message: "Primary Root Admin account cannot be revoked."
            });
        }

        admin.isApproved = false;
        await admin.save();

        res.json({
            success: true,
            message: `Admin access revoked for '${admin.fullName}'.`,
            admin: {
                id: admin._id,
                fullName: admin.fullName,
                email: admin.email,
                isApproved: admin.isApproved
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ─── DELETE /api/auth/staff/:id (Delete admin request/account) ────────────────
router.delete("/staff/:id", async (req, res) => {
    try {
        const admin = await Admin.findById(req.params.id);
        if (!admin) {
            return res.status(404).json({ success: false, message: "Admin not found" });
        }

        if (admin.email === DEMO_EMAIL || admin.username === "admin") {
            return res.status(403).json({
                success: false,
                message: "Primary Root Admin account cannot be deleted."
            });
        }

        await Admin.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: `Admin account '${admin.fullName}' deleted.`
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
