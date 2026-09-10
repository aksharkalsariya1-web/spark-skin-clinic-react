const mongoose = require("mongoose");

const galleryItemSchema = new mongoose.Schema(
    {
        src: {
            type: String,
            required: true
        },
        alt: {
            type: String,
            required: true,
            trim: true
        },
        location: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            default: ""
        },
        category: {
            type: String,
            enum: ["Clinic", "Treatments", "Equipment"],
            default: "Clinic"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("GalleryItem", galleryItemSchema);
