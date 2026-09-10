const mongoose = require("mongoose");

const treatmentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        duration: {
            type: String,
            required: true
        },
        iconName: {
            type: String,
            default: "FaSpa"
        },
        price: {
            type: String,
            default: ""
        },
        category: {
            type: String,
            default: "Skin"
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Treatment", treatmentSchema);
