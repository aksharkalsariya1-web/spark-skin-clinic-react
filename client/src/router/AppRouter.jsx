import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "../components/ui/ScrollToTop/ScrollToTop";

import MainLayout from "../components/layout/MainLayout/MainLayout";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Treatments from "../pages/Treatments/Treatments";
import Gallery from "../pages/Gallery/Gallery";
import Contact from "../pages/Contact/Contact";
import Appointment from "../pages/Appointment/Appointment";
import Track from "../pages/Track/Track";
import Admin from "../pages/Admin/Admin";

function AppRouter() {
    return (
        <BrowserRouter>
            <ScrollToTop />

            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/treatments" element={<Treatments />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/appointment" element={<Appointment />} />
                    <Route path="/track" element={<Track />} />
                    <Route path="/admin" element={<Admin />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default AppRouter;