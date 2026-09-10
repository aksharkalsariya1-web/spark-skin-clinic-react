import "./About.css";
import FadeIn from "../../ui/FadeIn/FadeIn";

function About() {
  return (
    <FadeIn>
      <section id="about" className="about">
        <div className="about-container">

        <h2>About Spark Skin Clinic</h2>

        <p className="about-description">
          Healthy skin begins with expert care. At Spark Skin Clinic,
          we provide advanced skin, hair and laser treatments using
          modern technology and personalised care.
        </p>

        <div className="about-cards">

          <div className="card">
            <h3>👨‍⚕️ Expert Care</h3>
            <p>
              Our experienced specialists provide treatments tailored
              to every patient's needs.
            </p>
          </div>

          <div className="card">
            <h3>🛡️ Modern Technology</h3>
            <p>
              We use advanced equipment to deliver safe and effective
              skin care solutions.
            </p>
          </div>

          <div className="card">
            <h3>💙 Patient First</h3>
            <p>
              Every treatment focuses on comfort, trust and long-term
              skin health.
            </p>
          </div>

        </div>

      </div>
    </section>
    </FadeIn>
  );
}

export default About;