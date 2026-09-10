import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import ScrollButton from "../../ui/ScrollButton/ScrollButton";
import { Outlet } from "react-router-dom";

function MainLayout() {
    return (
        <>
            <Navbar />

            <main>
                <Outlet />
            </main>

            <Footer />

            <ScrollButton />
        </>
    );
}

export default MainLayout;