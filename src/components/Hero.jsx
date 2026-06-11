import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <video autoPlay muted loop playsInline className="bg-video">
    <source src="/videos/back.mp4" type="video/mp4" />
  </video>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <span className="hero-tag">Luxury Living Starts Here</span>

        <h1>
          Discover Your Dream
          <span> Luxury Residence</span>
        </h1>

        <p>
          Experience world-class living with premium residences, modern
          architecture, exclusive amenities and unmatched comfort.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="hero-btn">
            Explore Projects
          </Link>

          <Link to="/enquiry" className="hero-btn-outline">
            Book Site Visit
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;