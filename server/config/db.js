const mongoose = require("mongoose");

const connectDB = async () => {
    const primaryUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/spark_skin_clinic";
    const localUri = "mongodb://127.0.0.1:27017/spark_skin_clinic";

    try {
        await mongoose.connect(primaryUri, {
            serverSelectionTimeoutMS: 4000
        });
        console.log("✅ MongoDB connected successfully:", primaryUri.includes("127.0.0.1") ? "Local Database (spark_skin_clinic)" : "MongoDB Atlas");
    } catch (error) {
        console.warn("⚠️ Primary MongoDB connection failed (" + error.message + "). Attempting local fallback...");
        try {
            await mongoose.connect(localUri);
            console.log("✅ MongoDB connected successfully: Local Database (spark_skin_clinic)");
        } catch (localError) {
            console.error("❌ MongoDB connection failed:", localError.message);
        }
    }
};

module.exports = connectDB;