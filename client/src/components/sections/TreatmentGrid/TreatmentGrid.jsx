import "./TreatmentGrid.css";
import Button from "../../ui/Button/Button";
import { useState, useEffect } from "react";
import { useNavigate, useLocation, useOutletContext } from "react-router-dom";
import {
    FaUserMd,
    FaMagic,
    FaTint,
    FaSyringe,
    FaLeaf,
    FaSpa,
    FaHeart,
    FaBolt,
    FaStar,
    FaShieldAlt,
    FaSearch
} from "react-icons/fa";
import staticTreatments, { TREATMENT_CATEGORIES } from "../../../data/treatments";

const ICON_MAP = {
    FaUserMd,
    FaMagic,
    FaTint,
    FaSyringe,
    FaLeaf,
    FaSpa,
    FaHeart,
    FaBolt,
    FaStar,
    FaShieldAlt
};

function mapCategory(cat = "") {
    const lower = cat.toLowerCase();
    if (lower.includes("hair")) return "Hair";
    if (lower.includes("nail")) return "Nail";
    if (lower.includes("cosmetic") || lower.includes("laser") || lower.includes("aesthetic")) {
        return "Cosmetic";
    }
    return "Dermatology";
}

function TreatmentGrid() {
    const [treatments, setTreatments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const navigate = useNavigate();
    const location = useLocation();
    const outletContext = useOutletContext() || {};
    const { openConsult } = outletContext;

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const catParam = params.get("category");
        if (catParam) {
            setSelectedCategory(catParam);
        } else {
            setSelectedCategory("All");
        }
    }, [location.search]);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL}/api/treatments`)
            .then((r) => r.json())
            .then((data) => {
                if (data.success && data.treatments.length > 0) {
                    setTreatments(
                        data.treatments.map((t, i) => {
                            const fallback = staticTreatments[i % staticTreatments.length];
                            return {
                                ...fallback,
                                ...t,
                                category: mapCategory(t.category || fallback.category)
                            };
                        })
                    );
                } else {
                    setTreatments(staticTreatments.map((t) => ({ ...t, _id: t.id })));
                }
            })
            .catch(() => {
                setTreatments(staticTreatments.map((t) => ({ ...t, _id: t.id })));
            })
            .finally(() => setLoading(false));
    }, []);

    const filteredTreatments = treatments.filter((t) => {
        const matchesCat =
            selectedCategory === "All" ||
            (t.category || "Dermatology").toLowerCase() === selectedCategory.toLowerCase();
        const matchesSearch =
            t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            t.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCat && matchesSearch;
    });

    const getIcon = (t) => {
        if (t.icon) return t.icon;
        return ICON_MAP[t.iconName] || FaSpa;
    };

    return (
        <section className="treatments-page">
            <div className="treatments-header">
                <span className="eyebrow-pill">OUR TREATMENTS</span>
                <h1>
                    Advanced Skin, Hair &amp; <span className="serif-accent">Laser Care</span>
                </h1>
                <p>
                    Explore dermatologist-led clinical and aesthetic treatments designed for safe,
                    visible, long-lasting results.
                </p>
            </div>

            <div className="treatments-controls">
                <div className="treatments-cat-tabs">
                    <button
                        type="button"
                        className={`treatment-cat-pill ${selectedCategory === "All" ? "active" : ""}`}
                        onClick={() => setSelectedCategory("All")}
                    >
                        All Treatments
                    </button>
                    {TREATMENT_CATEGORIES.map((cat) => (
                        <button
                            key={cat.key}
                            type="button"
                            className={`treatment-cat-pill ${
                                selectedCategory === cat.key ? "active" : ""
                            }`}
                            onClick={() => setSelectedCategory(cat.key)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="search-box">
                    <FaSearch className="search-box-icon" />
                    <input
                        type="text"
                        placeholder="Search treatments (e.g. Acne, Laser, Facial, PRP)..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {loading ? (
                <div className="treatments-loading">Loading treatments...</div>
            ) : (
                <div className="treatments-grid">
                    {filteredTreatments.length > 0 ? (
                        filteredTreatments.map((treatment) => {
                            const IconComp = getIcon(treatment);
                            return (
                                <article
                                    key={treatment._id || treatment.id}
                                    className="treatment-card"
                                >
                                    <div className="treatment-card-top">
                                        <div className="treatment-icon-circle">
                                            <IconComp />
                                        </div>
                                        <span className="treatment-cat-badge">
                                            {treatment.category || "Dermatology"}
                                        </span>
                                    </div>

                                    <h3>{treatment.title}</h3>
                                    <p>{treatment.description}</p>

                                    <div className="treatment-meta-row">
                                      
                                    </div>

                                    <Button
                                        text="Book Treatment"
                                        variant="primary"
                                        onClick={() =>
                                            openConsult
                                                ? openConsult(treatment.title)
                                                : navigate(
                                                      `/appointment?treatment=${encodeURIComponent(
                                                          treatment.title
                                                      )}`
                                                  )
                                        }
                                    />
                                </article>
                            );
                        })
                    ) : (
                        <p className="treatments-empty">
                            No treatments found matching "{searchTerm}".
                        </p>
                    )}
                </div>
            )}
        </section>
    );
}

export default TreatmentGrid;
