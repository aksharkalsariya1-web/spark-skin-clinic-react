import "./About.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import { useOutletContext, useNavigate } from "react-router-dom";
import {
    FaListAlt,
    FaCamera,
    FaCalendarCheck,
    FaUserMd,
    FaArrowRight
} from "react-icons/fa";
import doctor from "../../../data/doctor";

const JOURNEY_STEPS = [
    {
        num: "01",
        icon: FaListAlt,
        title: "Choose your concern",
        description:
            "Share your skin, hair, or nail concern, medical history, and areas you'd like our dermatologist to focus on."
    },
    {
        num: "02",
        icon: FaCamera,
        title: "Share Skin Details",
        description:
            "Optionally upload reference photos and notes so Dr. Jitesh can evaluate your condition with clinical clarity."
    },
    {
        num: "03",
        icon: FaCalendarCheck,
        title: "Schedule Slot",
        description:
            "Pick a convenient in-clinic or online consultation date and track real-time slot confirmation in your portal."
    },
    {
        num: "04",
        icon: FaUserMd,
        title: `Consult ${doctor.name.split(" ").slice(0, 2).join(" ")}`,
        description:
            "Receive an accurate medical diagnosis and a personalised treatment roadmap built for lasting results."
    }
];

function About() {
    const navigate = useNavigate();
    const outletContext = useOutletContext() || {};
    const { openConsult } = outletContext;

    return (
        <FadeIn>
            <section id="about" className="journey-section">
                <div className="journey-container">
                    <span className="eyebrow-pill">CLINICAL EXCELLENCE</span>

                    <h2 className="journey-heading">
                        Your Journey to <span className="serif-accent">Radiant Skin</span>
                    </h2>

                    <p className="journey-subtitle">
                        Follow our precision 4-step process to receive a personalised dermatological
                        roadmap designed by {doctor.name} at Spark Skin Clinic.
                    </p>

                    <div className="journey-steps-grid">
                        <div className="journey-connector-line" aria-hidden="true" />

                        {JOURNEY_STEPS.map((step) => {
                            const IconComp = step.icon;
                            return (
                                <article key={step.num} className="journey-step-card">
                                    <div className="journey-step-top">
                                        <span className="journey-step-num">{step.num}</span>
                                        <span className="journey-step-icon" aria-hidden="true">
                                            <IconComp />
                                        </span>
                                    </div>

                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>

                                    <div className="journey-step-bar" aria-hidden="true" />
                                </article>
                            );
                        })}
                    </div>

                    <div className="journey-cta-wrap">
                        <button
                            type="button"
                            className="btn-plum-pill"
                            onClick={() =>
                                openConsult ? openConsult("") : navigate("/appointment")
                            }
                        >
                            Start Skin Consultation <FaArrowRight size={13} />
                        </button>
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default About;
