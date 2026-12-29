import "./Contact.css";
import {
    FaHeadset,
    FaPhoneAlt,
    FaEnvelope,
    FaWhatsapp,
    FaMapMarkerAlt,
    FaClock
} from "react-icons/fa";
import doctor from "../../../data/doctor";
import FadeIn from "../../ui/FadeIn/FadeIn";

function Contact() {
    return (
        <FadeIn>
            <section id="contact" className="booking-split-section">
                <div className="booking-split-card">
                    {/* Left Sapphire Info Column */}
                    <div className="booking-left-col">
                        <span className="booking-eyebrow">BOOKING &amp; SUPPORT</span>

                        <h2 className="booking-title">
                            Book Your Skin <br />
                            Consultation
                        </h2>

                        <p className="booking-subtitle">
                            Reach out directly to our clinic team at {doctor.clinic} via phone,
                            WhatsApp, or email to schedule your in-clinic or online evaluation.
                        </p>

                        <div className="booking-support-row">
                            <span className="booking-headset-circle" aria-hidden="true">
                                <FaHeadset size={20} />
                            </span>
                            <div>
                                <small>Direct Phone Support</small>
                                <strong>{doctor.phone}</strong>
                            </div>
                        </div>

                        <div className="booking-hours-rows">
                            <div className="booking-hour-line">
                                <span>Open Days</span>
                                <strong>{doctor.hoursWeekdays}</strong>
                            </div>
                            <div className="booking-hour-line">
                                <span>Wed &amp; Sunday</span>
                                <strong>{doctor.hoursSunday}</strong>
                            </div>
                            <div className="booking-hour-line">
                                <span>
                                    <FaMapMarkerAlt style={{ marginRight: "6px" }} />
                                    Clinic
                                </span>
                                <strong>Kamrej, Surat</strong>
                            </div>
                        </div>
                    </div>

                    {/* Right Elevated General Contact Details Card */}
                    <div className="booking-right-col">
                        <div className="booking-form-card">
                            <h3>Contact Spark Skin Clinic</h3>

                            <div className="booking-contact-item">
                                <FaPhoneAlt className="booking-contact-icon" />
                                <div>
                                    <small>Phone Number</small>
                                    <a href="tel:+919879875868">{doctor.phone}</a>
                                </div>
                            </div>

                            <div className="booking-contact-item">
                                <FaEnvelope className="booking-contact-icon" />
                                <div>
                                    <small>Email Address</small>
                                    <a href={`mailto:${doctor.email}`}>{doctor.email}</a>
                                </div>
                            </div>

                            <div className="booking-contact-item">
                                <FaMapMarkerAlt className="booking-contact-icon" />
                                <div>
                                    <small>Clinic Address</small>
                                    <span>{doctor.address}</span>
                                </div>
                            </div>

                            <div className="booking-contact-item">
                                <FaClock className="booking-contact-icon" />
                                <div>
                                    <small>Clinic Timings</small>
                                    <span>{doctor.hoursWeekdays} (Wed &amp; Sun Closed)</span>
                                </div>
                            </div>

                            <a
                                href="tel:+919879875868"
                                className="btn-plum-pill booking-submit-btn"
                            >
                                <FaPhoneAlt size={15} /> Call Now: {doctor.phone}
                            </a>

                            <div className="booking-or-divider">
                                <span>OR WHATSAPP US DIRECTLY</span>
                            </div>

                            <a
                                href="https://wa.me/919879875868"
                                target="_blank"
                                rel="noreferrer"
                                className="btn-whatsapp-pill booking-wa-btn"
                            >
                                <FaWhatsapp size={18} /> Chat on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </FadeIn>
    );
}

export default Contact;
