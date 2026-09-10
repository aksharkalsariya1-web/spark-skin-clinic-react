const express = require("express");
const Treatment = require("../models/Treatment");

const router = express.Router();

// 1. Get all active treatments (public)
router.get("/", async (req, res) => {
    try {
        const treatments = await Treatment.find({ isActive: true }).sort({ createdAt: 1 });
        res.json({ success: true, count: treatments.length, treatments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 2. Get all treatments including inactive (admin)
router.get("/all", async (req, res) => {
    try {
        const treatments = await Treatment.find().sort({ createdAt: 1 });
        res.json({ success: true, count: treatments.length, treatments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 3. Create treatment (admin)
router.post("/", async (req, res) => {
    try {
        const { title, description, duration, iconName, price, category } = req.body;
        if (!title || !description || !duration) {
            return res.status(400).json({
                success: false,
                message: "Title, description, and duration are required"
            });
        }
        const treatment = new Treatment({ title, description, duration, iconName, price, category });
        const saved = await treatment.save();
        res.status(201).json({ success: true, message: "Treatment created", treatment: saved });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 4. Update treatment (admin)
router.put("/:id", async (req, res) => {
    try {
        const updated = await Treatment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updated) return res.status(404).json({ success: false, message: "Treatment not found" });
        res.json({ success: true, message: "Treatment updated", treatment: updated });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 5. Delete treatment (admin)
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Treatment.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: "Treatment not found" });
        res.json({ success: true, message: "Treatment deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
