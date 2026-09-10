import "./ContactSection.css";
import FadeIn from "../../ui/FadeIn/FadeIn";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock
} from "react-icons/fa";
import { useState } from "react";
import Captcha from "../../ui/Captcha/Captcha";

function ContactSection() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const [status, setStatus] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [captchaValid, setCaptchaValid] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!captchaValid) {
            setIsSuccess(false);
            setStatus("❌ Please complete the CAPTCHA verification before submitting.");
            return;
        }

        setStatus("Sending message...");
        setIsSuccess(false);

        try {
            const res = await fetch("http://localhost:5000/api/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to send message");
            }

            setIsSuccess(true);
            setStatus("✅ Thank you! Your message has been sent successfully. We will reply shortly.");
            setFormData({ name: "", email: "", phone: "", message: "" });
        } catch (err) {
            console.error(err);
            setIsSuccess(false);
            setStatus("❌ Unable to send message. Please try again or call us.");
        }
    };

    return (
        <FadeIn>
            <section className="contact-page">
                <div className="contact-info">
                    <span className="section-tag">
                        CONTACT US
                    </span>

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
                            Near Main Highway, Kamrej, Surat, Gujarat - 394185
                        </p>
                    </div>

                    <div className="contact-card">
                        <h3><FaPhoneAlt /> Phone</h3>
                        <p>+91 98765 43210 / +91 94844 33449</p>
                    </div>

                    <div className="contact-card">
                        <h3><FaEnvelope /> Email</h3>
                        <p>info@sparkskinclinic.com</p>
                    </div>

                    <div className="contact-card">
                        <h3><FaClock /> Working Hours</h3>
                        <p>Mon - Sat: 9:00 AM – 8:00 PM<br />Sunday: 10:00 AM – 2:00 PM</p>
                    </div>
                </div>

                <div style={{ flex: 1.2 }}>
                    {status && (
                        <div style={{
                            padding: "14px",
                            borderRadius: "10px",
                            marginBottom: "20px",
                            fontWeight: "600",
                            background: isSuccess ? "#DCFCE7" : "#FEE2E2",
                            color: isSuccess ? "#166534" : "#991B1B",
                            border: isSuccess ? "1px solid #BBF7D0" : "1px solid #FECACA"
                        }}>
                            {status}
                        </div>
                    )}

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <h2 style={{ color: "#0F4C81", marginBottom: "5px" }}>Send Us a Message</h2>
                        <p style={{ color: "#666", fontSize: "14px", marginBottom: "15px" }}>We typically reply within a few hours.</p>

                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name *"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address *"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number (Optional)"
                            value={formData.phone}
                            onChange={handleChange}
                        />

                        <textarea
                            name="message"
                            rows="5"
                            placeholder="Write your message or inquiry here... *"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>

                        <Captcha onValidate={setCaptchaValid} />

                        <button
                            type="submit"
                            style={{
                                background: captchaValid ? "#0F4C81" : "#94A3B8",
                                color: "#fff",
                                border: "none",
                                padding: "12px 24px",
                                borderRadius: "8px",
                                fontWeight: "600",
                                cursor: captchaValid ? "pointer" : "not-allowed"
                            }}
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </section>
        </FadeIn>
    );
}

export default ContactSection;