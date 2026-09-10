import "./Navbar.css";
import { NavLink, Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaUserShield, FaUserCheck } from "react-icons/fa";
import { useState, useEffect } from "react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [patient, setPatient] = useState(null);
    const location = useLocation();

    // Check patient login status on mount and on route changes
    useEffect(() => {
        const saved = localStorage.getItem("spark_patient_user");
        setPatient(saved ? JSON.parse(saved) : null);
    }, [location.pathname]);

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                <img src="/images/logo.png" alt="Spark Skin Clinic" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200x50?text=Spark+Skin+Clinic"; }} />
            </Link>

            <div
                className="menu-icon"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <FaTimes /> : <FaBars />}
            </div>

            <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
                <li>
                    <NavLink
                        to="/"
                        className={({ isActive }) => (isActive ? "active" : "")}
                        onClick={() => setMenuOpen(false)}
                    >
                        Home
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/about"
                        className={({ isActive }) => (isActive ? "active" : "")}
                        onClick={() => setMenuOpen(false)}
                    >
                        About
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/treatments"
                        className={({ isActive }) => (isActive ? "active" : "")}
                        onClick={() => setMenuOpen(false)}
                    >
                        Treatments
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/gallery"
                        className={({ isActive }) => (isActive ? "active" : "")}
                        onClick={() => setMenuOpen(false)}
                    >
                        Gallery
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/contact"
                        className={({ isActive }) => (isActive ? "active" : "")}
                        onClick={() => setMenuOpen(false)}
                    >
                        Contact
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/track"
                        className={({ isActive }) => (isActive ? "patient-portal-link active" : "patient-portal-link")}
                        onClick={() => setMenuOpen(false)}
                    >
                        {patient ? (
                            <>
                                <FaUserCheck style={{ marginRight: "6px", color: "#16A34A" }} />
                                My Appointments
                            </>
                        ) : (
                            "Patient Portal"
                        )}
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/admin"
                        className={({ isActive }) => (isActive ? "nav-admin-link active" : "nav-admin-link")}
                        onClick={() => setMenuOpen(false)}
                    >
                        <FaUserShield style={{ marginRight: "5px" }} /> Staff Portal
                    </NavLink>
                </li>
            </ul>

            <Link
                to="/appointment"
                className="appointment-btn"
            >
                Book Appointment
            </Link>
        </nav>
    );
}

export default Navbar;