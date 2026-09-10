const express = require("express");
const GalleryItem = require("../models/GalleryItem");

const router = express.Router();

// 1. Get all gallery items (public)
router.get("/", async (req, res) => {
    try {
        const items = await GalleryItem.find().sort({ createdAt: -1 });
        res.json({ success: true, count: items.length, gallery: items });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 2. Add gallery photo (admin)
router.post("/", async (req, res) => {
    try {
        const { src, alt, location, description, category } = req.body;
        if (!src || !alt || !location) {
            return res.status(400).json({
                success: false,
                message: "Image URL, alt text, and location/caption are required"
            });
        }
        const item = new GalleryItem({ src, alt, location, description, category });
        const saved = await item.save();
        res.status(201).json({ success: true, message: "Photo added to gallery", item: saved });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 3. Delete gallery photo (admin)
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await GalleryItem.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: "Gallery item not found" });
        res.json({ success: true, message: "Photo removed from gallery" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
