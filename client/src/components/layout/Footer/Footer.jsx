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

function Footer() {

    return (

        <footer className="footer">

            <div className="footer-container">

                <div className="footer-section">

                    <h2>Spark Skin Clinic</h2>

                    <p>
                        Providing advanced skin, hair, and laser treatments
                        with personalized care and modern technology.
                    </p>

                </div>

                <div className="footer-section">

                    <h3>Quick Links</h3>

                    <ul>

                        <li><Link to="/">Home</Link></li>

                        <li><Link to="/about">About</Link></li>

                        <li><Link to="/treatments">Treatments</Link></li>

                        <li><Link to="/gallery">Gallery</Link></li>

                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/track">Track Appointment</Link></li>
                    </ul>

                </div>

                <div className="footer-section">

                    <h3>Our Treatments</h3>

                    <ul>

                        <li>Acne Treatment</li>

                        <li>Laser Hair Removal</li>

                        <li>Hydra Facial</li>

                        <li>PRP Therapy</li>

                        <li>Chemical Peel</li>

                    </ul>

                </div>

                <div className="footer-section">

                    <h3>Contact Us</h3>

                    <p>

                        <FaMapMarkerAlt />

                        Kamrej, Surat

                    </p>

                    <p>

                        <FaPhoneAlt />

                        +91 98765 43210

                    </p>

                    <p>

                        <FaEnvelope />

                        info@sparkskinclinic.com

                    </p>

                    <div className="social-icons">

                       <a href="https://facebook.com" target="_blank" rel="noreferrer">
    <FaFacebookF />
</a>

                       <a href="https://instagram.com" target="_blank" rel="noreferrer">
    <FaInstagram />
</a>

<a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">
    <FaWhatsapp />
</a>

                    </div>

                </div>

            </div>

            <div className="footer-bottom">

                <p>

                    © 2026 Spark Skin Clinic.
                    All Rights Reserved.

                </p>

            </div>

        </footer>

    );

}

export default Footer;