import "./FeaturedTreatments.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import { useOutletContext, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaSpa } from "react-icons/fa";
import staticTreatments, { TREATMENT_CATEGORIES } from "../../../data/treatments";

function mapDbCategory(cat = "") {
    const lower = cat.toLowerCase();
    if (lower.includes("hair")) return "Hair";
    if (lower.includes("nail")) return "Nail";
    if (lower.includes("cosmetic") || lower.includes("laser") || lower.includes("aesthetic")) {
        return "Cosmetic";
    }
    return "Dermatology";
}

function FeaturedTreatments() {
    const navigate = useNavigate();
    const outletContext = useOutletContext() || {};
    const { openConsult } = outletContext;

    const [activeCategory, setActiveCategory] = useState("Dermatology");
    const [treatments, setTreatments] = useState(staticTreatments);
    const [statusMessage, setStatusMessage] = useState("");
    const trackRef = useRef(null);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL}/api/treatments`)
            .then((r) => r.json())
            .then((data) => {
                if (data.success && Array.isArray(data.treatments) && data.treatments.length > 0) {
                    const normalized = data.treatments.map((t, idx) => {
                        const fallback = staticTreatments[idx % staticTreatments.length];
                        return {
                            ...fallback,
                            ...t,
                            id: t._id || t.id,
                            category: mapDbCategory(t.category || fallback.category),
                            image: t.image || fallback.image
                        };
                    });
                    setTreatments(normalized);
                }
            })
            .catch(() => {
                setTreatments(staticTreatments);
            });
    }, []);

    const activeTabMeta =
        TREATMENT_CATEGORIES.find((c) => c.key === activeCategory) || TREATMENT_CATEGORIES[0];

    const visibleItems = treatments.filter(
        (item) => (item.category || "Dermatology") === activeCategory
    );

    const itemsToRender = visibleItems.length > 0 ? visibleItems : treatments.slice(0, 5);

    const handleTabChange = (categoryKey) => {
        setActiveCategory(categoryKey);
        if (trackRef.current) {
            trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
        }
        setStatusMessage(`Showing ${categoryKey} treatments`);
    };

    const scrollCarousel = (direction) => {
        const track = trackRef.current;
        if (!track) return;
        const firstSlide = track.querySelector(".concern-slide");
        const step = firstSlide ? firstSlide.offsetWidth + 24 : 260;

        if (direction === "next") {
            const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
            track.scrollBy({
                left: atEnd ? -track.scrollWidth : step,
                behavior: "smooth"
            });
        } else {
            const atStart = track.scrollLeft <= 8;
            track.scrollBy({
                left: atStart ? track.scrollWidth : -step,
                behavior: "smooth"
            });
        }
    };

    const handleTreatmentSelect = (title) => {
        if (openConsult) {
            openConsult(title);
        } else {
            navigate(`/appointment?treatment=${encodeURIComponent(title)}`);
        }
    };

    return (
        <FadeIn>
            <section
                id="treatments"
                className="concerns-carousel-section"
                aria-roledescription="carousel"
                aria-label="Skin, Hair, Cosmetic and Nail Treatments"
            >
                <div className="concerns-container">
                    <h2 className="concerns-heading">What would you like help with?</h2>

                    <div className="concerns-tabs" role="tablist" aria-label="Treatment categories">
                        {TREATMENT_CATEGORIES.map((tab) => {
                            const isActive = tab.key === activeCategory;
                            const count = treatments.filter(
                                (item) => (item.category || "Dermatology") === tab.key
                            ).length;
                            return (
                                <button
                                    key={tab.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    className={`concern-tab-pill ${isActive ? "active" : ""}`}
                                    onClick={() => handleTabChange(tab.key)}
                                >
                                    <span>{tab.label}</span>
                                    <span className="tab-count-badge">{count}</span>
                                </button>
                            );
                        })}
                    </div>

                    <p className="concerns-intro">{activeTabMeta.intro}</p>

                    <div
                        ref={trackRef}
                        className="concerns-track"
                        tabIndex={0}
                        role="group"
                        aria-label={`${activeCategory} treatment options`}
                    >
                        {itemsToRender.map((item, index) => {
                            const IconComp = item.icon || FaSpa;
                            return (
                                <button
                                    key={item.id || item._id || index}
                                    type="button"
                                    role="group"
                                    aria-roledescription="slide"
                                    aria-label={`${index + 1} of ${itemsToRender.length}: ${item.title}`}
                                    className="concern-slide"
                                    onClick={() => handleTreatmentSelect(item.title)}
                                >
                                    <div className="concern-circle-stage">
                                        <div className="concern-circle-bg">
                                            {item.image ? (
                                                <img
                                                    src={item.image}
                                                    alt={item.title}
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        e.target.style.display = "none";
                                                    }}
                                                />
                                            ) : (
                                                <IconComp className="concern-fallback-icon" />
                                            )}
                                        </div>
                                        <span className="concern-arrow-badge" aria-hidden="true">
                                            <FaArrowRight size={13} />
                                        </span>
                                    </div>

                                    <h3 className="concern-slide-title">{item.title}</h3>
                                    
                                    <span className="concern-book-cue">Book Consultation &rarr;</span>
                                </button>
                            );
                        })}
                    </div>

                    <p className="visually-hidden" role="status" aria-live="polite">
                        {statusMessage}
                    </p>

                    <div className="concerns-nav-controls">
                        <button
                            type="button"
                            className="concern-nav-btn"
                            aria-label="Previous treatments"
                            onClick={() => scrollCarousel("prev")}
                        >
                            <FaChevronLeft size={14} />
                        </button>
                        <button
                            type="button"
                            className="concern-nav-btn"
                            aria-label="Next treatments"
                            onClick={() => scrollCarousel("next")}
                        >
                            <FaChevronRight size={14} />
                        </button>
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default FeaturedTreatments;
