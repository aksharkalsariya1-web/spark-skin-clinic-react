/**
 * Seed Script: Populate MongoDB with initial treatments and gallery items.
 * Run: node seed.js
 */

require("dotenv").config();
const mongoose = require("mongoose");

const Treatment = require("./models/Treatment");
const GalleryItem = require("./models/GalleryItem");
const Admin = require("./models/Admin");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/spark_skin_clinic";

const treatments = [
    {
        title: "Acne Treatment",
        description: "Advanced treatment for acne and acne scars using medical-grade products and procedures.",
        duration: "45 mins",
        iconName: "FaUserMd",
        price: "₹1,500",
        category: "Skin"
    },
    {
        title: "Laser Hair Removal",
        description: "Safe and effective permanent hair reduction using latest laser technology.",
        duration: "60 mins",
        iconName: "FaMagic",
        price: "₹3,000",
        category: "Laser"
    },
    {
        title: "Hydra Facial",
        description: "Deep cleansing, exfoliation and hydration for glowing and healthy skin.",
        duration: "50 mins",
        iconName: "FaTint",
        price: "₹2,500",
        category: "Facial"
    },
    {
        title: "PRP Therapy",
        description: "Platelet-rich plasma natural hair restoration and skin rejuvenation treatment.",
        duration: "60 mins",
        iconName: "FaSyringe",
        price: "₹5,000",
        category: "Hair"
    },
    {
        title: "Chemical Peel",
        description: "Exfoliating treatment that improves skin tone, texture and reduces dark spots.",
        duration: "40 mins",
        iconName: "FaLeaf",
        price: "₹2,000",
        category: "Skin"
    },
    {
        title: "Skin Rejuvenation",
        description: "Restore youthful, healthy skin using advanced anti-aging technologies.",
        duration: "55 mins",
        iconName: "FaSpa",
        price: "₹3,500",
        category: "Skin"
    }
];

const gallery = [
    {
        src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&auto=format&fit=crop&q=80",
        alt: "Waiting Room",
        location: "Waiting Room",
        description: "A cozy, welcoming waiting area for our patients.",
        category: "Clinic"
    },
    {
        src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=80",
        alt: "Treatment Room",
        location: "Treatment Room",
        description: "State-of-the-art sterile dermatology treatment room.",
        category: "Treatments"
    },
    {
        src: "https://images.unsplash.com/photo-1583912267670-6575ad472688?w=600&auto=format&fit=crop&q=80",
        alt: "Laser Room",
        location: "Laser Room",
        description: "Advanced clinical laser equipment for skin and hair procedures.",
        category: "Equipment"
    },
    {
        src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&auto=format&fit=crop&q=80",
        alt: "Consultation Room",
        location: "Consultation Room",
        description: "Private consultation room for confidential skin assessments.",
        category: "Clinic"
    },
    {
        src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&auto=format&fit=crop&q=80",
        alt: "Reception Area",
        location: "Reception Area",
        description: "Friendly reception desk and patient support area.",
        category: "Clinic"
    },
    {
        src: "https://images.unsplash.com/photo-1581093458791-9d1547844bb5?w=600&auto=format&fit=crop&q=80",
        alt: "Dermatology Lab",
        location: "Dermatology Lab",
        description: "Modern skin analysis lab and diagnostic facility.",
        category: "Equipment"
    }
];

async function seed() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("✅ Connected to MongoDB");

        // Only insert if collections are empty (idempotent)
        const treatmentCount = await Treatment.countDocuments();
        if (treatmentCount === 0) {
            await Treatment.insertMany(treatments);
            console.log(`✅ Seeded ${treatments.length} treatments`);
        } else {
            console.log(`ℹ️  Treatments already seeded (${treatmentCount} records found)`);
        }

        const galleryCount = await GalleryItem.countDocuments();
        if (galleryCount === 0) {
            await GalleryItem.insertMany(gallery);
            console.log(`✅ Seeded ${gallery.length} gallery items`);
        } else {
            console.log(`ℹ️  Gallery already seeded (${galleryCount} records found)`);
        }

        // Admin User Seeding (Approved by default)
        const adminEmail = process.env.ADMIN_EMAIL || "admin@sparkskinclinic.com";
        const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
        let defaultAdmin = await Admin.findOne({ email: adminEmail });
        if (!defaultAdmin) {
            defaultAdmin = new Admin({
                username: "admin",
                email: adminEmail,
                password: adminPassword,
                fullName: "Clinic Administrator",
                isApproved: true
            });
            await defaultAdmin.save();
            console.log("✅ Seeded default admin account (Approved)");
        } else {
            defaultAdmin.isApproved = true;
            await defaultAdmin.save();
            console.log("ℹ️  Default admin verified as approved");
        }

        console.log("✅ Seed complete!");
        process.exit(0);
    } catch (err) {
        console.error("❌ Seed failed:", err.message);
        process.exit(1);
    }
}

seed();
