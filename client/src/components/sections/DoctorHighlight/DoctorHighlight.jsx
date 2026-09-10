import "./DoctorHighlight.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import Button from "../../ui/Button/Button";
import { useNavigate } from "react-router-dom";

function DoctorHighlight() {
    const navigate = useNavigate();

    return (
        <FadeIn>
            <section className="doctor-highlight">
                <img
                    src="../images/doctor.jpg"
                    alt="Doctor"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://placehold.co/400x500?text=Dermatologist";
                    }}
                />

                <div>
                    <span>MEET OUR EXPERT</span>
                    <h2>Experienced Dermatology Care</h2>
                    <p>
                        Our experienced dermatologist provides personalized treatment plans
                        using modern technology and evidence-based clinical practices.
                    </p>
                    <div style={{ marginTop: "20px" }}>
                        <Button
                            text="Book Consultation"
                            variant="primary"
                            onClick={() => navigate("/appointment")}
                        />
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default DoctorHighlight;