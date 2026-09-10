import "./DoctorProfile.css";
import Button from "../../ui/Button/Button";
import doctor from "../../../data/doctor";
import FadeIn from "../../ui/FadeIn/FadeIn";
import { useNavigate } from "react-router-dom";

function DoctorProfile() {
    const navigate = useNavigate();

    return (
        <FadeIn>
            <section id="doctor" className="doctor-profile">
                <h2>Meet Your Dermatologist</h2>

                <div className="doctor-container">
                    <div className="doctor-image">
                        <img
                            src={doctor.image}
                            alt={doctor.name}
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "https://placehold.co/500x600?text=Dr.Jitesh+Kaklotar";
                            }}
                        />
                    </div>

                    <div className="doctor-details">
                        <h3>{doctor.name}</h3>
                        <h4>{doctor.qualification}</h4>

                        <p>⭐ <strong>Experience:</strong> {doctor.experience}</p>
                        <p>🩺 <strong>Specialization:</strong> {doctor.speciality}</p>
                        <p>📍 <strong>Location:</strong> {doctor.clinic}</p>

                        <p>{doctor.bio}</p>

                        <Button
                            text="Book Appointment"
                            variant="primary"
                            onClick={() => navigate("/appointment")}
                        />
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default DoctorProfile;