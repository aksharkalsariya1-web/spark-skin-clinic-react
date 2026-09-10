import "./TreatmentGrid.css";
import Button from "../../ui/Button/Button";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaUserMd, FaMagic, FaTint, FaSyringe, FaLeaf, FaSpa,
    FaHeart, FaBolt, FaStar, FaShieldAlt
} from "react-icons/fa";
import staticTreatments from "../../../data/treatments";

// Icon lookup map: iconName string → React Icon component
const ICON_MAP = {
    FaUserMd, FaMagic, FaTint, FaSyringe, FaLeaf, FaSpa,
    FaHeart, FaBolt, FaStar, FaShieldAlt
};

function TreatmentGrid() {
    const [treatments, setTreatments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:5000/api/treatments")
            .then((r) => r.json())
            .then((data) => {
                if (data.success && data.treatments.length > 0) {
                    setTreatments(data.treatments);
                } else {
                    setTreatments(staticTreatments.map((t) => ({ ...t, _id: t.id })));
                }
            })
            .catch(() => {
                setTreatments(staticTreatments.map((t) => ({ ...t, _id: t.id })));
            })
            .finally(() => setLoading(false));
    }, []);

    const filteredTreatments = treatments.filter((t) =>
        t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getIcon = (t) => {
        if (t.icon) return t.icon; // static data
        const IconComponent = ICON_MAP[t.iconName] || FaSpa;
        return IconComponent;
    };

    return (
        <section className="treatments-page">
            <div className="treatments-header">
                <span className="section-tag">OUR TREATMENTS</span>
                <h1>Advanced Skin & Hair Treatments</h1>
                <p>
                    We provide modern dermatology and aesthetic treatments
                    designed to improve your skin, hair, and confidence.
                </p>
            </div>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search treatments (e.g. Acne, Laser, Facial)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {loading ? (
                <div style={{ textAlign: "center", padding: "60px", color: "#64748B" }}>
                    Loading treatments...
                </div>
            ) : (
                <div className="treatments-grid">
                    {filteredTreatments.length > 0 ? (
                        filteredTreatments.map((treatment) => {
                            const IconComp = getIcon(treatment);
                            return (
                                <div key={treatment._id || treatment.id} className="treatment-card">
                                    <div className="treatment-icon">
                                        <IconComp />
                                    </div>
                                    <h3>{treatment.title}</h3>
                                    <p>{treatment.description}</p>
                                    {treatment.price && (
                                        <span style={{ color: "#0F4C81", fontWeight: "600", fontSize: "14px" }}>
                                            💰 {treatment.price}
                                        </span>
                                    )}
                                    <span>⏱ {treatment.duration}</span>
                                    <Button
                                        text="Book Treatment"
                                        variant="primary"
                                        onClick={() => navigate(`/appointment?treatment=${encodeURIComponent(treatment.title)}`)}
                                    />
                                </div>
                            );
                        })
                    ) : (
                        <p style={{ gridColumn: "1 / -1", color: "#666", padding: "40px 0" }}>
                            No treatments found matching "{searchTerm}".
                        </p>
                    )}
                </div>
            )}
        </section>
    );
}

export default TreatmentGrid;