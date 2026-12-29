import "./FaqSection.css";
import faqs from "../../../data/faq";
import FadeIn from "../../ui/FadeIn/FadeIn";

function FaqSection() {
    return (
        <FadeIn>
            <section className="faq-section" aria-labelledby="faq-heading">
                <div className="faq-container">
                    <div className="faq-header">
                        <span className="eyebrow-pill">HAVE QUESTIONS?</span>
                        <h2 id="faq-heading">
                            Frequently Asked <span className="serif-accent">Questions</span>
                        </h2>
                        <p>
                            Everything you need to know about our skin, hair, and laser treatments
                            and consultation process.
                        </p>
                    </div>

                    <div className="faq-accordion-list">
                        {faqs.map((item, idx) => (
                            <details
                                key={item.id}
                                className="faq-item"
                                open={idx === 0}
                            >
                                <summary className="faq-summary">
                                    <span className="faq-summary-left">
                                        <span className="faq-num-badge">{item.id}</span>
                                        <span className="faq-question-text">{item.question}</span>
                                    </span>
                                    <span className="faq-toggle-circle" aria-hidden="true">
                                        <span className="faq-plus">+</span>
                                        <span className="faq-minus">−</span>
                                    </span>
                                </summary>
                                <div className="faq-answer-body">
                                    <p>{item.answer}</p>
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default FaqSection;
