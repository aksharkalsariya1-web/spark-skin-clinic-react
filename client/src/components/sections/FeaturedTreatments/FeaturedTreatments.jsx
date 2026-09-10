import "./FeaturedTreatments.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
    FaUserMd, FaMagic, FaTint, FaSyringe, FaLeaf, FaSpa,
    FaHeart, FaBolt, FaStar, FaShieldAlt
} from "react-icons/fa";
import staticTreatments from "../../../data/treatments";

const ICON_MAP = {
    FaUserMd, FaMagic, FaTint, FaSyringe, FaLeaf, FaSpa,
    FaHeart, FaBolt, FaStar, FaShieldAlt
};

function FeaturedTreatments() {
    const [treatments, setTreatments] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:5000/api/treatments")
            .then((r) => r.json())
            .then((data) => {
                if (data.success && data.treatments.length > 0) {
                    setTreatments(data.treatments.slice(0, 6));
                } else {
                    setTreatments(staticTreatments);
                }
            })
            .catch(() => setTreatments(staticTreatments));
    }, []);

    const getIcon = (t) => {
        if (t.icon) return t.icon;
        return ICON_MAP[t.iconName] || FaSpa;
    };

    return (
        <FadeIn>
            <section id="treatments" className="featured-treatments">
                <h2>Featured Treatments</h2>
                <p className="section-description">
                    We offer advanced skin, hair and laser treatments using modern technology.
                </p>

                <div className="treatments-grid">
                    {treatments.map((treatment) => {
                        const IconComp = getIcon(treatment);
                        return (
                            <div key={treatment._id || treatment.id} className="treatment-card">
                                <div className="treatment-icon">
                                    <IconComp />
                                </div>
                                <h3>{treatment.title}</h3>
                                <p>{treatment.description}</p>
                                {treatment.price && (
                                    <span style={{ color: "#0F4C81", fontWeight: "600", fontSize: "13px" }}>
                                        💰 {treatment.price}
                                    </span>
                                )}
                                <span>⏱ {treatment.duration}</span>
                                <p
                                    className="learn-more"
                                    onClick={() => navigate(`/appointment?treatment=${encodeURIComponent(treatment.title)}`)}
                                    style={{ cursor: "pointer", fontWeight: 600 }}
                                >
                                    Book Now →
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>
        </FadeIn>
    );
}

export default FeaturedTreatments;