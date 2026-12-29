import { useState, useEffect } from "react";
import "./Admin.css";
import {
    FaUserMd,
    FaCalendarCheck,
    FaHourglassHalf,
    FaCheckCircle,
    FaEnvelopeOpenText,
    FaTrashAlt,
    FaSignOutAlt,
    FaSearch,
    FaListAlt,
    FaComments,
    FaEdit,
    FaTimes,
    FaImages,
    FaPills,
    FaPlus,
    FaUsers,
    FaBan,
    FaCheck,
    FaUserSlash,
    FaUserShield,
    FaClock,
    FaCrown,
    FaLock
} from "react-icons/fa";
import FadeIn from "../../components/ui/FadeIn/FadeIn";

const ICON_OPTIONS = [
    "FaUserMd", "FaMagic", "FaTint", "FaSyringe", "FaLeaf", "FaSpa",
    "FaHeart", "FaBolt", "FaStar", "FaShieldAlt"
];

function Admin() {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("spark_admin_user");
        return saved ? JSON.parse(saved) : null;
    });

    const [loginData, setLoginData] = useState({ username: "", password: "" });
    const [loginError, setLoginError] = useState("");
    const [loginLoading, setLoginLoading] = useState(false);
    const [authMode, setAuthMode] = useState("login"); // "login" | "register" | "reset"
    const [authSuccess, setAuthSuccess] = useState("");
    const [registerData, setRegisterData] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
    const [resetData, setResetData] = useState({ email: "", newPassword: "", confirmPassword: "" });

    const [appointments, setAppointments] = useState([]);
    const [messages, setMessages] = useState([]);
    const [treatments, setTreatments] = useState([]);
    const [galleryItems, setGalleryItems] = useState([]);
    const [patients, setPatients] = useState([]);
    const [staffList, setStaffList] = useState([]);
    const [reviews, setReviews] = useState([]);

    const [searchQuery, setSearchQuery] = useState("");
    const [patientSearchQuery, setPatientSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("appointments");
    const [notification, setNotification] = useState("");

    // Treatment form state
    const [treatmentForm, setTreatmentForm] = useState({ title: "", description: "", duration: "", iconName: "FaSpa", price: "", category: "Skin" });
    const [editingTreatment, setEditingTreatment] = useState(null);
    const [showTreatmentForm, setShowTreatmentForm] = useState(false);

    // Gallery form state
    const [galleryForm, setGalleryForm] = useState({ src: "", alt: "", location: "", description: "", category: "Clinic" });
    const [showGalleryForm, setShowGalleryForm] = useState(false);

    // Review form state (Admin only)
    const [reviewForm, setReviewForm] = useState({ name: "", treatment: "", review: "", rating: 5 });
    const [showReviewForm, setShowReviewForm] = useState(false);

    useEffect(() => {
        if (user) {
            fetchAppointments();
            fetchMessages();
            fetchTreatments();
            fetchGallery();
            fetchPatients();
            fetchStaff();
            fetchReviews();
        }
    }, [user]);

    const fetchAppointments = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/appointments");
            const data = await res.json();
            if (data.success) setAppointments(data.appointments || []);
        } catch (err) { console.error(err); }
    };

    const fetchMessages = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/messages");
            const data = await res.json();
            if (data.success) setMessages(data.messages || []);
        } catch (err) { console.error(err); }
    };

    const fetchTreatments = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/treatments/all");
            const data = await res.json();
            if (data.success) setTreatments(data.treatments || []);
        } catch (err) { console.error(err); }
    };

    const fetchGallery = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/gallery");
            const data = await res.json();
            if (data.success) setGalleryItems(data.gallery || []);
        } catch (err) { console.error(err); }
    };

    const fetchReviews = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/reviews");
            const data = await res.json();
            if (data.success) setReviews(data.reviews || []);
        } catch (err) { console.error(err); }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5000/api/reviews", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(reviewForm)
            });
            const data = await res.json();
            if (!res.ok || !data.success) {
                throw new Error(data.message || "Failed to add review");
            }
            setReviews((prev) => [data.review, ...prev]);
            setReviewForm({ name: "", treatment: "", review: "", rating: 5 });
            setShowReviewForm(false);
            setNotification("✅ Patient review added and published to the homepage!");
        } catch (err) {
            setNotification(`❌ ${err.message}`);
        }
    };

    const handleDeleteReview = async (id) => {
        if (!window.confirm("Delete this patient review?")) return;
        try {
            const res = await fetch(`http://localhost:5000/api/reviews/${id}`, {
                method: "DELETE"
            });
            const data = await res.json();
            if (!res.ok || !data.success) {
                throw new Error(data.message || "Failed to delete review");
            }
            setReviews((prev) => prev.filter((r) => r._id !== id));
            setNotification("🗑️ Review deleted.");
        } catch (err) {
            setNotification(`❌ ${err.message}`);
        }
    };

    const fetchPatients = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/patient/all");
            const data = await res.json();
            if (data.success) setPatients(data.patients || []);
        } catch (err) { console.error(err); }
    };

    const fetchStaff = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/auth/staff");
            const data = await res.json();
            if (data.success) setStaffList(data.staff || []);
        } catch (err) { console.error(err); }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoginError("");
        setLoginLoading(true);
        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(loginData)
            });
            const data = await res.json();
            if (!res.ok || !data.success) throw new Error(data.message || "Invalid credentials");
            setUser(data.user);
            localStorage.setItem("spark_admin_user", JSON.stringify(data.user));
        } catch (err) {
            setLoginError(err.message);
        } finally {
            setLoginLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoginError("");
        if (registerData.password !== registerData.confirmPassword) {
            setLoginError("Passwords do not match.");
            return;
        }
        if (registerData.password.length < 6) {
            setLoginError("Password must be at least 6 characters.");
            return;
        }
        setLoginLoading(true);
        try {
            const res = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullName: registerData.fullName,
                    email: registerData.email,
                    password: registerData.password
                })
            });
            const data = await res.json();
            if (!res.ok || !data.success) throw new Error(data.message);
            setAuthSuccess(data.message || "✅ Admin registration request submitted! Your account is pending approval from an existing clinic administrator.");
            setAuthMode("login");
            setRegisterData({ fullName: "", email: "", password: "", confirmPassword: "" });
        } catch (err) {
            setLoginError(err.message);
        } finally {
            setLoginLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setLoginError("");
        if (resetData.newPassword !== resetData.confirmPassword) {
            setLoginError("Passwords do not match.");
            return;
        }
        if (resetData.newPassword.length < 6) {
            setLoginError("New password must be at least 6 characters.");
            return;
        }
        setLoginLoading(true);
        try {
            const res = await fetch("http://localhost:5000/api/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: resetData.email, newPassword: resetData.newPassword })
            });
            const data = await res.json();
            if (!res.ok || !data.success) throw new Error(data.message);
            setAuthSuccess("✅ Password reset successful! You can now log in.");
            setAuthMode("login");
            setResetData({ email: "", newPassword: "", confirmPassword: "" });
        } catch (err) {
            setLoginError(err.message);
        } finally {
            setLoginLoading(false);
        }
    };

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem("spark_admin_user");
    };

    const showToast = (msg) => {
        setNotification(msg);
        setTimeout(() => setNotification(""), 3500);
    };

    // ---- Appointment Handlers ----
    const handleStatusChange = async (id, newStatus) => {
        try {
            const res = await fetch(`http://localhost:5000/api/appointments/${id}/status`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus })
            });
            const data = await res.json();
            if (data.success) {
                setAppointments((prev) => prev.map((app) => app._id === id ? { ...app, status: newStatus } : app));
                showToast(`Status updated to ${newStatus}`);
            }
        } catch (err) { console.error(err); }
    };

    const handleDeleteAppointment = async (id) => {
        if (!window.confirm("Delete this appointment record?")) return;
        try {
            const res = await fetch(`http://localhost:5000/api/appointments/${id}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) {
                setAppointments((prev) => prev.filter((app) => app._id !== id));
                showToast("Appointment deleted");
            }
        } catch (err) { console.error(err); }
    };

    const handleDeleteMessage = async (id) => {
        if (!window.confirm("Delete this inquiry?")) return;
        try {
            const res = await fetch(`http://localhost:5000/api/messages/${id}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) {
                setMessages((prev) => prev.filter((msg) => msg._id !== id));
                showToast("Message deleted");
            }
        } catch (err) { console.error(err); }
    };

    // ---- Treatment Handlers ----
    const handleTreatmentSubmit = async (e) => {
        e.preventDefault();
        const url = editingTreatment
            ? `http://localhost:5000/api/treatments/${editingTreatment._id}`
            : "http://localhost:5000/api/treatments";
        const method = editingTreatment ? "PUT" : "POST";

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(treatmentForm)
            });
            const data = await res.json();
            if (data.success) {
                showToast(editingTreatment ? "Treatment updated!" : "Treatment added!");
                setTreatmentForm({ title: "", description: "", duration: "", iconName: "FaSpa", price: "", category: "Skin" });
                setEditingTreatment(null);
                setShowTreatmentForm(false);
                fetchTreatments();
            } else {
                alert(data.message);
            }
        } catch (err) { console.error(err); alert("Server error"); }
    };

    const handleEditTreatment = (treatment) => {
        setEditingTreatment(treatment);
        setTreatmentForm({
            title: treatment.title,
            description: treatment.description,
            duration: treatment.duration,
            iconName: treatment.iconName || "FaSpa",
            price: treatment.price || "",
            category: treatment.category || "Skin"
        });
        setShowTreatmentForm(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDeleteTreatment = async (id) => {
        if (!window.confirm("Delete this treatment?")) return;
        try {
            const res = await fetch(`http://localhost:5000/api/treatments/${id}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) {
                setTreatments((prev) => prev.filter((t) => t._id !== id));
                showToast("Treatment deleted");
            }
        } catch (err) { console.error(err); }
    };

    // ---- Gallery Handlers ----
    const handleGallerySubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5000/api/gallery", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(galleryForm)
            });
            const data = await res.json();
            if (data.success) {
                showToast("Photo added to gallery!");
                setGalleryForm({ src: "", alt: "", location: "", description: "", category: "Clinic" });
                setShowGalleryForm(false);
                fetchGallery();
            } else {
                alert(data.message);
            }
        } catch (err) { console.error(err); alert("Server error"); }
    };

    const handleDeleteGalleryItem = async (id) => {
        if (!window.confirm("Remove this photo from gallery?")) return;
        try {
            const res = await fetch(`http://localhost:5000/api/gallery/${id}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) {
                setGalleryItems((prev) => prev.filter((g) => g._id !== id));
                showToast("Photo removed from gallery");
            }
        } catch (err) { console.error(err); }
    };

    // ---- Patient Handlers (Block/Unblock & Delete) ----
    const handleToggleBlockPatient = async (patient) => {
        const actionText = patient.isBlocked ? "unblock" : "block";
        if (!window.confirm(`Are you sure you want to ${actionText} patient "${patient.name}"?`)) return;

        try {
            const res = await fetch(`http://localhost:5000/api/patient/${patient._id}/toggle-block`, {
                method: "PUT"
            });
            const data = await res.json();

            if (data.success) {
                setPatients((prev) =>
                    prev.map((p) => (p._id === patient._id ? { ...p, isBlocked: data.isBlocked } : p))
                );
                showToast(data.message);
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error(err);
            alert("Error updating patient status");
        }
    };

    const handleDeletePatient = async (id, name) => {
        if (!window.confirm(`Permanently delete account for "${name}"? This action cannot be undone.`)) return;

        try {
            const res = await fetch(`http://localhost:5000/api/patient/${id}`, {
                method: "DELETE"
            });
            const data = await res.json();

            if (data.success) {
                setPatients((prev) => prev.filter((p) => p._id !== id));
                showToast(`Patient ${name} deleted successfully`);
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error(err);
        }
    };

    // ---- Staff Admin Handlers ----
    const handleApproveAdmin = async (id, name) => {
        try {
            const res = await fetch(`http://localhost:5000/api/auth/staff/${id}/approve`, {
                method: "PUT"
            });
            const data = await res.json();
            if (data.success) {
                showToast(`Admin account for '${name}' approved!`);
                fetchStaff();
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleRevokeAdmin = async (id, name) => {
        if (!window.confirm(`Revoke administrator access for "${name}"?`)) return;
        try {
            const res = await fetch(`http://localhost:5000/api/auth/staff/${id}/revoke`, {
                method: "PUT"
            });
            const data = await res.json();
            if (data.success) {
                showToast(`Admin access revoked for '${name}'`);
                fetchStaff();
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteAdmin = async (id, name) => {
        if (!window.confirm(`Permanently delete admin account for "${name}"? This action cannot be undone.`)) return;
        try {
            const res = await fetch(`http://localhost:5000/api/auth/staff/${id}`, {
                method: "DELETE"
            });
            const data = await res.json();
            if (data.success) {
                showToast(`Admin account for '${name}' deleted`);
                fetchStaff();
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error(err);
        }
    };

    // Counts
    const totalCount = appointments.length;
    const pendingCount = appointments.filter((a) => a.status === "Pending").length;
    const confirmedCount = appointments.filter((a) => a.status === "Confirmed").length;
    const completedCount = appointments.filter((a) => a.status === "Completed").length;
    const blockedPatientsCount = patients.filter((p) => p.isBlocked).length;
    const pendingStaffCount = staffList.filter((s) => !s.isApproved).length;
    const activeStaffCount = staffList.filter((s) => s.isApproved).length;

    const filteredAppointments = appointments.filter((app) => {
        const q = searchQuery.toLowerCase();
        return (
            app.name?.toLowerCase().includes(q) ||
            app.phone?.toLowerCase().includes(q) ||
            app.email?.toLowerCase().includes(q) ||
            app.treatment?.toLowerCase().includes(q) ||
            app.status?.toLowerCase().includes(q)
        );
    });

    const filteredPatients = patients.filter((p) => {
        const q = patientSearchQuery.toLowerCase();
        return (
            p.name?.toLowerCase().includes(q) ||
            p.email?.toLowerCase().includes(q) ||
            p.phone?.toLowerCase().includes(q) ||
            (p.isBlocked ? "blocked suspended" : "active").includes(q)
        );
    });

    // ---- Auth Screen (Login / Register / Reset Password) ----
    if (!user) {
        return (
            <FadeIn>
                <div className="admin-login-wrapper">
                    <div className="admin-login-box">
                        <div className="login-icon"><FaUserMd size={40} color="#0F4C81" /></div>

                        {/* Mode Tabs */}
                        <div className="auth-mode-tabs">
                            <button className={authMode === "login" ? "auth-tab-active" : ""} onClick={() => { setAuthMode("login"); setLoginError(""); setAuthSuccess(""); }}>
                                Sign In
                            </button>
                            <button className={authMode === "register" ? "auth-tab-active" : ""} onClick={() => { setAuthMode("register"); setLoginError(""); setAuthSuccess(""); }}>
                                Create Account
                            </button>
                            <button className={authMode === "reset" ? "auth-tab-active" : ""} onClick={() => { setAuthMode("reset"); setLoginError(""); setAuthSuccess(""); }}>
                                Forgot Password
                            </button>
                        </div>

                        {authSuccess && <div className="admin-alert-success">{authSuccess}</div>}
                        {loginError && <div className="admin-alert-error">{loginError}</div>}

                        {/* ── LOGIN FORM ── */}
                        {authMode === "login" && (
                            <>
                                <h2>Staff & Doctor Portal</h2>
                                <p>Sign in to manage appointments and clinic records.</p>
                                <form onSubmit={handleLogin}>
                                    <div className="form-field">
                                        <label>Email / Username</label>
                                        <input type="text" placeholder="admin@sparkskinclinic.com" value={loginData.username} onChange={(e) => setLoginData({ ...loginData, username: e.target.value })} required />
                                    </div>
                                    <div className="form-field">
                                        <label>Password</label>
                                        <input type="password" placeholder="••••••••" value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} required />
                                    </div>
                                    <button type="submit" className="btn-admin-login" disabled={loginLoading}>
                                        {loginLoading ? "Signing In..." : "Sign In to Portal"}
                                    </button>
                                </form>
                            </>
                        )}

                        {/* ── REGISTER FORM ── */}
                        {authMode === "register" && (
                            <>
                                <h2>Create Admin Account</h2>
                                <p>Register a new staff or doctor account for the portal.</p>
                                <form onSubmit={handleRegister}>
                                    <div className="form-field">
                                        <label>Full Name *</label>
                                        <input type="text" placeholder="Dr. Full Name" value={registerData.fullName} onChange={(e) => setRegisterData({ ...registerData, fullName: e.target.value })} required />
                                    </div>
                                    <div className="form-field">
                                        <label>Email Address *</label>
                                        <input type="email" placeholder="doctor@sparkskinclinic.com" value={registerData.email} onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })} required />
                                    </div>
                                    <div className="form-field">
                                        <label>Password * (min. 6 characters)</label>
                                        <input type="password" placeholder="Create a strong password" value={registerData.password} onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })} required />
                                    </div>
                                    <div className="form-field">
                                        <label>Confirm Password *</label>
                                        <input type="password" placeholder="Re-enter your password" value={registerData.confirmPassword} onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })} required />
                                    </div>
                                    <button type="submit" className="btn-admin-login" disabled={loginLoading}>
                                        {loginLoading ? "Creating Account..." : "Create Admin Account"}
                                    </button>
                                </form>
                            </>
                        )}

                        {/* ── RESET PASSWORD FORM ── */}
                        {authMode === "reset" && (
                            <>
                                <h2>Reset Your Password</h2>
                                <p>Enter your registered email to set a new password.</p>
                                <form onSubmit={handleResetPassword}>
                                    <div className="form-field">
                                        <label>Registered Email Address *</label>
                                        <input type="email" placeholder="your-email@sparkskinclinic.com" value={resetData.email} onChange={(e) => setResetData({ ...resetData, email: e.target.value })} required />
                                    </div>
                                    <div className="form-field">
                                        <label>New Password * (min. 6 characters)</label>
                                        <input type="password" placeholder="Enter new password" value={resetData.newPassword} onChange={(e) => setResetData({ ...resetData, newPassword: e.target.value })} required />
                                    </div>
                                    <div className="form-field">
                                        <label>Confirm New Password *</label>
                                        <input type="password" placeholder="Re-enter new password" value={resetData.confirmPassword} onChange={(e) => setResetData({ ...resetData, confirmPassword: e.target.value })} required />
                                    </div>
                                    <button type="submit" className="btn-admin-login" disabled={loginLoading}>
                                        {loginLoading ? "Resetting..." : "Reset Password"}
                                    </button>
                                </form>
                                <p style={{ fontSize: "13px", color: "#64748B", marginTop: "14px" }}>
                                    ⚠️ Note: Only accounts registered via "Create Account" can be reset here. The demo admin account cannot be changed this way.
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </FadeIn>
        );
    }

    // ---- Dashboard ----
    return (
        <FadeIn>
            <div className="admin-dashboard-container">
                <div className="admin-header-row">
                    <div>
                        <h1>Clinic Management Dashboard</h1>
                        <p>Logged in as: <strong>{user.fullName}</strong> ({user.email})</p>
                    </div>
                    <button className="btn-logout" onClick={handleLogout}>
                        <FaSignOutAlt /> Sign Out
                    </button>
                </div>

                {notification && <div className="admin-toast">{notification}</div>}

                {/* KPI Cards */}
                <div className="admin-kpi-grid">
                    <div className="kpi-card blue">
                        <div className="kpi-icon"><FaCalendarCheck /></div>
                        <div><h4>Total Bookings</h4><h2>{totalCount}</h2></div>
                    </div>
                    <div className="kpi-card yellow">
                        <div className="kpi-icon"><FaHourglassHalf /></div>
                        <div><h4>Pending</h4><h2>{pendingCount}</h2></div>
                    </div>
                    <div className="kpi-card green">
                        <div className="kpi-icon"><FaCheckCircle /></div>
                        <div><h4>Confirmed</h4><h2>{confirmedCount}</h2></div>
                    </div>
                    <div className="kpi-card teal" style={{ background: "#F0FDF4" }}>
                        <div className="kpi-icon" style={{ background: "#DCFCE7", color: "#15803D" }}><FaCheckCircle /></div>
                        <div><h4>Completed</h4><h2>{completedCount}</h2></div>
                    </div>
                    <div className="kpi-card blue" style={{ background: "#F8FAFC" }}>
                        <div className="kpi-icon" style={{ background: "#E0F2FE", color: "#0F4C81" }}><FaUsers /></div>
                        <div><h4>Patients</h4><h2>{patients.length} {blockedPatientsCount > 0 && <small style={{ fontSize: "12px", color: "#DC2626" }}>({blockedPatientsCount} blocked)</small>}</h2></div>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="admin-tabs">
                    <button className={activeTab === "appointments" ? "tab-active" : ""} onClick={() => setActiveTab("appointments")}>
                        <FaListAlt /> Appointments ({appointments.length})
                    </button>
                    <button className={activeTab === "patients" ? "tab-active" : ""} onClick={() => setActiveTab("patients")}>
                        <FaUsers /> Patients ({patients.length})
                    </button>
                    <button className={activeTab === "treatments" ? "tab-active" : ""} onClick={() => setActiveTab("treatments")}>
                        <FaPills /> Treatments ({treatments.length})
                    </button>
                    <button className={activeTab === "gallery" ? "tab-active" : ""} onClick={() => setActiveTab("gallery")}>
                        <FaImages /> Gallery ({galleryItems.length})
                    </button>
                    <button className={activeTab === "reviews" ? "tab-active" : ""} onClick={() => setActiveTab("reviews")}>
                        <FaComments /> Reviews ({reviews.length})
                    </button>
                    <button className={activeTab === "staff" ? "tab-active" : ""} onClick={() => setActiveTab("staff")}>
                        <FaUserShield /> Staff Admins ({staffList.length})
                        {pendingStaffCount > 0 && (
                            <span className="badge-pending-count">{pendingStaffCount} pending</span>
                        )}
                    </button>
                </div>

                {/* ---- APPOINTMENTS TAB ---- */}
                {activeTab === "appointments" && (
                    <div className="admin-panel-card">
                        <div className="panel-toolbar">
                            <h3>Patient Appointments</h3>
                            <div className="table-search">
                                <FaSearch />
                                <input type="text" placeholder="Search by name, phone, treatment, status..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                            </div>
                        </div>
                        <div className="table-responsive">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Ref ID</th><th>Patient Name</th><th>Contact</th>
                                        <th>Treatment</th><th>Date</th><th>Notes</th>
                                        <th>Status</th><th>Update</th><th>Del</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredAppointments.length > 0 ? filteredAppointments.map((app) => (
                                        <tr key={app._id}>
                                            <td><strong>#SSC-{app._id.slice(-4).toUpperCase()}</strong></td>
                                            <td><strong>{app.name}</strong></td>
                                            <td>
                                                <div style={{ fontSize: "13px", color: "#475569" }}>{app.email}</div>
                                                <div style={{ fontSize: "13px", fontWeight: "500" }}>{app.phone}</div>
                                            </td>
                                            <td>{app.treatment}</td>
                                            <td><strong>{app.date}</strong></td>
                                            <td><span title={app.message} className="table-notes-truncate">{app.message || <em style={{ color: "#94A3B8" }}>None</em>}</span></td>
                                            <td><span className={`badge badge-${app.status?.toLowerCase()}`}>{app.status}</span></td>
                                            <td>
                                                <select className="status-dropdown-select" value={app.status} onChange={(e) => handleStatusChange(app._id, e.target.value)}>
                                                    <option value="Pending">Pending</option>
                                                    <option value="Confirmed">Confirmed</option>
                                                    <option value="Completed">Completed</option>
                                                    <option value="Cancelled">Cancelled</option>
                                                </select>
                                            </td>
                                            <td>
                                                <button className="btn-action-delete" onClick={() => handleDeleteAppointment(app._id)} title="Delete"><FaTrashAlt /></button>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="9" style={{ textAlign: "center", padding: "40px 0", color: "#64748B" }}>No appointment records found.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ---- PATIENTS TAB ---- */}
                {activeTab === "patients" && (
                    <div className="admin-panel-card">
                        <div className="panel-toolbar">
                            <div>
                                <h3>Registered Patients & Accounts</h3>
                                <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#64748B" }}>
                                    Manage registered patients. Blocked patients are prevented from logging in and booking appointments.
                                </p>
                            </div>
                            <div className="table-search">
                                <FaSearch />
                                <input
                                    type="text"
                                    placeholder="Search by patient name, email, phone, or status..."
                                    value={patientSearchQuery}
                                    onChange={(e) => setPatientSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="table-responsive">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Patient</th>
                                        <th>Contact Info</th>
                                        <th>Appointments</th>
                                        <th>Joined Date</th>
                                        <th>Status</th>
                                        <th>Block / Unblock</th>
                                        <th>Del</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredPatients.length > 0 ? (
                                        filteredPatients.map((patient, i) => (
                                            <tr key={patient._id} style={{ background: patient.isBlocked ? "#FEF2F2" : "transparent" }}>
                                                <td>{i + 1}</td>
                                                <td>
                                                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                                        <div style={{
                                                            width: "36px",
                                                            height: "36px",
                                                            borderRadius: "50%",
                                                            background: patient.isBlocked ? "#FEE2E2" : "#E0F2FE",
                                                            color: patient.isBlocked ? "#DC2626" : "#0F4C81",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            fontWeight: "700"
                                                        }}>
                                                            {patient.isBlocked ? <FaUserSlash /> : patient.name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <strong>{patient.name}</strong>
                                                            {patient.isBlocked && <span style={{ display: "block", fontSize: "11px", color: "#DC2626", fontWeight: "600" }}>Account Blocked</span>}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div style={{ fontSize: "13.5px" }}>{patient.email}</div>
                                                    <div style={{ fontSize: "12.5px", color: "#64748B" }}>{patient.phone}</div>
                                                </td>
                                                <td>
                                                    <span style={{
                                                        background: "#F1F5F9",
                                                        padding: "4px 10px",
                                                        borderRadius: "12px",
                                                        fontSize: "12.5px",
                                                        fontWeight: "600",
                                                        color: "#334155"
                                                    }}>
                                                        {patient.appointmentCount || 0} booking(s)
                                                    </span>
                                                </td>
                                                <td>
                                                    {patient.createdAt
                                                        ? new Date(patient.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
                                                        : "N/A"}
                                                </td>
                                                <td>
                                                    {patient.isBlocked ? (
                                                        <span className="badge badge-cancelled" style={{ background: "#FEE2E2", color: "#DC2626" }}>
                                                            <FaBan style={{ marginRight: "4px" }} /> Blocked
                                                        </span>
                                                    ) : (
                                                        <span className="badge badge-completed">
                                                            <FaCheck style={{ marginRight: "4px" }} /> Active
                                                        </span>
                                                    )}
                                                </td>
                                                <td>
                                                    {patient.isBlocked ? (
                                                        <button
                                                            type="button"
                                                            className="btn-unblock-patient"
                                                            onClick={() => handleToggleBlockPatient(patient)}
                                                            title="Unblock Patient"
                                                        >
                                                            <FaCheck /> Unblock
                                                        </button>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            className="btn-block-patient"
                                                            onClick={() => handleToggleBlockPatient(patient)}
                                                            title="Block Patient"
                                                        >
                                                            <FaBan /> Block
                                                        </button>
                                                    )}
                                                </td>
                                                <td>
                                                    <button
                                                        type="button"
                                                        className="btn-action-delete"
                                                        onClick={() => handleDeletePatient(patient._id, patient.name)}
                                                        title="Delete Patient Account"
                                                    >
                                                        <FaTrashAlt />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="8" style={{ textAlign: "center", padding: "40px 0", color: "#64748B" }}>
                                                No registered patients found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ---- REVIEWS TAB (ADMIN ONLY) ---- */}
                {activeTab === "reviews" && (
                    <div className="admin-panel-card">
                        <div className="panel-toolbar">
                            <h3>Manage Patient Reviews</h3>
                            <button
                                className="btn-add-new"
                                onClick={() => {
                                    setShowReviewForm(!showReviewForm);
                                    setReviewForm({ name: "", treatment: "", review: "", rating: 5 });
                                }}
                            >
                                {showReviewForm ? <><FaTimes /> Cancel</> : <><FaPlus /> Add Review</>}
                            </button>
                        </div>

                        {showReviewForm && (
                            <form className="admin-inline-form" onSubmit={handleReviewSubmit}>
                                <h4>➕ Add Patient Review</h4>
                                <div className="form-grid-2">
                                    <div className="form-field">
                                        <label>Patient Name *</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Priya Sharma"
                                            value={reviewForm.name}
                                            onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-field">
                                        <label>Treatment *</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Acne Treatment"
                                            value={reviewForm.treatment}
                                            onChange={(e) => setReviewForm({ ...reviewForm, treatment: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-field">
                                        <label>Rating</label>
                                        <select
                                            value={reviewForm.rating}
                                            onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                                        >
                                            <option value={5}>5 Stars</option>
                                            <option value={4}>4 Stars</option>
                                            <option value={3}>3 Stars</option>
                                            <option value={2}>2 Stars</option>
                                            <option value={1}>1 Star</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-field">
                                    <label>Review Message *</label>
                                    <textarea
                                        rows="3"
                                        placeholder="Write the patient's review..."
                                        value={reviewForm.review}
                                        onChange={(e) => setReviewForm({ ...reviewForm, review: e.target.value })}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn-form-submit">
                                    Publish Review to Homepage
                                </button>
                            </form>
                        )}

                        <div className="table-responsive">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Patient</th>
                                        <th>Treatment</th>
                                        <th>Rating</th>
                                        <th>Review</th>
                                        <th>Del</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reviews.length > 0 ? reviews.map((r, i) => (
                                        <tr key={r._id}>
                                            <td>{i + 1}</td>
                                            <td><strong>{r.name}</strong></td>
                                            <td><span className="category-badge">{r.treatment}</span></td>
                                            <td>{"★".repeat(r.rating || 5)}</td>
                                            <td style={{ maxWidth: "340px", fontSize: "13.5px", color: "#475569" }}>
                                                "{r.review}"
                                            </td>
                                            <td>
                                                <button
                                                    className="btn-action-delete"
                                                    onClick={() => handleDeleteReview(r._id)}
                                                    title="Delete Review"
                                                >
                                                    <FaTrashAlt />
                                                </button>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="6" style={{ textAlign: "center", padding: "40px 0", color: "#64748B" }}>
                                                No patient reviews added yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ---- TREATMENTS TAB ---- */}
                {activeTab === "treatments" && (
                    <div className="admin-panel-card">
                        <div className="panel-toolbar">
                            <h3>Manage Treatments</h3>
                            <button className="btn-add-new" onClick={() => { setShowTreatmentForm(!showTreatmentForm); setEditingTreatment(null); setTreatmentForm({ title: "", description: "", duration: "", iconName: "FaSpa", price: "", category: "Skin" }); }}>
                                {showTreatmentForm ? <><FaTimes /> Cancel</> : <><FaPlus /> Add Treatment</>}
                            </button>
                        </div>

                        {showTreatmentForm && (
                            <form className="admin-inline-form" onSubmit={handleTreatmentSubmit}>
                                <h4>{editingTreatment ? "✏️ Edit Treatment" : "➕ Add New Treatment"}</h4>
                                <div className="form-grid-2">
                                    <div className="form-field">
                                        <label>Treatment Title *</label>
                                        <input type="text" placeholder="e.g. Acne Treatment" value={treatmentForm.title} onChange={(e) => setTreatmentForm({ ...treatmentForm, title: e.target.value })} required />
                                    </div>
                                    <div className="form-field">
                                        <label>Category</label>
                                        <select value={treatmentForm.category} onChange={(e) => setTreatmentForm({ ...treatmentForm, category: e.target.value })}>
                                            <option value="Skin">Skin</option>
                                            <option value="Hair">Hair</option>
                                            <option value="Laser">Laser</option>
                                            <option value="Facial">Facial</option>
                                        </select>
                                    </div>
                                    <div className="form-field">
                                        <label>Icon</label>
                                        <select value={treatmentForm.iconName} onChange={(e) => setTreatmentForm({ ...treatmentForm, iconName: e.target.value })}>
                                            {ICON_OPTIONS.map((icon) => (
                                                <option key={icon} value={icon}>{icon}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="form-field">
                                    <label>Description *</label>
                                    <textarea rows="3" placeholder="Describe this treatment..." value={treatmentForm.description} onChange={(e) => setTreatmentForm({ ...treatmentForm, description: e.target.value })} required />
                                </div>
                                <button type="submit" className="btn-form-submit">
                                    {editingTreatment ? "Save Changes" : "Add Treatment"}
                                </button>
                            </form>
                        )}

                        <div className="table-responsive">
                            <table className="admin-table">
                                <thead>
                                    <tr><th>#</th><th>Title</th><th>Category</th><th>Description</th><th>Edit</th><th>Del</th></tr>
                                </thead>
                                <tbody>
                                    {treatments.length > 0 ? treatments.map((t, i) => (
                                        <tr key={t._id}>
                                            <td>{i + 1}</td>
                                            <td><strong>{t.title}</strong><br /><small style={{ color: "#94A3B8" }}>{t.iconName}</small></td>
                                            <td><span className="category-badge">{t.category}</span></td>
                                            <td style={{ maxWidth: "240px", fontSize: "13px", color: "#475569" }}>{t.description}</td>
                                            <td>
                                                <button className="btn-action-edit" onClick={() => handleEditTreatment(t)} title="Edit"><FaEdit /></button>
                                            </td>
                                            <td>
                                                <button className="btn-action-delete" onClick={() => handleDeleteTreatment(t._id)} title="Delete"><FaTrashAlt /></button>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="6" style={{ textAlign: "center", padding: "40px 0", color: "#64748B" }}>No treatments found.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ---- GALLERY TAB ---- */}
                {activeTab === "gallery" && (
                    <div className="admin-panel-card">
                        <div className="panel-toolbar">
                            <h3>Manage Gallery Photos</h3>
                            <button className="btn-add-new" onClick={() => setShowGalleryForm(!showGalleryForm)}>
                                {showGalleryForm ? <><FaTimes /> Cancel</> : <><FaPlus /> Add Photo</>}
                            </button>
                        </div>

                        {showGalleryForm && (
                            <form className="admin-inline-form" onSubmit={handleGallerySubmit}>
                                <h4>➕ Add New Gallery Photo</h4>
                                <div className="form-grid-2">
                                    <div className="form-field">
                                        <label>Image URL * (Unsplash, any public image)</label>
                                        <input type="url" placeholder="https://images.unsplash.com/photo-..." value={galleryForm.src} onChange={(e) => setGalleryForm({ ...galleryForm, src: e.target.value })} required />
                                    </div>
                                    <div className="form-field">
                                        <label>Caption / Location *</label>
                                        <input type="text" placeholder="e.g. Laser Treatment Room" value={galleryForm.location} onChange={(e) => setGalleryForm({ ...galleryForm, location: e.target.value })} required />
                                    </div>
                                    <div className="form-field">
                                        <label>Alt Text (for accessibility) *</label>
                                        <input type="text" placeholder="Short image description" value={galleryForm.alt} onChange={(e) => setGalleryForm({ ...galleryForm, alt: e.target.value })} required />
                                    </div>
                                    <div className="form-field">
                                        <label>Category</label>
                                        <select value={galleryForm.category} onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}>
                                            <option value="Clinic">Clinic</option>
                                            <option value="Treatments">Treatments</option>
                                            <option value="Equipment">Equipment</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-field">
                                    <label>Description (Optional)</label>
                                    <input type="text" placeholder="Brief description of the photo" value={galleryForm.description} onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })} />
                                </div>

                                {galleryForm.src && (
                                    <div className="gallery-preview-box">
                                        <strong>Preview:</strong>
                                        <img src={galleryForm.src} alt="Preview" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200x140?text=Invalid+URL"; }} />
                                    </div>
                                )}

                                <button type="submit" className="btn-form-submit">Add to Gallery</button>
                            </form>
                        )}

                        <div className="gallery-admin-grid">
                            {galleryItems.length > 0 ? galleryItems.map((item) => (
                                <div key={item._id} className="gallery-admin-card">
                                    <img
                                        src={item.src}
                                        alt={item.alt}
                                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200x140?text=Image"; }}
                                    />
                                    <div className="gallery-admin-info">
                                        <strong>{item.location}</strong>
                                        <span className="category-badge">{item.category}</span>
                                        <p>{item.description}</p>
                                        <button className="btn-action-delete" onClick={() => handleDeleteGalleryItem(item._id)} title="Remove from Gallery">
                                            <FaTrashAlt /> Remove
                                        </button>
                                    </div>
                                </div>
                            )) : (
                                <p style={{ color: "#64748B", gridColumn: "1/-1", textAlign: "center", padding: "40px 0" }}>No gallery photos yet.</p>
                            )}
                        </div>
                    </div>
                )}

                {/* ---- STAFF ADMINS TAB ---- */}
                {activeTab === "staff" && (
                    <>
                        {/* 1. Pending Requests */}
                        <div className="admin-panel-card" style={{ marginBottom: "30px" }}>
                            <div className="panel-toolbar">
                                <div>
                                    <h3>Pending Admin Registration Requests ({staffList.filter((s) => !s.isApproved).length})</h3>
                                    <p style={{ margin: "4px 0 0", fontSize: "13.5px", color: "#64748B" }}>
                                        Review and grant permissions to new staff or doctor admin registration requests.
                                    </p>
                                </div>
                            </div>

                            {staffList.filter((s) => !s.isApproved).length > 0 ? (
                                <div className="table-responsive">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>Full Name & Username</th>
                                                <th>Email Address</th>
                                                <th>Request Date</th>
                                                <th>Status</th>
                                                <th>Approve / Reject</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {staffList.filter((s) => !s.isApproved).map((pAdm, idx) => (
                                                <tr key={pAdm._id} style={{ background: "#FFFBEB" }}>
                                                    <td>{idx + 1}</td>
                                                    <td>
                                                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                                            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#FEF3C7", color: "#D97706", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700" }}>
                                                                <FaClock />
                                                            </div>
                                                            <div>
                                                                <strong>{pAdm.fullName}</strong>
                                                                <small style={{ display: "block", color: "#64748B" }}>@{pAdm.username}</small>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td><strong>{pAdm.email}</strong></td>
                                                    <td>{new Date(pAdm.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</td>
                                                    <td>
                                                        <span className="badge badge-pending">
                                                            <FaHourglassHalf /> Pending Approval
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                                                            <button className="btn-approve-admin" onClick={() => handleApproveAdmin(pAdm._id, pAdm.fullName)}>
                                                                <FaCheck /> Approve
                                                            </button>
                                                            <button className="btn-action-delete" onClick={() => handleDeleteAdmin(pAdm._id, pAdm.fullName)} title="Reject / Delete">
                                                                <FaTrashAlt /> Reject
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div style={{ textAlign: "center", padding: "30px 20px", background: "#F8FAFC", borderRadius: "12px", border: "1px dashed #CBD5E1" }}>
                                    <FaCheckCircle size={36} color="#16A34A" style={{ marginBottom: "8px" }} />
                                    <h4 style={{ margin: "0 0 4px", color: "#1E293B" }}>No Pending Requests</h4>
                                    <p style={{ margin: "0", color: "#64748B", fontSize: "13.5px" }}>All admin registration requests have been reviewed and approved.</p>
                                </div>
                            )}
                        </div>

                        {/* 2. Active Staff Admins */}
                        <div className="admin-panel-card">
                            <div className="panel-toolbar">
                                <div>
                                    <h3>Active Staff & Doctor Admins ({staffList.filter((s) => s.isApproved).length})</h3>
                                    <p style={{ margin: "4px 0 0", fontSize: "13.5px", color: "#64748B" }}>
                                        List of all verified administrators with active access to the clinic management dashboard.
                                    </p>
                                </div>
                            </div>

                            <div className="table-responsive">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Admin Name & Username</th>
                                            <th>Email Address</th>
                                            <th>Role / Status</th>
                                            <th>Joined Date</th>
                                            <th>Manage Access</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {staffList.filter((s) => s.isApproved).map((aAdm, idx) => {
                                            const isRoot = aAdm.email === "admin@sparkskinclinic.com" || aAdm.username === "admin";
                                            return (
                                                <tr key={aAdm._id}>
                                                    <td>{idx + 1}</td>
                                                    <td>
                                                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                                            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#E0F2FE", color: "#0F4C81", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700" }}>
                                                                <FaUserShield />
                                                            </div>
                                                            <div>
                                                                <strong>{aAdm.fullName}</strong>
                                                                <small style={{ display: "block", color: "#64748B" }}>@{aAdm.username}</small>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>{aAdm.email}</td>
                                                    <td>
                                                        {isRoot ? (
                                                            <span className="badge" style={{ background: "#E0E7FF", color: "#4338CA" }}>
                                                                <FaCrown /> Primary Super Admin
                                                            </span>
                                                        ) : (
                                                            <span className="badge badge-completed">
                                                                <FaCheck /> Active Administrator
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td>{new Date(aAdm.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
                                                    <td>
                                                        {isRoot ? (
                                                            <span style={{ fontSize: "13px", color: "#64748B", fontWeight: 500 }}>
                                                                <FaLock /> Protected
                                                            </span>
                                                        ) : (
                                                            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                                                                <button className="btn-revoke-admin" onClick={() => handleRevokeAdmin(aAdm._id, aAdm.fullName)}>
                                                                    <FaBan /> Revoke
                                                                </button>
                                                                <button className="btn-action-delete" onClick={() => handleDeleteAdmin(aAdm._id, aAdm.fullName)} title="Delete">
                                                                    <FaTrashAlt />
                                                                </button>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </FadeIn>
    );
}

export default Admin;
