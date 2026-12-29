const express = require("express");
const Review = require("../models/Review");

const router = express.Router();

// Get all patient reviews (Public — shown on home page)
router.get("/", async (req, res) => {
    try {
        const reviews = await Review.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            count: reviews.length,
            reviews
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Add a patient review (Admin Panel only)
router.post("/", async (req, res) => {
    try {
        const { name, treatment, review, rating } = req.body;
        if (!name || !treatment || !review) {
            return res.status(400).json({
                success: false,
                message: "Patient name, treatment, and review text are required."
            });
        }

        const newReview = new Review({
            name: name.trim(),
            treatment: treatment.trim(),
            review: review.trim(),
            rating: Math.min(5, Math.max(1, Number(rating) || 5))
        });

        const saved = await newReview.save();
        res.status(201).json({
            success: true,
            message: "Review added successfully",
            review: saved
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Delete a patient review (Admin Panel only)
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Review.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Review not found"
            });
        }

        res.json({
            success: true,
            message: "Review deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
