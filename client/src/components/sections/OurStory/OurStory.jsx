import "./OurStory.css";
import FadeIn from "../../ui/FadeIn/FadeIn";

function OurStory() {
    return (
        <FadeIn>
            <section className="our-story">
                <div className="story-content">
                    <span className="section-tag">
                        OUR STORY
                    </span>

                    <h2>
                        Caring For Your Skin,
                        <br />
                        Every Step Of The Way
                    </h2>

                    <p>
                        Spark Skin Clinic was established with the vision of
                        providing advanced dermatology and aesthetic treatments
                        using modern technology and personalized care.
                    </p>

                    <p>
                        We believe every patient deserves healthy, confident skin.
                        Our approach combines medical expertise with compassion,
                        ensuring every treatment plan is tailored to individual
                        needs.
                    </p>
                </div>

                <div className="story-image">
                    <img
                        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&auto=format&fit=crop&q=80"
                        alt="Spark Skin Clinic Facility"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/600x450?text=Clinic+Facility";
                        }}
                    />
                </div>
            </section>
        </FadeIn>
    );
}

export default OurStory;