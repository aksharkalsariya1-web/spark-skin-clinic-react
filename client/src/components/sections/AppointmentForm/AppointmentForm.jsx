import { useState, useEffect } from "react";
import "./AppointmentForm.css";
import { useLocation, Link } from "react-router-dom";
import Captcha from "../../ui/Captcha/Captcha";
import {
    FaUserCheck,
    FaLock,
    FaSignInAlt,
    FaUserPlus
} from "react-icons/fa";

function AppointmentForm() {
    const location = useLocation();

    // Patient User State
    const [patientUser, setPatientUser] = useState(() => {
        const saved = localStorage.getItem("spark_patient_user");
        return saved ? JSON.parse(saved) : null;
    });

    // Auth Mode for unauthenticated visitors: "login" | "register" | "reset"
    const [authMode, setAuthMode] = useState("login");
    const [authLoading, setAuthLoading] = useState(false);
    const [authError, setAuthError] = useState("");
    const [authSuccess, setAuthSuccess] = useState("");

    // Auth forms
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

    // Booking form data
    const [formData, setFormData] = useState({
        userId: null,
        name: "",
        email: "",
        phone: "",
        treatment: "",
        date: "",
        message: ""
    });

    const [status, setStatus] = useState("");
    const [bookingSuccess, setBookingSuccess] = useState(false);
    const [bookingRef, setBookingRef] = useState("");
    const [captchaValid, setCaptchaValid] = useState(false);

    // Initialize formData when patientUser is detected
    useEffect(() => {
        if (patientUser) {
            setFormData((prev) => ({
                ...prev,
                userId: patientUser.id || null,
                name: patientUser.name || "",
                email: patientUser.email || "",
                phone: patientUser.phone || ""
            }));
        }
    }, [patientUser]);

    // Handle treatment and date URL query params
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const treatmentParam = params.get("treatment");
        const dateParam = params.get("date");
        if (treatmentParam || dateParam) {
            setFormData((prev) => ({
                ...prev,
                ...(treatmentParam ? { treatment: treatmentParam } : {}),
                ...(dateParam ? { date: dateParam } : {})
            }));
        }
    }, [location.search]);

    const handleFormChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // ─── AUTHENTICATION HANDLERS (INLINE) ───────────────────────────────────────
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
                throw new Error(data.message || "Invalid email or password");
            }

            setPatientUser(data.user);
            localStorage.setItem("spark_patient_user", JSON.stringify(data.user));
            setFormData((prev) => ({
                ...prev,
                userId: data.user.id || null,
                name: data.user.name || "",
                email: data.user.email || "",
                phone: data.user.phone || ""
            }));
        } catch (err) {
            setAuthError(err.message);
        } finally {
            setAuthLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setAuthError("");
        setAuthSuccess("");

        if (registerData.password !== registerData.confirmPassword) {
            setAuthError("Passwords do not match.");
            return;
        }

        if (registerData.password.length < 6) {
            setAuthError("Password must be at least 6 characters.");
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

            setPatientUser(data.user);
            localStorage.setItem("spark_patient_user", JSON.stringify(data.user));
            setFormData((prev) => ({
                ...prev,
                userId: data.user.id || null,
                name: data.user.name || "",
                email: data.user.email || "",
                phone: data.user.phone || ""
            }));
        } catch (err) {
            setAuthError(err.message);
        } finally {
            setAuthLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setAuthError("");
        setAuthSuccess("");

        if (resetData.newPassword !== resetData.confirmPassword) {
            setAuthError("Passwords do not match.");
            return;
        }

        if (resetData.newPassword.length < 6) {
            setAuthError("Password must be at least 6 characters.");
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

            setAuthSuccess("✅ Password reset! You can now sign in.");
            setAuthMode("login");
        } catch (err) {
            setAuthError(err.message);
        } finally {
            setAuthLoading(false);
        }
    };

    const handleLogout = () => {
        setPatientUser(null);
        localStorage.removeItem("spark_patient_user");
        setFormData({
            userId: null,
            name: "",
            email: "",
            phone: "",
            treatment: formData.treatment || "",
            date: "",
            message: ""
        });
        setAuthSuccess("You have signed out.");
    };

    // ─── BOOKING SUBMISSION ─────────────────────────────────────────────────────
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!patientUser) {
            setStatus("❌ Please sign in before booking an appointment.");
            return;
        }

        if (!captchaValid) {
            setStatus("❌ Please complete the CAPTCHA verification before submitting.");
            setBookingSuccess(false);
            return;
        }

        setStatus("Booking appointment...");
        setBookingSuccess(false);

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/appointments`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...formData,
                    userId: patientUser.id || null
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            setBookingSuccess(true);
            setBookingRef(
                data.appointment?._id
                    ? `#SSC-${data.appointment._id.slice(-4).toUpperCase()}`
                    : "Confirmed"
            );
            setStatus(
                `✅ Appointment booked successfully! Ref ID: ${
                    data.appointment?._id ? "#SSC-" + data.appointment._id.slice(-4).toUpperCase() : ""
                }. We will contact you shortly to confirm your time slot.`
            );

            setFormData({
                userId: patientUser.id || null,
                name: patientUser.name || "",
                email: patientUser.email || "",
                phone: patientUser.phone || "",
                treatment: "",
                date: "",
                message: ""
            });
        } catch (error) {
            console.error(error);
            setBookingSuccess(false);
            setStatus(`❌ ${error.message || "Unable to book appointment."}`);
        }
    };

    // ─────────────────────────────────────────────────────────────────────────────
    // CASE 1: PATIENT IS NOT LOGGED IN → SHOW AUTH SCREEN TO UNLOCK BOOKING
    // ─────────────────────────────────────────────────────────────────────────────
    if (!patientUser) {
        return (
            <div className="appointment-page-wrapper" style={{ padding: "70px 20px", background: "linear-gradient(135deg, #F8FAFC, #EAF6FF)", minHeight: "85vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
                <div style={{ maxWidth: "520px", width: "100%", background: "#ffffff", padding: "45px 36px", borderRadius: "24px", boxShadow: "0 18px 48px rgba(15, 76, 129, 0.1)", textAlign: "center", border: "1px solid rgba(15, 76, 129, 0.12)" }}>
                    <div style={{ width: "68px", height: "68px", margin: "0 auto 16px", background: "#E0F2FE", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <FaLock size={32} color="#0F4C81" />
                    </div>

                    <h1 style={{ fontSize: "28px", color: "#0F4C81", marginBottom: "8px" }}>Sign In to Book Appointment</h1>
                    <p style={{ color: "#64748B", fontSize: "14px", marginBottom: "22px", lineHeight: "1.5" }}>
                        Please sign in or create an account so we can link your booking and protect your medical appointment history.
                    </p>

                    {/* Mode Tabs */}
                    <div style={{ display: "flex", background: "#F1F5F9", padding: "4px", borderRadius: "10px", marginBottom: "20px" }}>
                        <button
                            type="button"
                            onClick={() => { setAuthMode("login"); setAuthError(""); setAuthSuccess(""); }}
                            style={{
                                flex: 1,
                                padding: "9px",
                                border: "none",
                                borderRadius: "8px",
                                fontWeight: authMode === "login" ? "700" : "500",
                                background: authMode === "login" ? "#ffffff" : "transparent",
                                color: authMode === "login" ? "#0F4C81" : "#64748B",
                                cursor: "pointer",
                                boxShadow: authMode === "login" ? "0 2px 5px rgba(0,0,0,0.08)" : "none",
                                fontSize: "13.5px"
                            }}
                        >
                            <FaSignInAlt style={{ marginRight: "5px" }} /> Sign In
                        </button>
                        <button
                            type="button"
                            onClick={() => { setAuthMode("register"); setAuthError(""); setAuthSuccess(""); }}
                            style={{
                                flex: 1,
                                padding: "9px",
                                border: "none",
                                borderRadius: "8px",
                                fontWeight: authMode === "register" ? "700" : "500",
                                background: authMode === "register" ? "#ffffff" : "transparent",
                                color: authMode === "register" ? "#0F4C81" : "#64748B",
                                cursor: "pointer",
                                boxShadow: authMode === "register" ? "0 2px 5px rgba(0,0,0,0.08)" : "none",
                                fontSize: "13.5px"
                            }}
                        >
                            <FaUserPlus style={{ marginRight: "5px" }} /> Create Account
                        </button>
                        <button
                            type="button"
                            onClick={() => { setAuthMode("reset"); setAuthError(""); setAuthSuccess(""); }}
                            style={{
                                flex: 1,
                                padding: "9px",
                                border: "none",
                                borderRadius: "8px",
                                fontWeight: authMode === "reset" ? "700" : "500",
                                background: authMode === "reset" ? "#ffffff" : "transparent",
                                color: authMode === "reset" ? "#0F4C81" : "#64748B",
                                cursor: "pointer",
                                boxShadow: authMode === "reset" ? "0 2px 5px rgba(0,0,0,0.08)" : "none",
                                fontSize: "13.5px"
                            }}
                        >
                            Forgot Password
                        </button>
                    </div>

                    {authSuccess && (
                        <div style={{ background: "#DCFCE7", color: "#166534", padding: "12px", borderRadius: "8px", fontSize: "13.5px", marginBottom: "16px", border: "1px solid #BBF7D0" }}>
                            {authSuccess}
                        </div>
                    )}

                    {authError && (
                        <div style={{ background: "#FEE2E2", color: "#991B1B", padding: "12px", borderRadius: "8px", fontSize: "13.5px", marginBottom: "16px", border: "1px solid #FECACA" }}>
                            {authError}
                        </div>
                    )}

                    {/* ── 1. SIGN IN FORM ── */}
                    {authMode === "login" && (
                        <form onSubmit={handleLogin} style={{ textAlign: "left" }}>
                            <div style={{ marginBottom: "14px" }}>
                                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "5px" }}>Email or Phone Number</label>
                                <input
                                    type="text"
                                    placeholder="e.g. name@example.com or +91 98765 43210"
                                    value={loginData.identifier}
                                    onChange={(e) => setLoginData({ ...loginData, identifier: e.target.value })}
                                    style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #CBD5E1", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: "18px" }}>
                                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "5px" }}>Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={loginData.password}
                                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                    style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #CBD5E1", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={authLoading}
                                style={{ width: "100%", background: "#0F4C81", color: "#fff", border: "none", padding: "14px", borderRadius: "50px", fontWeight: "700", fontSize: "15px", cursor: "pointer" }}
                            >
                                {authLoading ? "Signing In..." : "Sign In & Continue Booking"}
                            </button>
                        </form>
                    )}

                    {/* ── 2. CREATE ACCOUNT FORM ── */}
                    {authMode === "register" && (
                        <form onSubmit={handleRegister} style={{ textAlign: "left" }}>
                            <div style={{ marginBottom: "12px" }}>
                                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "4px" }}>Full Name *</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Rahul Sharma"
                                    value={registerData.name}
                                    onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                                    style={{ width: "100%", padding: "11px 14px", border: "1.5px solid #CBD5E1", borderRadius: "8px", fontSize: "14px", boxSizing: "border-box" }}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: "12px" }}>
                                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "4px" }}>Email Address *</label>
                                <input
                                    type="email"
                                    placeholder="e.g. rahul@example.com"
                                    value={registerData.email}
                                    onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                                    style={{ width: "100%", padding: "11px 14px", border: "1.5px solid #CBD5E1", borderRadius: "8px", fontSize: "14px", boxSizing: "border-box" }}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: "12px" }}>
                                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "4px" }}>Phone Number (+91) *</label>
                                <input
                                    type="tel"
                                    placeholder="e.g. +91 98765 43210"
                                    value={registerData.phone}
                                    onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                                    style={{ width: "100%", padding: "11px 14px", border: "1.5px solid #CBD5E1", borderRadius: "8px", fontSize: "14px", boxSizing: "border-box" }}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: "12px" }}>
                                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "4px" }}>Password * (min. 6 characters)</label>
                                <input
                                    type="password"
                                    placeholder="Create password"
                                    value={registerData.password}
                                    onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                                    style={{ width: "100%", padding: "11px 14px", border: "1.5px solid #CBD5E1", borderRadius: "8px", fontSize: "14px", boxSizing: "border-box" }}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: "18px" }}>
                                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "4px" }}>Confirm Password *</label>
                                <input
                                    type="password"
                                    placeholder="Re-enter password"
                                    value={registerData.confirmPassword}
                                    onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                                    style={{ width: "100%", padding: "11px 14px", border: "1.5px solid #CBD5E1", borderRadius: "8px", fontSize: "14px", boxSizing: "border-box" }}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={authLoading}
                                style={{ width: "100%", background: "#0F4C81", color: "#fff", border: "none", padding: "14px", borderRadius: "50px", fontWeight: "700", fontSize: "15px", cursor: "pointer" }}
                            >
                                {authLoading ? "Creating Account..." : "Register & Continue Booking"}
                            </button>
                        </form>
                    )}

                    {/* ── 3. RESET PASSWORD FORM ── */}
                    {authMode === "reset" && (
                        <form onSubmit={handleResetPassword} style={{ textAlign: "left" }}>
                            <div style={{ marginBottom: "14px" }}>
                                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "5px" }}>Registered Email Address *</label>
                                <input
                                    type="email"
                                    placeholder="e.g. rahul@example.com"
                                    value={resetData.email}
                                    onChange={(e) => setResetData({ ...resetData, email: e.target.value })}
                                    style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #CBD5E1", borderRadius: "8px", fontSize: "14px", boxSizing: "border-box" }}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: "14px" }}>
                                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "5px" }}>New Password * (min. 6 characters)</label>
                                <input
                                    type="password"
                                    placeholder="Enter new password"
                                    value={resetData.newPassword}
                                    onChange={(e) => setResetData({ ...resetData, newPassword: e.target.value })}
                                    style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #CBD5E1", borderRadius: "8px", fontSize: "14px", boxSizing: "border-box" }}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: "18px" }}>
                                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "5px" }}>Confirm New Password *</label>
                                <input
                                    type="password"
                                    placeholder="Re-enter new password"
                                    value={resetData.confirmPassword}
                                    onChange={(e) => setResetData({ ...resetData, confirmPassword: e.target.value })}
                                    style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #CBD5E1", borderRadius: "8px", fontSize: "14px", boxSizing: "border-box" }}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={authLoading}
                                style={{ width: "100%", background: "#0F4C81", color: "#fff", border: "none", padding: "14px", borderRadius: "50px", fontWeight: "700", fontSize: "15px", cursor: "pointer" }}
                            >
                                {authLoading ? "Updating..." : "Reset Password"}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        );
    }

    // ─────────────────────────────────────────────────────────────────────────────
    // CASE 2: PATIENT IS LOGGED IN → DISPLAY FULL BOOKING FORM
    // ─────────────────────────────────────────────────────────────────────────────
    return (
        <div className="appointment-page-wrapper" style={{ padding: "60px 20px", background: "linear-gradient(135deg, #F8FAFC, #EAF6FF)", minHeight: "85vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{ maxWidth: "700px", width: "100%", background: "#ffffff", padding: "45px 40px", borderRadius: "24px", boxShadow: "0 18px 48px rgba(15, 76, 129, 0.1)", textAlign: "center", border: "1px solid rgba(15, 76, 129, 0.12)" }}>
                <h1 style={{ fontSize: "34px", color: "#0F4C81", marginBottom: "8px" }}>Book An Appointment</h1>
                <p style={{ color: "#666", marginBottom: "20px", fontSize: "15px" }}>Schedule your dermatological consultation with our skin specialist.</p>

                {/* Logged in patient banner */}
                <div style={{
                    background: "#F0FDF4",
                    border: "1px solid #BBF7D0",
                    padding: "12px 18px",
                    borderRadius: "12px",
                    marginBottom: "25px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "10px",
                    textAlign: "left"
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#166534", fontSize: "14px" }}>
                        <FaUserCheck size={20} color="#16A34A" />
                        <div>
                            <span>Patient: <strong>{patientUser.name}</strong></span>
                            <div style={{ fontSize: "12.5px", color: "#15803D" }}>{patientUser.email} &bull; {patientUser.phone}</div>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        style={{
                            background: "transparent",
                            border: "1px solid #86EFAC",
                            color: "#166534",
                            padding: "5px 12px",
                            borderRadius: "6px",
                            fontSize: "12.5px",
                            fontWeight: "600",
                            cursor: "pointer"
                        }}
                    >
                        Switch Account
                    </button>
                </div>

                {status && (
                    <div style={{
                        padding: "16px",
                        borderRadius: "10px",
                        marginBottom: "25px",
                        fontWeight: "600",
                        background: bookingSuccess ? "#DCFCE7" : "#FEE2E2",
                        color: bookingSuccess ? "#166534" : "#991B1B",
                        border: bookingSuccess ? "1px solid #BBF7D0" : "1px solid #FECACA",
                        textAlign: "center"
                    }}>
                        <p style={{ margin: 0 }}>{status}</p>
                        {bookingSuccess && bookingRef && (
                            <div style={{ marginTop: "12px" }}>
                                <span style={{ display: "block", color: "#166534" }}>Booking Reference: <strong>{bookingRef}</strong></span>
                                <div style={{ marginTop: "8px" }}>
                                    <Link to="/track" style={{ display: "inline-block", background: "#166534", color: "#ffffff", padding: "8px 18px", borderRadius: "6px", textDecoration: "none", fontWeight: "600", fontSize: "13.5px" }}>
                                        View in My Appointments &rarr;
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <form className="appointment-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name *"
                        value={formData.name}
                        onChange={handleFormChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address *"
                        value={formData.email}
                        onChange={handleFormChange}
                        required
                    />

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number (+91) *"
                        value={formData.phone}
                        onChange={handleFormChange}
                        required
                    />

                    <select
                        name="treatment"
                        value={formData.treatment}
                        onChange={handleFormChange}
                        required
                    >
                        <option value="">-- Select Treatment * --</option>
                        <option value="Acne Treatment">Acne Treatment</option>
                        <option value="Laser Hair Removal">Laser Hair Removal</option>
                        <option value="Hydra Facial">Hydra Facial</option>
                        <option value="PRP Therapy">PRP Therapy</option>
                        <option value="Chemical Peel">Chemical Peel</option>
                        <option value="Skin Rejuvenation">Skin Rejuvenation</option>
                        <option value="Hair Treatment">Hair Treatment</option>
                        <option value="Cosmetic Treatment">Cosmetic Treatment</option>
                    </select>

                    <input
                        type="date"
                        name="date"
                        min={new Date().toISOString().split("T")[0]}
                        value={formData.date}
                        onChange={handleFormChange}
                        required
                    />

                    <textarea
                        name="message"
                        placeholder="Message or Skin Concerns (Optional)"
                        value={formData.message}
                        onChange={handleFormChange}
                        rows="4"
                    />

                    <Captcha onValidate={setCaptchaValid} />

                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "14px",
                            fontSize: "17px",
                            cursor: captchaValid ? "pointer" : "not-allowed",
                            opacity: captchaValid ? 1 : 0.7
                        }}
                    >
                        Confirm Appointment Booking
                    </button>
                </form>

                <p style={{ marginTop: "25px", fontSize: "14px", color: "#64748B" }}>
                    Want to see your active bookings? <Link to="/track" style={{ color: "#0F4C81", fontWeight: "700" }}>Go to My Appointments</Link>
                </p>
            </div>
        </div>
    );
}

export default AppointmentForm;