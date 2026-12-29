import "./WhyChooseUs.css";
import features from "../../../data/features";
import doctor from "../../../data/doctor";
import FadeIn from "../../ui/FadeIn/FadeIn";

function WhyChooseUs() {
    const leftFeatures = features.slice(0, 3);
    const rightFeatures = features.slice(3, 6);

    return (
        <FadeIn>
            <section className="why-trust-section">
                <div className="why-trust-container">
                    <span className="eyebrow-pill">WHY CHOOSE US</span>

                    <h2 className="why-trust-heading">
                        Why Patients Trust <span className="serif-accent">Spark Skin Clinic</span>
                    </h2>

                    <div className="why-radial-grid">
                        {/* Left Column (Right-Aligned Text + Plum Circle Icon) */}
                        <div className="why-col-side why-col-left">
                            {leftFeatures.map((feature) => {
                                const IconComp = feature.icon;
                                return (
                                    <div key={feature.id} className="why-radial-item left">
                                        <div className="why-item-text">
                                            <h3>{feature.title}</h3>
                                            <p>{feature.description}</p>
                                        </div>
                                        <div className="why-plum-circle" aria-hidden="true">
                                            <IconComp />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Center Framed Doctor Portrait */}
                        <div className="why-col-center">
                            <div className="why-center-portrait-card">
                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    loading="lazy"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src =
                                            "https://placehold.co/400x500/EAF6FF/0F4C81?text=Doctor";
                                    }}
                                />
                            </div>
                        </div>

                        {/* Right Column (Plum Circle Icon + Left-Aligned Text) */}
                        <div className="why-col-side why-col-right">
                            {rightFeatures.map((feature) => {
                                const IconComp = feature.icon;
                                return (
                                    <div key={feature.id} className="why-radial-item right">
                                        <div className="why-plum-circle" aria-hidden="true">
                                            <IconComp />
                                        </div>
                                        <div className="why-item-text">
                                            <h3>{feature.title}</h3>
                                            <p>{feature.description}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default WhyChooseUs;
