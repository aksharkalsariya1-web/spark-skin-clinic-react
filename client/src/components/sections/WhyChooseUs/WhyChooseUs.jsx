import "./WhyChooseUs.css";
import features from "../../../data/features";
import FadeIn from "../../ui/FadeIn/FadeIn";

function WhyChooseUs() {

    

    return (
        <FadeIn>
        <section className="why-choose-us">

            <h2>Why Choose Spark Skin Clinic?</h2>

            <div className="feature-grid">

                {features.map((feature) => (

                    <div
                        key={feature.id}
                        className="feature-card"
                    >
                        <feature.icon className="feature-icon" />

                        <h3>{feature.title}</h3>

                        <p>{feature.description}</p>

                    </div>

                ))}

            </div>

        </section>
        </FadeIn>
    );
}

export default WhyChooseUs;