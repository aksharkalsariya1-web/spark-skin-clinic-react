import "./PreFooterCta.css";
import { Link, useOutletContext, useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import FadeIn from "../../ui/FadeIn/FadeIn";

function PreFooterCta() {
    const navigate = useNavigate();
    const outletContext = useOutletContext() || {};
    const { openConsult } = outletContext;

    return (
        <FadeIn>
            <section className="prefooter-cta-section">
                <div className="prefooter-cta-inner">
                    <span className="eyebrow-pill">EXPERT GUIDANCE</span>

                    <h2>
                        Not sure which treatment <br />
                        you need?
                    </h2>

                    <p>
                        Start with a personalised consultation with Dr. Jitesh Kaklotar and receive
                        a clear, tailored diagnosis and dermatological care plan.
                    </p>

                    <div className="prefooter-cta-buttons">
                        <button
                            type="button"
                            className="btn-plum-pill"
                            onClick={() =>
                                openConsult ? openConsult("") : navigate("/appointment")
                            }
                        >
                            Book Skin Consultation <FaArrowRight size={13} />
                        </button>

                        <Link to="/treatments" className="btn-outline-pill">
                            View Treatments
                        </Link>
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default PreFooterCta;
