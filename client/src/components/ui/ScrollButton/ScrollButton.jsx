import "./ScrollButton.css";
import { FaArrowUp, FaCalendarAlt, FaWhatsapp } from "react-icons/fa";
import { useEffect, useState } from "react";

function ScrollButton({ onOpenConsult }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggle = () => {
            setVisible(window.scrollY > 300);
        };
        window.addEventListener("scroll", toggle, { passive: true });
        return () => window.removeEventListener("scroll", toggle);
    }, []);

    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <div className="floating-actions-stack">
            {visible && (
                <button
                    type="button"
                    className="fab-btn fab-scroll-top"
                    onClick={scrollTop}
                    aria-label="Scroll back to top"
                    title="Back to Top"
                >
                    <FaArrowUp />
                </button>
            )}

            <button
                type="button"
                className="fab-btn fab-consult"
                onClick={() => onOpenConsult && onOpenConsult()}
                aria-label="Start Skin Consultation"
                title="Book Skin Consultation"
            >
                <FaCalendarAlt />
            </button>

            <a
                href="https://wa.me/919879875868"
                target="_blank"
                rel="noreferrer"
                className="fab-btn fab-whatsapp"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
            >
                <FaWhatsapp size={24} />
            </a>
        </div>
    );
}

export default ScrollButton;
