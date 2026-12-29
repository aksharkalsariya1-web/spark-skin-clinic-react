import "./ContactSection.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock,
    FaWhatsapp
} from "react-icons/fa";
import doctor from "../../../data/doctor";

function ContactSection() {
    return (
        <FadeIn>
            <section className="contact-page">
                <div className="contact-info">
                    <span className="section-tag">CONTACT US</span>

                    <h1>Get In Touch</h1>

                    <p>
                        Have questions about our treatments or want to schedule a direct visit?
                        Contact us or visit our clinic today.
                    </p>

                    <div className="contact-card">
                        <h3><FaMapMarkerAlt /> Address</h3>
                        <p>
                            Spark Skin Clinic
                            <br />
                            {doctor.address}
                        </p>
                    </div>

                    <div className="contact-card">
                        <h3><FaPhoneAlt /> Phone</h3>
                        <p>
                            <a href="tel:+919879875868" style={{ color: "inherit", textDecoration: "none", fontWeight: 600 }}>
                                {doctor.phone}
                            </a>
                        </p>
                    </div>

                    <div className="contact-card">
                        <h3><FaEnvelope /> Email</h3>
                        <p>
                            <a href={`mailto:${doctor.email}`} style={{ color: "inherit", textDecoration: "none", fontWeight: 600 }}>
                                {doctor.email}
                            </a>
                        </p>
                    </div>

                    <div className="contact-card">
                        <h3><FaClock /> Working Hours</h3>
                        <p>
                            {doctor.hoursWeekdays}
                            <br />
                            Wednesday &amp; Sunday: {doctor.hoursSunday}
                        </p>
                    </div>
                </div>

                <div className="contact-form" style={{ justifyContent: "center" }}>
                    <h2 style={{ color: "#0F4C81", marginBottom: "4px" }}>Quick Connect</h2>
                    <p style={{ color: "#475569", fontSize: "15px", lineHeight: 1.65 }}>
                        Call or message us directly on WhatsApp for fast appointment booking and
                        skin, hair, or laser consultation inquiries.
                    </p>

                    <a
                        href="tel:+919879875868"
                        className="btn-plum-pill"
                        style={{ width: "100%", textAlign: "center" }}
                    >
                        <FaPhoneAlt size={15} /> Call {doctor.phone}
                    </a>

                    <a
                        href="https://wa.me/919879875868"
                        target="_blank"
                        rel="noreferrer"
                        className="btn-whatsapp-pill"
                        style={{ width: "100%", textAlign: "center" }}
                    >
                        <FaWhatsapp size={19} /> Chat on WhatsApp
                    </a>

                    <a
                        href={`mailto:${doctor.email}`}
                        className="btn-outline-pill"
                        style={{ width: "100%", textAlign: "center" }}
                    >
                        <FaEnvelope size={15} /> Email: {doctor.email}
                    </a>
                </div>
            </section>
        </FadeIn>
    );
}

export default ContactSection;
