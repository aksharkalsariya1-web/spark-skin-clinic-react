import "./MissionVision.css";
import { FaBullseye, FaEye } from "react-icons/fa";
import FadeIn from "../../ui/FadeIn/FadeIn";

function MissionVision() {
    return (
        <FadeIn>
            <section className="mission-vision">

            <div className="mv-card">

                <div className="mv-icon"><FaBullseye /></div>

                <h2>Our Mission</h2>

                <p>
                    To provide advanced dermatology treatments with compassion,
                    innovation, and personalized care that improves every
                    patient's confidence and quality of life.
                </p>

            </div>

            <div className="mv-card">

                <div className="mv-icon"><FaEye /></div>

                <h2>Our Vision</h2>

                <p>
                    To become one of the most trusted skin and hair clinics by
                    combining medical excellence, technology, and patient-first
                    care.
                </p>

            </div>

        </section>
        </FadeIn>
    );
}

export default MissionVision;