import "./Hero.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import { useOutletContext, useNavigate } from "react-router-dom";
import {
    FaClock,
    FaUserMd,
    FaAward,
    FaUsers,
    FaLaptopMedical,
    FaArrowRight
} from "react-icons/fa";
import doctor from "../../../data/doctor";

function Hero() {
    const navigate = useNavigate();
    const outletContext = useOutletContext() || {};
    const { openConsult } = outletContext;

    const handleBookClick = () => {
        if (openConsult) {
            openConsult("");
        } else {
            navigate("/appointment");
        }
    };

    const handleDoctorProfileClick = () => {
        const el = document.getElementById("doctor");
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        } else {
            navigate("/about");
        }
    };

    return (
        <FadeIn>
            <section id="home" className="hero-section-desktop">
                <div className="hero-bg-overlay" aria-hidden="true" />

                <div className="hero-inner">
                    <div className="hero-content">
                        <div className="hero-status-pill">
                            <span className="hero-live-dot" aria-hidden="true" />
                            CERTIFIED DERMATOLOGIST &middot; KAMREJ, SURAT &amp; ONLINE
                        </div>

                        <h1 className="hero-headline">
                            Reveal Your Best Skin With{" "}
                            <span className="hero-headline-accent">{doctor.name}</span>
                        </h1>

                        <p className="hero-subheadline">
                            Consult {doctor.name} ({doctor.qualification}) for acne, pigmentation,
                            hair loss, laser hair removal, and clinical skin, &amp; hair care
                            with personalised treatments .
                        </p>

                        <div className="hero-cta-row">
                            <button
                                type="button"
                                className="btn-plum-pill hero-btn-primary"
                                onClick={handleBookClick}
                            >
                                Book Consultation <FaArrowRight size={13} />
                            </button>

                            <button
                                type="button"
                                className="btn-outline-pill hero-btn-secondary"
                                onClick={handleDoctorProfileClick}
                            >
                                <span className="hero-doc-mini-icon" aria-hidden="true">
                                    <FaUserMd size={14} />
                                </span>
                                <span className="hero-doc-btn-text">
                                    <small>Meet {doctor.name.split(" ").slice(0, 2).join(" ")}</small>
                                    <strong>View Doctor Profile</strong>
                                </span>
                            </button>
                        </div>

                        <div className="hero-trust-strip">
                            <div className="trust-strip-item">
                                <FaAward className="trust-strip-icon" />
                                <span>{doctor.experience} Experience</span>
                            </div>
                            <span className="trust-strip-divider" aria-hidden="true" />
                            <div className="trust-strip-item">
                                <FaUsers className="trust-strip-icon" />
                                <span>{doctor.patientsCount} Happy Patients</span>
                            </div>
                            <span className="trust-strip-divider" aria-hidden="true" />
                            <div className="trust-strip-item">
                                <FaLaptopMedical className="trust-strip-icon" />
                                <span>Online &amp; In-Clinic</span>
                            </div>
                        </div>

                        <div className="hero-hours-card">
                            <div className="hours-card-title">
                                <FaClock /> OPENING HOURS
                            </div>
                            <div className="hours-card-row">
                                <span>Open Days</span>
                                <strong>{doctor.hoursWeekdays}</strong>
                            </div>
                            <div className="hours-card-row">
                                <span>Wed &amp; Sunday</span>
                                <strong>{doctor.hoursSunday}</strong>
                            </div>
                        </div>
                    </div>

                    <div className="hero-doctor-stage">
                        <div className="hero-doctor-frame">
                            <img
                                src={doctor.image}
                                alt={`${doctor.name} — ${doctor.qualification}`}
                                fetchPriority="high"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src =
                                        "https://placehold.co/500x600/EAF6FF/0F4C81?text=Dr.+Jitesh+Kaklotar";
                                }}
                            />
                        </div>

                        <div className="hero-doctor-glass-badge">
                            <strong>{doctor.name}</strong>
                            <span>{doctor.qualification} &middot; DERMATOLOGIST</span>
                        </div>
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default Hero;
