import Hero from "../../components/sections/Hero/Hero";
import About from "../../components/sections/About/About";
import FeaturedTreatments from "../../components/sections/FeaturedTreatments/FeaturedTreatments";
import WhyChooseUs from "../../components/sections/WhyChooseUs/WhyChooseUs";
import DoctorProfile from "../../components/sections/DoctorProfile/DoctorProfile";
import Testimonials from "../../components/sections/Testimonials/Testimonials";
import Gallery from "../../components/sections/Gallery/Gallery";
import Contact from "../../components/sections/Contact/Contact";




function Home() {
    return (
        <>
           
                <Hero />
           

           
                <About />
           

                <FeaturedTreatments />
           

                <WhyChooseUs />
          

                <DoctorProfile />
          

         
                <Testimonials />
          

           
                <Gallery />
          

           
                <Contact />

                
    

          
        </>
    );
}

export default Home;