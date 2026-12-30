import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaTimes,
    FaUser,
    FaEnvelope,
    FaCalendarAlt,
    FaCloudUploadAlt,
    FaCheckCircle,
    FaLock,
    FaWhatsapp,
    FaShieldAlt
} from "react-icons/fa";
import doctor from "../../../data/doctor";
import treatments from "../../../data/treatments";
import "./ConsultationModal.css";

const TIME_SLOTS = [
    "10:00 - 11:00",
    "11:30 - 12:30",
    "16:00 - 17:00",
    "18:30 - 19:30"
];

function buildNextSevenDays() {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        const iso = d.toISOString().split("T")[0];
        const dayShort = i === 0 ? "TODAY" : d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
        const dateNum = d.getDate();
        const monthShort = d.toLocaleDateString("en-US", { month: "short" });
        const fullLabel = d.toLocaleDateString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
        const isClosed = d.getDay() === 0 || d.getDay() === 3;
        days.push({
            iso,
            dayShort,
            dateNum,
            monthShort,
            fullLabel,
            isClosed
        });
    }
    return days;
}

function ConsultationModal({ isOpen, onClose, initialTreatment = "" }) {
    const dialogRef = useRef(null);
    const navigate = useNavigate();
    const days = buildNextSevenDays();

    const [patientUser, setPatientUser] = useState(null);
    const [visitType, setVisitType] = useState("first");
    const [selectedDay, setSelectedDay] = useState(days.find((d) => !d.isClosed) || days[0]);
    const [selectedSlot] = useState(TIME_SLOTS[0]);
    const [category, setCategory] = useState("Dermatology");
    const [concern, setConcern] = useState(initialTreatment || "");
    const [phone, setPhone] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [notes, setNotes] = useState("");
    const [photos, setPhotos] = useState([]);
    const [, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState({ type: "", text: "", refId: "" });

    useEffect(() => {
        const saved = localStorage.getItem("spark_patient_user");
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setPatientUser(parsed);
                setName((prev) => prev || parsed.name || "");
                setEmail((prev) => prev || parsed.email || "");
                setPhone((prev) => prev || parsed.phone || "");
            } catch {
                setPatientUser(null);
            }
        }
    }, [isOpen]);

    useEffect(() => {
        if (initialTreatment) {
            setConcern(initialTreatment);
            const matched = treatments.find(
                (t) => t.title.toLowerCase() === initialTreatment.toLowerCase()
            );
            if (matched) setCategory(matched.category);
        }
    }, [initialTreatment]);

    // Sync React isOpen with native <dialog> showModal() / close()
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) {
            dialog.showModal();
            setFeedback({ type: "", text: "", refId: "" });
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    // Light-dismiss fallback when closedby="any" is unsupported
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        let pressedOutside = false;
        const isOutside = (e) => {
            const rect = dialog.getBoundingClientRect();
            return (
                e.clientX < rect.left ||
                e.clientX > rect.right ||
                e.clientY < rect.top ||
                e.clientY > rect.bottom
            );
        };

        const handlePointerDown = (e) => {
            pressedOutside = isOutside(e);
        };
        const handlePointerUp = (e) => {
            if (pressedOutside && isOutside(e)) {
                onClose();
            }
            pressedOutside = false;
        };
        const handleCancel = (e) => {
            e.preventDefault();
            onClose();
        };

        dialog.addEventListener("pointerdown", handlePointerDown);
        dialog.addEventListener("pointerup", handlePointerUp);
        dialog.addEventListener("cancel", handleCancel);

        return () => {
            dialog.removeEventListener("pointerdown", handlePointerDown);
            dialog.removeEventListener("pointerup", handlePointerUp);
            dialog.removeEventListener("cancel", handleCancel);
        };
    }, [onClose]);

    const categoryConcerns = treatments.filter((t) => t.category === category);

    const handlePhotoChange = (e) => {
        const files = Array.from(e.target.files || []).slice(0, 15);
        setPhotos(files.map((f) => f.name));
    };

    const handleBookingSubmit = async (e) => {
        e.preventDefault();
        const chosenTreatment = concern || categoryConcerns[0]?.title || "Dermatology Consultation";

        // If patient isn't signed in, route seamlessly to /appointment with prefilled treatment/date
        if (!patientUser) {
            onClose();
            navigate(
                `/appointment?treatment=${encodeURIComponent(chosenTreatment)}&date=${encodeURIComponent(
                    selectedDay.iso
                )}`
            );
            return;
        }

        setSubmitting(true);
        setFeedback({ type: "", text: "", refId: "" });

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/appointments`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userId: patientUser.id || null,
                    name: name || patientUser.name,
                    email: email || patientUser.email,
                    phone: phone || patientUser.phone,
                    treatment: chosenTreatment,
                    date: selectedDay.iso,
                    message: `[${visitType === "first" ? "First Visit" : "Returning"} | Slot: ${selectedSlot}] ${notes}`.trim()
                })
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Unable to confirm consultation.");
            }

            const refCode = data.appointment?._id
                ? `#SSC-${data.appointment._id.slice(-4).toUpperCase()}`
                : "Confirmed";

            setFeedback({
                type: "success",
                text: "Your consultation is booked! View status anytime in My Appointments.",
                refId: refCode
            });
        } catch (err) {
            setFeedback({
                type: "error",
                text: err.message || "Booking failed. Please try on the Appointment page.",
                refId: ""
            });
        } finally {
            setSubmitting(false);
        }
    };

    const whatsappHref = `https://wa.me/919879875868?text=${encodeURIComponent(
        `Hello Spark Skin Clinic, I would like to book a ${concern || category} consultation on ${selectedDay.iso}. Name: ${name || "Patient"}`
    )}`;

    return (
        <dialog
            ref={dialogRef}
            className="consult-modal"
            aria-labelledby="consult-modal-title"
            closedby="any"
        >
            <div className="consult-modal-header">
                <div className="consult-header-left">
                    <div className="consult-header-badge-icon" aria-hidden="true">
                        <FaShieldAlt />
                    </div>
                    <div>
                        <div className="consult-title-row">
                            <h1 id="consult-modal-title">Start Skin Consultation</h1>
                            <span className="consult-doctor-pill">{doctor.name.toUpperCase()}</span>
                        </div>
                        <p>Share your details, pick a preferred slot, and confirm your consultation.</p>
                    </div>
                </div>

                <button
                    type="button"
                    className="consult-close-btn"
                    aria-label="Close consultation dialog"
                    onClick={onClose}
                >
                    <FaTimes />
                </button>
            </div>

            <form className="consult-modal-body" onSubmit={handleBookingSubmit}>
                {/* Left Column: Patient & Concern Details */}
                <div className="consult-col-left">
                    <div className="consult-field-group">
                        <span className="consult-label">PERSONAL INFO</span>
                        <div className="consult-grid-2">
                            <div className="consult-input-wrap">
                                <span className="consult-prefix">+91</span>
                                <input
                                    type="tel"
                                    placeholder="Mobile Number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                    autoFocus
                                />
                            </div>
                            <div className="consult-input-wrap">
                                <FaUser className="consult-input-icon" />
                                <input
                                    type="text"
                                    placeholder="Patient Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="consult-input-wrap" style={{ marginTop: "10px" }}>
                            <FaEnvelope className="consult-input-icon" />
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="consult-field-group">
                        <span className="consult-label">HAVE YOU VISITED US BEFORE?</span>
                        <div className="consult-toggle-row">
                            <button
                                type="button"
                                className={`consult-visit-pill ${visitType === "first" ? "active" : ""}`}
                                onClick={() => setVisitType("first")}
                            >
                                <FaCheckCircle size={13} /> First Visit
                            </button>
                            <button
                                type="button"
                                className={`consult-visit-pill ${visitType === "returning" ? "active" : ""}`}
                                onClick={() => setVisitType("returning")}
                            >
                                Returning Patient
                            </button>
                        </div>
                    </div>

                    <div className="consult-field-group">
                        <label className="consult-label" htmlFor="modal-concern">
                            SELECT CONCERN *
                        </label>
                        <select
                            id="modal-concern"
                            className="consult-select"
                            value={concern}
                            onChange={(e) => setConcern(e.target.value)}
                            required
                        >
                            <option value="">Select Treatment</option>
                            {treatments.map((item) => (
                                <option key={item.id} value={item.title}>
                                    {item.title}
                                </option>
                            ))}
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="consult-field-group">
                        <label className="consult-label" htmlFor="modal-notes">
                            DESCRIBE YOUR CONCERN
                        </label>
                        <textarea
                            id="modal-notes"
                            className="consult-textarea"
                            rows="2"
                            placeholder="Briefly describe symptoms, duration, or treatment goals..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>

                    <div className="consult-field-group">
                        <span className="consult-label">UPLOAD SKIN PHOTOS (Optional)</span>
                        <label className="consult-dropzone">
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handlePhotoChange}
                                className="visually-hidden"
                            />
                            <FaCloudUploadAlt size={22} className="dropzone-icon" />
                            <span className="dropzone-title">
                                {photos.length > 0
                                    ? `${photos.length} photo(s) selected`
                                    : "Click to attach reference photos"}
                            </span>
                            <span className="dropzone-hint">JPEG, PNG, WEBP — strictly confidential</span>
                        </label>
                    </div>
                </div>

                {/* Right Column: Date & Time Slots + Confirmation */}
                <div className="consult-col-right">
                    <div className="consult-slot-card">
                        <div className="consult-slot-header">
                            <div>
                                <span className="consult-label">PREFERRED DATE</span>
                                <p className="consult-slot-sub">Open Mon, Tue, Thu–Sat (10:00 AM – 7:30 PM) · Wed &amp; Sun Closed</p>
                            </div>
                            <span className="consult-date-badge">
                                <FaCalendarAlt /> {selectedDay.iso}
                            </span>
                        </div>

                        <div className="consult-days-strip">
                            {days.map((day) => {
                                const active = day.iso === selectedDay.iso;
                                return (
                                    <button
                                        key={day.iso}
                                        type="button"
                                        className={`consult-day-tile ${active ? "active" : ""} ${day.isClosed ? "closed" : ""}`}
                                        disabled={day.isClosed}
                                        onClick={() => !day.isClosed && setSelectedDay(day)}
                                    >
                                        <span className="day-short">{day.dayShort}</span>
                                        <strong className="day-num">{day.dateNum}</strong>
                                        <span className="day-month">{day.isClosed ? "Closed" : day.monthShort}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {feedback.text && (
                        <div className={`consult-feedback ${feedback.type}`}>
                            <strong>{feedback.refId ? `Ref ${feedback.refId}: ` : ""}</strong>
                            {feedback.text}
                            {feedback.type === "success" && (
                                <button
                                    type="button"
                                    className="consult-track-link"
                                    onClick={() => {
                                        onClose();
                                        navigate("/track");
                                    }}
                                >
                                    View in My Appointments &rarr;
                                </button>
                            )}
                        </div>
                    )}

                    <div className="consult-submit-area">
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-whatsapp-pill consult-wa-btn"
                        >
                            <FaWhatsapp size={17} /> Quick Book via WhatsApp
                        </a>

                        <a
                            href="https://wa.me/919879875868"
                            target="_blank"
                            rel="noreferrer"
                            className="btn-outline-pill consult-wa-btn"
                        >
                            <FaWhatsapp size={17} /> Chat Directly on WhatsApp
                        </a>

                        <p className="consult-secure-note">
                            <FaLock size={11} />{" "}
                            {patientUser
                                ? `Signed in as ${patientUser.name} (${patientUser.email})`
                                : "Your details are sent directly to our clinic on WhatsApp."}
                        </p>
                    </div>
                </div>
            </form>
        </dialog>
    );
}

export default ConsultationModal;
