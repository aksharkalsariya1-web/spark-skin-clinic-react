import {
    FaUserMd,
    FaMagic,
    FaTint,
    FaSyringe,
    FaLeaf,
    FaSpa
} from "react-icons/fa";

const treatments = [
    {
        id: 1,
        title: "Acne Treatment",
        description: "Advanced treatment for acne and acne scars.",
        icon: FaUserMd,
        duration: "45 mins"
    },
    {
        id: 2,
        title: "Laser Hair Removal",
        description: "Safe and effective permanent hair reduction.",
        icon: FaMagic,
        duration: "60 mins"
    },
    {
        id: 3,
        title: "Hydra Facial",
        description: "Deep cleansing for glowing and healthy skin.",
        icon: FaTint,
        duration: "50 mins"
    },
    {
        id: 4,
        title: "PRP Therapy",
        description: "Natural hair restoration treatment.",
        icon: FaSyringe,
        duration: "60 mins"
    },
    {
        id: 5,
        title: "Chemical Peel",
        description: "Improves skin tone and texture.",
        icon: FaLeaf,
        duration: "40 mins"
    },
    {
        id: 6,
        title: "Skin Rejuvenation",
        description: "Restore youthful and healthy skin.",
        icon: FaSpa,
        duration: "55 mins"
    }
];

export default treatments;