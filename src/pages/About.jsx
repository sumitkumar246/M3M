import "./About.css";

function About() {
  return (
    <section className="about-page">
      <div className="about-img">
        <img src="/images/m3m.png" alt="About" />
      </div>

      <div className="about-content">
        <p className="about-tag">About AP Infra Group</p>

        <h1>
          Building Trust Through
          <span> Premium Real Estate</span>
        </h1>

        <p>
          AP Infra Group delivers premium residential and commercial
          opportunities with transparency, trust and long-term value.
        </p>

        <div className="stats">
          <div>
            <h2>500+</h2>
            <span>Happy Clients</span>
          </div>

          <div>
            <h2>50+</h2>
            <span>Projects</span>
          </div>

          <div>
            <h2>10+</h2>
            <span>Years Experience</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;