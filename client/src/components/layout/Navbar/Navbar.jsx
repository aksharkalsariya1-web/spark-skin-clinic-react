import "./Navbar.css";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
    FaBars,
    FaTimes,
    FaUserCheck,
    FaWhatsapp,
    FaChevronDown,
    FaPhoneAlt
} from "react-icons/fa";
import { useState, useEffect, useRef } from "react";

function Navbar({ onOpenConsult }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [treatmentsOpen, setTreatmentsOpen] = useState(false);
    const [isStuck, setIsStuck] = useState(false);
    const [patient, setPatient] = useState(null);
    const location = useLocation();
    const sentinelRef = useRef(null);

    useEffect(() => {
        const saved = localStorage.getItem("spark_patient_user");
        try {
            setPatient(saved ? JSON.parse(saved) : null);
        } catch {
            setPatient(null);
        }
        setMenuOpen(false);
        setTreatmentsOpen(false);
    }, [location.pathname]);

    // IntersectionObserver fallback for state-aware sticky header
    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel) return;
        const observer = new IntersectionObserver(
            ([entry]) => setIsStuck(!entry.isIntersecting),
            { threshold: 0 }
        );
        observer.observe(sentinel);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* Top Plum Trust Announcement Bar */}
            <div className="trust-announcement-bar">
                <div className="trust-announcement-inner">
                    <span className="trust-announcement-text">
                        <span className="announcement-dot" aria-hidden="true" />
                    In-Clinic Dermatologist Consultation • Kamrej, Surat
                    </span>
                    <span className="trust-announcement-langs">
                        English • हिन्दी • ગુજરાતી
                    </span>
                </div>
            </div>

            {/* Sentinel for sticky detection */}
            <div ref={sentinelRef} className="sticky-sentinel" aria-hidden="true" />

            <header className={`navbar-sticky-container ${isStuck ? "is-stuck" : ""}`}>
                <nav className="navbar" aria-label="Main navigation">
                    <Link to="/" className="logo" aria-label="Spark Skin Clinic Home">
                        <img
                            src="/images/logo.png"
                            alt="Spark Skin Clinic"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.style.display = "none";
                            }}
                        />
                    </Link>

                    <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
                        <li>
                            <NavLink
                                to="/"
                                end
                                className={({ isActive }) => (isActive ? "nav-item-link active" : "nav-item-link")}
                                onClick={() => setMenuOpen(false)}
                            >
                                Home
                            </NavLink>
                        </li>

                        <li
                            className={`nav-dropdown ${treatmentsOpen ? "open" : ""}`}
                            onMouseEnter={() => setTreatmentsOpen(true)}
                            onMouseLeave={() => setTreatmentsOpen(false)}
                        >
                            <button
                                type="button"
                                className={`nav-dropdown-trigger ${
                                    location.pathname.startsWith("/treatments") ? "active" : ""
                                }`}
                                aria-expanded={treatmentsOpen}
                                onClick={() => setTreatmentsOpen((prev) => !prev)}
                            >
                                Treatments <FaChevronDown className="nav-chevron" size={11} />
                            </button>
                            <ul className="nav-submenu">
                                <li>
                                    <Link to="/treatments?category=Dermatology" onClick={() => setMenuOpen(false)}>
                                        Dermatology Treatments
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/treatments?category=Cosmetic" onClick={() => setMenuOpen(false)}>
                                        Cosmetic &amp; Laser Care
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/treatments?category=Hair" onClick={() => setMenuOpen(false)}>
                                        Hair Restoration &amp; PRP
                                    </Link>
                                </li>
                            
                                <li className="submenu-divider">
                                    <Link to="/treatments" onClick={() => setMenuOpen(false)}>
                                        View All Treatments &rarr;
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        <li>
                            <NavLink
                                to="/about"
                                className={({ isActive }) => (isActive ? "nav-item-link active" : "nav-item-link")}
                                onClick={() => setMenuOpen(false)}
                            >
                                About Us
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/gallery"
                                className={({ isActive }) => (isActive ? "nav-item-link active" : "nav-item-link")}
                                onClick={() => setMenuOpen(false)}
                            >
                                Gallery
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/contact"
                                className={({ isActive }) => (isActive ? "nav-item-link active" : "nav-item-link")}
                                onClick={() => setMenuOpen(false)}
                            >
                                Contact
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/track"
                                className={({ isActive }) =>
                                    isActive ? "nav-item-link patient-portal-link active" : "nav-item-link patient-portal-link"
                                }
                                onClick={() => setMenuOpen(false)}
                            >
                                {patient ? (
                                    <>
                                        <FaUserCheck style={{ marginRight: "6px", color: "#047857" }} />
                                        My Appointments
                                    </>
                                ) : (
                                    "Patient Portal"
                                )}
                            </NavLink>
                        </li>

                

                        <li className="mobile-only-cta">
                            <button
                                type="button"
                                className="btn-plum-pill mobile-consult-btn"
                                onClick={() => {
                                    setMenuOpen(false);
                                    onOpenConsult && onOpenConsult();
                                }}
                            >
                                Start Skin Consultation
                            </button>
                        </li>
                    </ul>

                    <div className="nav-actions">
                        <a
                            href="https://wa.me/919879875868"
                            target="_blank"
                            rel="noreferrer"
                            className="nav-whatsapp-circle"
                            aria-label="Chat on WhatsApp"
                            title="Chat on WhatsApp"
                        >
                            <FaWhatsapp size={20} />
                        </a>

                        <a
                            href="tel:+919879875868"
                            className="nav-phone-circle"
                            aria-label="Call Spark Skin Clinic"
                            title="Call +91 98798 75868"
                        >
                            <FaPhoneAlt size={15} />
                        </a>

                        <button
                            type="button"
                            className="btn-plum-pill nav-consult-btn"
                            onClick={() => onOpenConsult && onOpenConsult()}
                        >
                            Start Skin Consultation
                        </button>

                        <button
                            type="button"
                            className="menu-icon"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </nav>
            </header>
        </>
    );
}

export default Navbar;
