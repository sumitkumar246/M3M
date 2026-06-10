import Hero from "../components/Hero.jsx";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <>
      <Hero />

      <section className="home-section">
        <h2>Why Choose <span>AP Infra Group</span></h2>

        <div className="home-grid">
          <div className="home-card">
            <h3>Prime Location</h3>
            <p>Premium real estate projects in high-growth locations.</p>
          </div>

          <div className="home-card">
            <h3>Luxury Lifestyle</h3>
            <p>Modern architecture, premium amenities and elegant living.</p>
          </div>

          <div className="home-card">
            <h3>Trusted Guidance</h3>
            <p>Transparent property advice with expert consultation.</p>
          </div>
        </div>
      </section>

      <section className="home-banner">
        <h2>Book Your Luxury Site Visit Today</h2>
        <p>Get exclusive property deals and expert support.</p>
        <Link to="/enquiry" className="home-btn">Enquire Now</Link>
      </section>
    </>
  );
}

export default Home;