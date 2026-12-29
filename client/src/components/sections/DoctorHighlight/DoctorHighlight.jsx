import "./DoctorHighlight.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import Button from "../../ui/Button/Button";
import doctor from "../../../data/doctor";
import { useNavigate, useOutletContext } from "react-router-dom";

function DoctorHighlight() {
    const navigate = useNavigate();
    const outletContext = useOutletContext() || {};
    const { openConsult } = outletContext;

    return (
        <FadeIn>
            <section className="doctor-highlight">
                <div className="doctor-highlight-img-wrap">
                    <img
                        src={doctor.image}
                        alt={doctor.name}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src =
                                "https://placehold.co/400x500/EAF6FF/0F4C81?text=Dermatologist";
                        }}
                    />
                </div>

                <div className="doctor-highlight-body">
                    <span className="eyebrow-pill">MEET OUR EXPERT</span>
                    <h2>
                        {doctor.name} ({doctor.qualification})
                    </h2>
                    <p>{doctor.bio}</p>
                    <p>{doctor.bioSecondary}</p>
                    <div style={{ marginTop: "24px" }}>
                        <Button
                            text="Book Consultation"
                            variant="primary"
                            onClick={() =>
                                openConsult ? openConsult("") : navigate("/appointment")
                            }
                        />
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default DoctorHighlight;
