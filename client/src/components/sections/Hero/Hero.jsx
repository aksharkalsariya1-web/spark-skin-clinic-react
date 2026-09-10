import "./Hero.css";
import Button from "../../ui/Button/Button";
import FadeIn from "../../ui/FadeIn/FadeIn";

import { useNavigate } from "react-router-dom";

function Hero() {
    const navigate = useNavigate();

    const handleBookAppointment = () => {
        navigate("/appointment");
    };

    const handleViewTreatments = () => {
        navigate("/treatments");
    };

    return (

        
            <FadeIn>
                <section id="home" className="hero">
                    <div className="hero-content">
                        <h1>Reveal Your Best Skin With Expert Dermatology Care</h1>

                        <p>
                            Advanced skin, hair and laser treatments using modern
                            technology and personalised care for healthy,
                            glowing skin.
                        </p>

                        <div className="hero-buttons">
                            <Button
                                text="Book Appointment"
                                variant="primary"
                                onClick={handleBookAppointment} />

                            <Button
                                text="View Treatments"
                                variant="secondary"
                                onClick={handleViewTreatments} />
                        </div>
                    </div>

                    <div className="hero-image">
                        <img
                            src="../images/doctor.jpg"
                            alt="Dermatologist Doctor"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "https://placehold.co/500x600?text=Doctor";
                            } } />
                    </div>
                </section>
            </FadeIn>

        

            
    );
}

export default Hero;