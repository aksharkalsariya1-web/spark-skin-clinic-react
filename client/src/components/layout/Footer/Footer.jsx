import "./Footer.css";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaFacebookF,
    FaInstagram,
    FaWhatsapp
} from "react-icons/fa";
import { Link } from "react-router-dom";
import doctor from "../../../data/doctor";

function Footer() {
    return (
        <footer className="footer-section">
            <div className="footer-container">
                {/* Col 1: Clinic Brand & Social */}
                <div className="footer-brand-col">
                    <Link to="/" className="footer-logo">
                        <span className="footer-logo-mark" aria-hidden="true">
                            ✦
                        </span>
                        <div>
                            <span className="footer-logo-name">Spark Skin Clinic</span>
                            <span className="footer-logo-sub">Skin • Hair • Laser</span>
                        </div>
                    </Link>

                    <p className="footer-tagline">
                        Advanced clinical dermatology, and US-FDA approved laser care by{" "}
                        {doctor.name} ({doctor.qualification}) in Kamrej, Surat &amp; online.
                    </p>

                    <div className="footer-socials">
                        <a
                            href="https://www.facebook.com/share/1dnJofrCj1/?mibextid=wwXIfr"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Spark Skin Clinic on Facebook"
                        >
                            <FaFacebookF />
                        </a>
                        <a
                            href="https://www.instagram.com/sparkskinclinic/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Spark Skin Clinic on Instagram"
                        >
                            <FaInstagram />
                        </a>
                        <a
                            href="https://wa.me/919879875868"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Chat with Spark Skin Clinic on WhatsApp"
                        >
                            <FaWhatsapp />
                        </a>
                    </div>

                    <p className="footer-branches">
                        Kamrej, Surat &nbsp; Mon, Tue, Thu–Sat 10:00 AM – 7:30 PM (Wed &amp; Sun Closed)
                    </p>
                </div>

                {/* Col 2: Treatments */}
                <div className="footer-col">
                    <h3>TREATMENTS</h3>
                    <ul>
                        <li>
                            <Link to="/treatments?category=Dermatology">Dermatology Care</Link>
                        </li>
                        <li>
                            <Link to="/treatments?category=Cosmetic">Cosmetic &amp; Lasers</Link>
                        </li>
                        <li>
                            <Link to="/treatments?category=Hair">Hair Restoration &amp; PRP</Link>
                        </li>
                       
                        <li>
                            <Link to="/treatments">All Treatments</Link>
                        </li>
                    </ul>
                </div>

                {/* Col 3: Quick Links */}
                <div className="footer-col">
                    <h3>QUICK LINKS</h3>
                    <ul>
                        <li>
                            <Link to="/about">About Us</Link>
                        </li>
                        <li>
                            <Link to="/gallery">Clinic Gallery</Link>
                        </li>
                        <li>
                            <Link to="/appointment">Book Appointment</Link>
                        </li>
                        <li>
                            <Link to="/track">My Appointments</Link>
                        </li>
                       
                    </ul>
                </div>

                {/* Col 4: Contact Us */}
                <div className="footer-col footer-contact-col">
                    <h3>CONTACT US</h3>
                    <div className="footer-contact-item">
                        <FaPhoneAlt />
                        <a href="tel:+919879875868">{doctor.phone}</a>
                    </div>
                    <div className="footer-contact-item">
                        <FaEnvelope />
                        <a href={`mailto:${doctor.email}`}>{doctor.email}</a>
                    </div>
                    <div className="footer-contact-item">
                        <FaMapMarkerAlt />
                        <span>{doctor.address}</span>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2026 Spark Skin Clinic. All Rights Reserved.</p>
                <div className="footer-bottom-links">
                    <Link to="/contact">Contact Support</Link>
                    <span>•</span>
                    <Link to="/track">Patient Portal</Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
