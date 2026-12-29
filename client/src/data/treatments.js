import {
    FaUserMd,
    FaMagic,
    FaTint,
    FaSyringe,
    FaLeaf,
    FaSpa,
    FaShieldAlt,
    FaBolt,
    FaHeart,
    FaStar
} from "react-icons/fa";

export const TREATMENT_CATEGORIES = [
    {
        key: "Dermatology",
        label: "Dermatology",
        intro:
            "Evidence-based clinical dermatology care for chronic and acute skin conditions — accurately diagnosed and treated with personalised medical protocols."
    },
    {
        key: "Cosmetic",
        label: "Cosmetic",
        intro:
            "Advanced aesthetic and US-FDA approved laser procedures designed to brighten skin tone, clear acne scars, and restore youthful radiance safely."
    },
    {
        key: "Hair",
        label: "Hair",
        intro:
            "Targeted trichology solutions including PRP therapy, hair fall control, and permanent laser hair reduction tailored to your hair & scalp profile."
    },
    
];

const treatments = [
    // Dermatology
    {
        id: 1,
        category: "Dermatology",
        title: "Acne & Scar Care",
        description: "Comprehensive medical and procedural care for active acne, cystic breakouts, and post-acne marks.",
        icon: FaUserMd,
        duration: "45 mins",
        price: "₹800 onwards",
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        category: "Dermatology",
        title: "Allergy & Eczema",
        description: "Targeted relief and barrier-repair plans for skin allergies, atopic dermatitis, and chronic eczema.",
        icon: FaShieldAlt,
        duration: "30 mins",
        price: "₹600 onwards",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        category: "Dermatology",
        title: "Psoriasis & Vitiligo",
        description: "Long-term clinical management and phototherapy-guided care for autoimmune skin conditions.",
        icon: FaHeart,
        duration: "40 mins",
        price: "₹700 onwards",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        category: "Dermatology",
        title: "Fungal & Bacterial Care",
        description: "Accurate microscopic diagnosis and complete eradication of stubborn ringworm and skin infections.",
        icon: FaLeaf,
        duration: "25 mins",
        price: "₹500 onwards",
        image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: 5,
        category: "Dermatology",
        title: "Urticaria & Pigmentation",
        description: "Specialized dermatological evaluation for recurring hives, melasma, and uneven skin patches.",
        icon: FaStar,
        duration: "35 mins",
        price: "₹750 onwards",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&auto=format&fit=crop&q=80"
    },

    // Cosmetic
    {
        id: 6,
        category: "Cosmetic",
        title: "Hydra Facial",
        description: "Deep multi-step vortex cleansing, gentle exfoliation, and serum infusion for glowing, hydrated skin.",
        icon: FaTint,
        duration: "50 mins",
        price: "₹2,500 onwards",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: 7,
        category: "Cosmetic",
        title: "Chemical Peel",
        description: "Dermatologist-formulated medical peels to refine skin texture, brighten tone, and fade dark spots.",
        icon: FaLeaf,
        duration: "40 mins",
        price: "₹1,800 onwards",
        image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: 8,
        category: "Cosmetic",
        title: "Skin Rejuvenation",
        description: "Restore collagen, elasticity, and youthful clarity with customized anti-ageing & laser toning.",
        icon: FaSpa,
        duration: "55 mins",
        price: "₹3,000 onwards",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: 9,
        category: "Cosmetic",
        title: "Skin Brightening Laser",
        description: "Q-switched laser toning for stubborn tanning, sun damage, and radiant even-toned skin.",
        icon: FaBolt,
        duration: "45 mins",
        price: "₹3,200 onwards",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&auto=format&fit=crop&q=80"
    },

    // Hair
    {
        id: 10,
        category: "Hair",
        title: "PRP Hair Therapy",
        description: "Natural platelet-rich plasma growth factor therapy to strengthen follicles and stimulate regrowth.",
        icon: FaSyringe,
        duration: "60 mins",
        price: "₹3,500 onwards",
        image: "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: 11,
        category: "Hair",
        title: "Laser Hair Removal",
        description: "Safe, virtually painless diode laser sessions for smooth, permanent hair reduction across body areas.",
        icon: FaMagic,
        duration: "60 mins",
        price: "₹2,000 onwards",
        image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: 12,
        category: "Hair",
        title: "Hair Loss & Scalp Care",
        description: "Clinical trichoscopy diagnosis and tailored medical regimens for hair thinning, dandruff, and alopecia.",
        icon: FaUserMd,
        duration: "40 mins",
        price: "₹900 onwards",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&auto=format&fit=crop&q=80"
    },

    // Nail
    {
        id: 13,
        category: "Nail",
        title: "Nail Care & Fungal Therapy",
        description: "Targeted medical treatment for nail psoriasis, onychomycosis, brittle nails, and ingrown nail care.",
        icon: FaShieldAlt,
        duration: "30 mins",
        price: "₹700 onwards",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&auto=format&fit=crop&q=80"
    }
];

export default treatments;
