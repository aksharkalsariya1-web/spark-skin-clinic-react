import { useState, useEffect, useCallback } from "react";
import "./Track.css";
import { Link, useNavigate } from "react-router-dom";
import {
    FaUserCircle,
    FaSignOutAlt,
    FaPlus,
    FaSync,
    FaCheckCircle,
    FaTimesCircle,
    FaHourglassHalf,
    FaLock,
    FaPhone,
    FaEnvelope,
    FaCalendarAlt,
    FaUserCheck,
    FaShieldAlt
} from "react-icons/fa";
import FadeIn from "../../components/ui/FadeIn/FadeIn";

function Track() {
    const navigate = useNavigate();

    // Patient User State
    const [patient, setPatient] = useState(() => {
        const saved = localStorage.getItem("spark_patient_user");
        return saved ? JSON.parse(saved) : null;
    });

    // Auth Modes: "login" | "register" | "reset"
    const [authMode, setAuthMode] = useState("login");
    const [loginData, setLoginData] = useState({ identifier: "", password: "" });
    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });
    const [resetData, setResetData] = useState({
        email: "",
        newPassword: "",
        confirmPassword: ""
    });

    // Feedback States
    const [authLoading, setAuthLoading] = useState(false);
    const [authError, setAuthError] = useState("");
    const [authSuccess, setAuthSuccess] = useState("");

    // Appointments Data
    const [appointments, setAppointments] = useState([]);
    const [loadingAppointments, setLoadingAppointments] = useState(false);

    // Fetch this patient's appointments
    const fetchMyAppointments = useCallback(async (patientObj) => {
        const currentPatient = patientObj || patient;
        if (!currentPatient) return;

        setLoadingAppointments(true);
        try {
            const queryParam = currentPatient.id
                ? `userId=${currentPatient.id}&email=${encodeURIComponent(currentPatient.email)}`
                : `email=${encodeURIComponent(currentPatient.email)}`;

            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/patient/my-appointments?${queryParam}`);
            const data = await res.json();

            if (data.success) {
                setAppointments(data.appointments || []);
            } else {
                setAppointments([]);
            }
        } catch (err) {
            console.error("Failed to fetch appointments:", err);
        } finally {
            setLoadingAppointments(false);
        }
    }, [patient]);

    useEffect(() => {
        if (patient) {
            fetchMyAppointments(patient);
        }
    }, [patient, fetchMyAppointments]);

    // ─── LOGIN HANDLER ──────────────────────────────────────────────────────────
    const handleLogin = async (e) => {
        e.preventDefault();
        setAuthError("");
        setAuthSuccess("");
        setAuthLoading(true);

        try {
            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/patient/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(loginData)
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
                throw new Error(data.message || "Invalid credentials");
            }

            setPatient(data.user);
            localStorage.setItem("spark_patient_user", JSON.stringify(data.user));
            fetchMyAppointments(data.user);
        } catch (err) {
            setAuthError(err.message);
        } finally {
            setAuthLoading(false);
        }
    };

    // ─── REGISTER HANDLER ───────────────────────────────────────────────────────
    const handleRegister = async (e) => {
        e.preventDefault();
        setAuthError("");
        setAuthSuccess("");

        if (registerData.password !== registerData.confirmPassword) {
            setAuthError("Passwords do not match. Please re-enter.");
            return;
        }

        if (registerData.password.length < 6) {
            setAuthError("Password must be at least 6 characters long.");
            return;
        }

        setAuthLoading(true);

        try {
            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/patient/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: registerData.name,
                    email: registerData.email,
                    phone: registerData.phone,
                    password: registerData.password
                })
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
                throw new Error(data.message || "Registration failed");
            }

            // Auto-login upon successful registration
            setPatient(data.user);
            localStorage.setItem("spark_patient_user", JSON.stringify(data.user));
            fetchMyAppointments(data.user);
        } catch (err) {
            setAuthError(err.message);
        } finally {
            setAuthLoading(false);
        }
    };

    // ─── RESET PASSWORD HANDLER ─────────────────────────────────────────────────
    const handleResetPassword = async (e) => {
        e.preventDefault();
        setAuthError("");
        setAuthSuccess("");

        if (resetData.newPassword !== resetData.confirmPassword) {
            setAuthError("Passwords do not match.");
            return;
        }

        if (resetData.newPassword.length < 6) {
            setAuthError("New password must be at least 6 characters.");
            return;
        }

        setAuthLoading(true);

        try {
            const res = await fetch(`${process.env.REACT_APP_API_URL}/api/patient/reset-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: resetData.email,
                    newPassword: resetData.newPassword
                })
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
                throw new Error(data.message || "Password reset failed");
            }

            setAuthSuccess("✅ Password reset successfully! You can now sign in.");
            setAuthMode("login");
            setResetData({ email: "", newPassword: "", confirmPassword: "" });
        } catch (err) {
            setAuthError(err.message);
        } finally {
            setAuthLoading(false);
        }
    };

    // ─── LOGOUT HANDLER ─────────────────────────────────────────────────────────
    const handleLogout = () => {
        setPatient(null);
        setAppointments([]);
        localStorage.removeItem("spark_patient_user");
        setAuthMode("login");
        setAuthSuccess("You have been signed out safely.");
        setAuthError("");
    };

    // Status Badge Component
    const getStatusBadge = (status) => {
        switch (status) {
            case "Confirmed":
                return <span className="patient-status-badge status-confirmed"><FaCheckCircle /> Confirmed</span>;
            case "Completed":
                return <span className="patient-status-badge status-completed"><FaCheckCircle /> Completed</span>;
            case "Cancelled":
                return <span className="patient-status-badge status-cancelled"><FaTimesCircle /> Cancelled</span>;
            default:
                return <span className="patient-status-badge status-pending"><FaHourglassHalf /> Pending Review</span>;
        }
    };

    const getStatusAdvice = (status) => {
        switch (status) {
            case "Confirmed":
                return "✅ Your appointment is confirmed! Please arrive 10 minutes prior to your time slot at our Kamrej clinic.";
            case "Completed":
                return "🎉 This consultation has been successfully completed. Thank you for choosing Spark Skin Clinic!";
            case "Cancelled":
                return "❌ This appointment was cancelled. If you need to reschedule, please click 'Book New Appointment' above.";
            default:
                return "⏳ Your booking request is being reviewed by our clinical desk. We will call you shortly to confirm your preferred slot.";
        }
    };

    // ─────────────────────────────────────────────────────────────────────────────
    // RENDER: NOT LOGGED IN (PATIENT AUTH PORTAL)
    // ─────────────────────────────────────────────────────────────────────────────
    if (!patient) {
        return (
            <FadeIn>
                <div className="patient-auth-wrapper">
                    <div className="patient-auth-card">
                        <div className="auth-header-icon">
                            <FaShieldAlt size={38} color="#0F4C81" />
                        </div>

                        <h1>Patient Portal</h1>
                        <p className="privacy-notice">
                            <FaLock style={{ marginRight: "6px" }} />
                            For your medical privacy, please sign in to view your appointments.
                        </p>

                        {/* Mode Navigation Tabs */}
                        <div className="patient-auth-tabs">
                            <button
                                className={authMode === "login" ? "active-tab" : ""}
                                onClick={() => { setAuthMode("login"); setAuthError(""); setAuthSuccess(""); }}
                            >
                                Sign In
                            </button>
                            <button
                                className={authMode === "register" ? "active-tab" : ""}
                                onClick={() => { setAuthMode("register"); setAuthError(""); setAuthSuccess(""); }}
                            >
                                Create Account
                            </button>
                            <button
                                className={authMode === "reset" ? "active-tab" : ""}
                                onClick={() => { setAuthMode("reset"); setAuthError(""); setAuthSuccess(""); }}
                            >
                                Forgot Password
                            </button>
                        </div>

                        {authSuccess && <div className="patient-alert-success">{authSuccess}</div>}
                        {authError && <div className="patient-alert-error">{authError}</div>}

                        {/* ── 1. SIGN IN FORM ── */}
                        {authMode === "login" && (
                            <form className="patient-form" onSubmit={handleLogin}>
                                <div className="form-group">
                                    <label>Email Address or Phone Number</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. name@example.com or +91 98765 43210"
                                        value={loginData.identifier}
                                        onChange={(e) => setLoginData({ ...loginData, identifier: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        placeholder="Enter your password"
                                        value={loginData.password}
                                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn-patient-auth" disabled={authLoading}>
                                    {authLoading ? "Signing In..." : "Sign In to My Account"}
                                </button>

                                <div className="auth-footer-help">
                                    <span>New patient? </span>
                                    <button type="button" className="link-btn" onClick={() => setAuthMode("register")}>
                                        Create a free account
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* ── 2. CREATE ACCOUNT FORM ── */}
                        {authMode === "register" && (
                            <form className="patient-form" onSubmit={handleRegister}>
                                <div className="form-group">
                                    <label>Full Name *</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Rahul Sharma"
                                        value={registerData.name}
                                        onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Email Address *</label>
                                    <input
                                        type="email"
                                        placeholder="e.g. rahul@example.com"
                                        value={registerData.email}
                                        onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Phone Number (+91) *</label>
                                    <input
                                        type="tel"
                                        placeholder="e.g. +91 98765 43210"
                                        value={registerData.phone}
                                        onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Password * (min. 6 characters)</label>
                                    <input
                                        type="password"
                                        placeholder="Create a strong password"
                                        value={registerData.password}
                                        onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Confirm Password *</label>
                                    <input
                                        type="password"
                                        placeholder="Re-enter your password"
                                        value={registerData.confirmPassword}
                                        onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn-patient-auth" disabled={authLoading}>
                                    {authLoading ? "Creating Account..." : "Register & View Appointments"}
                                </button>

                                <div className="auth-footer-help">
                                    <span>Already registered? </span>
                                    <button type="button" className="link-btn" onClick={() => setAuthMode("login")}>
                                        Sign in here
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* ── 3. RESET PASSWORD FORM ── */}
                        {authMode === "reset" && (
                            <form className="patient-form" onSubmit={handleResetPassword}>
                                <div className="form-group">
                                    <label>Registered Email Address *</label>
                                    <input
                                        type="email"
                                        placeholder="Enter the email you registered with"
                                        value={resetData.email}
                                        onChange={(e) => setResetData({ ...resetData, email: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>New Password * (min. 6 characters)</label>
                                    <input
                                        type="password"
                                        placeholder="Enter new password"
                                        value={resetData.newPassword}
                                        onChange={(e) => setResetData({ ...resetData, newPassword: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Confirm New Password *</label>
                                    <input
                                        type="password"
                                        placeholder="Re-enter new password"
                                        value={resetData.confirmPassword}
                                        onChange={(e) => setResetData({ ...resetData, confirmPassword: e.target.value })}
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn-patient-auth" disabled={authLoading}>
                                    {authLoading ? "Updating..." : "Reset Password"}
                                </button>

                                <div className="auth-footer-help">
                                    <button type="button" className="link-btn" onClick={() => setAuthMode("login")}>
                                        &larr; Back to Sign In
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </FadeIn>
        );
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // RENDER: LOGGED IN (PRIVATE "MY APPOINTMENTS" DASHBOARD)
    // ─────────────────────────────────────────────────────────────────────────────
    return (
        <FadeIn>
            <div className="patient-dashboard-wrapper">
                {/* Profile Header */}
                <div className="patient-profile-banner">
                    <div className="profile-info-left">
                        <div className="patient-avatar">
                            <FaUserCheck size={36} color="#0F4C81" />
                        </div>
                        <div>
                            <h1>Welcome, {patient.name}!</h1>
                            <div className="patient-badges-row">
                                <span className="profile-pill"><FaEnvelope /> {patient.email}</span>
                                <span className="profile-pill"><FaPhone /> {patient.phone}</span>
                            </div>
                        </div>
                    </div>

                    <div className="profile-actions-right">
                        <button
                            className="btn-action-refresh"
                            onClick={() => fetchMyAppointments(patient)}
                            title="Refresh Appointments"
                            disabled={loadingAppointments}
                        >
                            <FaSync className={loadingAppointments ? "spinning" : ""} /> Refresh
                        </button>

                        <button className="btn-patient-logout" onClick={handleLogout}>
                            <FaSignOutAlt /> Sign Out
                        </button>
                    </div>
                </div>

                {/* Dashboard Main Content */}
                <div className="patient-appointments-container">
                    <div className="section-title-bar">
                        <div>
                            <h2>My Clinic Appointments</h2>
                            <p>Here are your consultation bookings and real-time status updates.</p>
                        </div>

                        <Link to="/appointment" className="btn-book-more">
                            <FaPlus /> Book New Appointment
                        </Link>
                    </div>

                    {loadingAppointments ? (
                        <div className="loading-state-card">
                            <FaSync className="spinning" size={32} color="#0F4C81" />
                            <p>Fetching your appointments...</p>
                        </div>
                    ) : appointments.length > 0 ? (
                        <div className="appointments-list-grid">
                            {appointments.map((app) => (
                                <div key={app._id} className="patient-appointment-card">
                                    <div className="card-top-row">
                                        <div>
                                            <span className="booking-ref-tag">
                                                #SSC-{app._id.slice(-4).toUpperCase()}
                                            </span>
                                            <span className="booking-created-date">
                                                Booked on {new Date(app.createdAt).toLocaleDateString("en-IN", {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric"
                                                })}
                                            </span>
                                        </div>
                                        {getStatusBadge(app.status)}
                                    </div>

                                    <div className="card-details-grid">
                                        <div className="detail-item">
                                            <label>Treatment / Concern</label>
                                            <p className="detail-value-highlight">{app.treatment}</p>
                                        </div>

                                        <div className="detail-item">
                                            <label>Appointment Date</label>
                                            <p className="detail-value">
                                                <FaCalendarAlt style={{ marginRight: "6px", color: "#0F4C81" }} />
                                                <strong>{app.date}</strong>
                                            </p>
                                        </div>

                                        <div className="detail-item">
                                            <label>Patient Contact</label>
                                            <p className="detail-value">{app.phone}</p>
                                        </div>

                                        <div className="detail-item">
                                            <label>Clinic Location</label>
                                            <p className="detail-value">Spark Clinic, Kamrej, Surat</p>
                                        </div>
                                    </div>

                                    {app.message && (
                                        <div className="patient-card-notes">
                                            <strong>Your Note:</strong> {app.message}
                                        </div>
                                    )}

                                    <div className={`status-advice-box advice-${app.status?.toLowerCase()}`}>
                                        {getStatusAdvice(app.status)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-appointments-card">
                            <FaUserCircle size={56} color="#94A3B8" />
                            <h3>No Appointments Found</h3>
                            <p>You have not booked any appointments under this account yet.</p>
                            <button
                                className="btn-cta-primary"
                                onClick={() => navigate("/appointment")}
                            >
                                <FaPlus style={{ marginRight: "8px" }} /> Book Your First Appointment
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </FadeIn>
    );
}

export default Track;
