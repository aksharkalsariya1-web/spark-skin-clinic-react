import "./Testimonials.css";
import testimonials from "../../../data/testimonials";
import FadeIn from "../../ui/FadeIn/FadeIn";

function Testimonials() {

   

    return (
        <FadeIn>
        <section className="testimonials">

    <h2>What Our Patients Say</h2>

    <p className="testimonials-description">
        Read what our satisfied patients have to say about their experience at Spark Skin Clinic.
    </p>

    <div className="testimonial-grid">

        {testimonials.map((testimonial) => (

            <div
                key={testimonial.id}
                className="testimonial-card"
            >

                <div className="stars">
                    ⭐⭐⭐⭐⭐
                </div>

                <p className="review">
                    "{testimonial.review}"
                </p>

                <h3 className="patient-name">
                    {testimonial.name}
                </h3>

                <p className="patient-treatment">
                    {testimonial.treatment}
                </p>

            </div>

        ))}

    </div>

</section>
        </FadeIn>
    );
}

export default Testimonials;