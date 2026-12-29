import "./AboutHero.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import { FaArrowRight, FaChevronRight } from "react-icons/fa";
import doctor from "../../../data/doctor";

function AboutHero() {
    const navigate = useNavigate();
    const outletContext = useOutletContext() || {};
    const { openConsult } = outletContext;

    return (
        <FadeIn>
            <section className="about-banner-hero">
                <div className="about-banner-overlay" aria-hidden="true" />

                <div className="about-banner-inner">
                    <nav className="about-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link>
                        <FaChevronRight size={10} />
                        <span>About Us</span>
                    </nav>

                    <span className="about-banner-pill">DISCOVER OUR STORY</span>

                    <h1>
                        Welcome to <span className="about-banner-accent">Spark Skin Clinic</span>
                    </h1>

                    <p>
                        Led by {doctor.name} ({doctor.qualification}), we combine evidence-based
                        dermatology, US-FDA approved laser technology, and compassionate patient-first
                        care in Kamrej, Surat.
                    </p>

                    <div className="about-banner-actions">
                        <button
                            type="button"
                            className="btn-plum-pill"
                            onClick={() =>
                                openConsult ? openConsult("") : navigate("/appointment")
                            }
                        >
                            Book Consultation <FaArrowRight size={13} />
                        </button>
                        <Link to="/treatments" className="btn-outline-pill">
                            Explore Treatments
                        </Link>
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default AboutHero;
