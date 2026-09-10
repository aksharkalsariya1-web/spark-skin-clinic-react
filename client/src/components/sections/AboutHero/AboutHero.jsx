import "./AboutHero.css";
import Button from "../../ui/Button/Button";
import FadeIn from "../../ui/FadeIn/FadeIn";
import { useNavigate } from "react-router-dom";

function AboutHero() {
    const navigate = useNavigate();

    return (
        <FadeIn>
            <section className="about-hero">
                <div className="about-hero-content">
                    <span className="about-tag">
                        ABOUT SPARK SKIN CLINIC
                    </span>

                    <h1>
                        Healthy Skin.
                        <br />
                        Confident You.
                    </h1>

                    <p>
                        At Spark Skin Clinic, we combine advanced dermatology,
                        modern technology, and personalized care to help every
                        patient achieve healthy and beautiful skin.
                    </p>

                    <Button
                        text="Book Appointment"
                        variant="primary"
                        onClick={() => navigate("/appointment")}
                    />
                </div>

                <div className="about-hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=80"
                        alt="Spark Skin Clinic"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/600x500?text=Spark+Skin+Clinic";
                        }}
                    />
                </div>
            </section>
        </FadeIn>
    );
}

export default AboutHero;