import "./Contact.css";
import Button from "../../ui/Button/Button";

function Contact() {

    const contact = {
        phone: "+91 98765 43210",
        email: "info@sparkskinclinic.com",
        address: "Kamrej, Surat, Gujarat",
        hours: "Mon - Sat | 10:00 AM - 7:00 PM"
    };

    return (
        <section id="contact" className="contact">

            <h2>Contact Us</h2>

            <p className="contact-description">
                Have questions or want to book an appointment?
                We'd love to hear from you.
            </p>

            <div className="contact-container">

                <div className="contact-card">

                    <div className="contact-item">
                        <h3>📞 Phone</h3>
                        <p>{contact.phone}</p>
                    </div>

                    <div className="contact-item">
                        <h3>📧 Email</h3>
                        <p>{contact.email}</p>
                    </div>

                    <div className="contact-item">
                        <h3>📍 Address</h3>
                        <p>{contact.address}</p>
                    </div>

                    <div className="contact-item">
                        <h3>🕒 Clinic Hours</h3>
                        <p>{contact.hours}</p>
                    </div>

                    <Button
                        text="Book Appointment"
                        variant="primary"
                    />

                </div>

                <div className="map-card">

                    <h3>Clinic Location</h3>

                    <div className="map-placeholder">
                        Google Map will be added here
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Contact;