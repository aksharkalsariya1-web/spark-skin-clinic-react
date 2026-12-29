const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const appointmentRoutes = require("./routes/appointmentRoutes");
const messageRoutes = require("./routes/messageRoutes");
const authRoutes = require("./routes/authRoutes");
const treatmentRoutes = require("./routes/treatmentRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const patientAuthRoutes = require("./routes/patientAuthRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Root API Health Test
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Spark Skin Clinic MERN API is running",
        routes: [
            "/api/appointments",
            "/api/messages",
            "/api/auth",
            "/api/patient",
            "/api/treatments",
            "/api/gallery",
            "/api/reviews"
        ]
    });
});

// API Routes
app.use("/api/appointments", appointmentRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/patient", patientAuthRoutes);
app.use("/api/treatments", treatmentRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/reviews", reviewRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});