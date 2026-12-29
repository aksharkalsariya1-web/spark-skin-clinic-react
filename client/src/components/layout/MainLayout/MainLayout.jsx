import { useState, useCallback } from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import ScrollButton from "../../ui/ScrollButton/ScrollButton";
import ConsultationModal from "../../ui/ConsultationModal/ConsultationModal";
import { Outlet } from "react-router-dom";

function MainLayout() {
    const [consultOpen, setConsultOpen] = useState(false);
    const [selectedTreatment, setSelectedTreatment] = useState("");

    const openConsult = useCallback((treatmentName = "") => {
        setSelectedTreatment(typeof treatmentName === "string" ? treatmentName : "");
        setConsultOpen(true);
    }, []);

    const closeConsult = useCallback(() => {
        setConsultOpen(false);
    }, []);

    return (
        <div className="app-shell">
            <Navbar onOpenConsult={() => openConsult("")} />

            <main className="app-main">
                <Outlet context={{ openConsult }} />
            </main>

            <Footer />

            <ScrollButton onOpenConsult={() => openConsult("")} />

            <ConsultationModal
                isOpen={consultOpen}
                onClose={closeConsult}
                initialTreatment={selectedTreatment}
            />
        </div>
    );
}

export default MainLayout;
