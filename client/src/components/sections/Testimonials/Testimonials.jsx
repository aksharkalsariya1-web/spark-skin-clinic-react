import "./Testimonials.css";
import { useState, useEffect } from "react";
import staticTestimonials from "../../../data/testimonials";
import FadeIn from "../../ui/FadeIn/FadeIn";
import { FaQuoteLeft, FaStar, FaCheckCircle } from "react-icons/fa";

function Testimonials() {
    const [reviews, setReviews] = useState(staticTestimonials);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL}/api/reviews`)
            .then((r) => r.json())
            .then((data) => {
                if (data.success && Array.isArray(data.reviews) && data.reviews.length > 0) {
                    setReviews(data.reviews);
                }
            })
            .catch(() => {
                setReviews(staticTestimonials);
            });
    }, []);

    return (
        <FadeIn>
            <section className="testimonials-section">
                <div className="testimonials-inner">
                    <span className="eyebrow-pill">PATIENT STORIES</span>

                    <h2 className="testimonials-heading">
                        What Our Patients <span className="serif-accent">Say</span>
                    </h2>

                    <p className="testimonials-description">
                        Real feedback from patients who trusted Spark Skin Clinic for their skin,
                        hair, and laser care.
                    </p>

                    <div className="testimonial-grid">
                        {reviews.map((testimonial) => {
                            const rating = Math.min(5, Math.max(1, Number(testimonial.rating) || 5));
                            return (
                                <article
                                    key={testimonial._id || testimonial.id}
                                    className="testimonial-card"
                                >
                                    <div className="testimonial-top-row">
                                        <span className="testimonial-quote-icon" aria-hidden="true">
                                            <FaQuoteLeft />
                                        </span>
                                        <div
                                            className="testimonial-stars"
                                            aria-label={`${rating} out of 5 stars`}
                                        >
                                            {[...Array(rating)].map((_, idx) => (
                                                <FaStar key={idx} size={13} />
                                            ))}
                                        </div>
                                    </div>

                                    <p className="review">"{testimonial.review}"</p>

                                    <div className="testimonial-author">
                                        <div className="author-avatar" aria-hidden="true">
                                            {testimonial.name?.charAt(0)?.toUpperCase() || "P"}
                                        </div>
                                        <div className="author-meta">
                                            <h3 className="patient-name">{testimonial.name}</h3>
                                            <p className="patient-treatment">{testimonial.treatment}</p>
                                        </div>
                                        <span className="verified-patient-pill">
                                            <FaCheckCircle size={11} /> Verified
                                        </span>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default Testimonials;
