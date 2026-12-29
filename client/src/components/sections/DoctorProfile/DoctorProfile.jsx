import "./DoctorProfile.css";
import doctor from "../../../data/doctor";
import FadeIn from "../../ui/FadeIn/FadeIn";
import { useNavigate, useOutletContext } from "react-router-dom";
import { FaCheckCircle, FaCertificate, FaChevronRight } from "react-icons/fa";

function DoctorProfile() {
    const navigate = useNavigate();
    const outletContext = useOutletContext() || {};
    const { openConsult } = outletContext;

    return (
        <FadeIn>
            <section id="doctor" className="doctor-spotlight-section">
                <div className="doctor-spotlight-glow" aria-hidden="true" />

                <div className="doctor-spotlight-inner">
                    {/* Left Portrait Frame */}
                    <div className="doctor-frame-col">
                        <div className="doctor-img-frame">
                            <img
                                src={doctor.image}
                                alt={`${doctor.name} — ${doctor.qualification}`}
                                loading="lazy"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src =
                                        "https://placehold.co/500x600/EAF6FF/0F4C81?text=Dr.+Jitesh+Kaklotar";
                                }}
                            />

                            <div className="doctor-frame-glass-card">
                                <div className="doctor-badge-row">
                                    <FaCertificate className="doctor-badge-icon" />
                                    <span>Certified Dermatologist</span>
                                </div>
                                <div className="doctor-trust-line">
                                    <strong>{doctor.experience}</strong>
                                    <span>YEARS OF CLINICAL TRUST</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Bio & Stats */}
                    <div className="doctor-bio-col">
                        <span className="eyebrow-pill">LEAD CONSULTANT &amp; FOUNDER</span>

                        <h2 className="doctor-name-heading">{doctor.name}</h2>
                        <p className="doctor-qual-line">
                            {doctor.qualification} &middot; {doctor.speciality}
                        </p>

                        <p className="doctor-bio-copy">{doctor.bio}</p>
                        <p className="doctor-bio-copy">{doctor.bioSecondary}</p>

                        <div className="doctor-stats-strip">
                            <div className="doctor-stat-item">
                                <strong>{doctor.experience}</strong>
                                <span>Clinical Exp.</span>
                            </div>
                            <div className="doctor-stat-item">
                                <strong>{doctor.patientsCount}</strong>
                                <span>Happy Patients</span>
                            </div>
                            <div className="doctor-stat-item">
                                <strong>{doctor.techCount}</strong>
                                <span>Approved Laser Tech</span>
                            </div>
                        </div>

                        <ul className="doctor-highlights-list">
                            <li>
                                <FaCheckCircle className="highlight-check-icon" />
                                <span>
                                    <strong>US-FDA Approved Tech:</strong> Exclusively certified, safe
                                    laser and dermatological devices.
                                </span>
                            </li>
                            <li>
                                <FaCheckCircle className="highlight-check-icon" />
                                <span>
                                    <strong>Patient-First Ethos:</strong> Full procedural transparency,
                                    comfort, and dedicated post-treatment follow-ups.
                                </span>
                            </li>
                        </ul>

                        <div className="doctor-cta-row">
                            <button
                                type="button"
                                className="btn-plum-pill"
                                onClick={() =>
                                    openConsult ? openConsult("") : navigate("/appointment")
                                }
                            >
                                Book Consultation <FaChevronRight size={12} />
                            </button>

                            <button
                                type="button"
                                className="btn-outline-pill"
                                onClick={() => navigate("/about")}
                            >
                                Read Full Story
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default DoctorProfile;
