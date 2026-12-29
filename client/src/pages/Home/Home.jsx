import Hero from "../../components/sections/Hero/Hero";
import FeaturedTreatments from "../../components/sections/FeaturedTreatments/FeaturedTreatments";
import About from "../../components/sections/About/About";
import DoctorProfile from "../../components/sections/DoctorProfile/DoctorProfile";
import WhyChooseUs from "../../components/sections/WhyChooseUs/WhyChooseUs";
import Testimonials from "../../components/sections/Testimonials/Testimonials";
import Gallery from "../../components/sections/Gallery/Gallery";
import Contact from "../../components/sections/Contact/Contact";
import FaqSection from "../../components/sections/FaqSection/FaqSection";
import PreFooterCta from "../../components/sections/PreFooterCta/PreFooterCta";

function Home() {
    return (
        <>
            <Hero />
            <FeaturedTreatments />
            <About />
            <DoctorProfile />
            <WhyChooseUs />
            <Testimonials />
            <Gallery />
            <Contact />
            <FaqSection />
            <PreFooterCta />
        </>
    );
}

export default Home;
