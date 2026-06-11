import { Link } from "react-router-dom";
import "./Projects.css";

const projects = [
  {
    id: "M3M Tracess",
    title: "M3M Luxury Residences",
    location: "Panipat",
    price: "₹ 1.30 Cr* Onwards",
    type: "Luxury Apartments",
    img: "/images/luxary.png",
  },
  {
    id: "Private Bhutani",
    title: "Bhutani",
    location: "Panipat",
    price: "₹ 1.20 Cr* Onwards",
    type: "Premium Residences",
    img: "/images/bhutani.png",
  },
  {
    id: "Nihalika",
    title: "Nihalika",
    location: "Panipat",
    price: "₹ 1.25 Cr* Onwards",
    type: "Ultra Luxury Homes",
    img: "/images/nikharika.png",
  },
];

function Projects() {
  return (
    <section className="projects-page">
      <div className="projects-header">
        <p>Premium Properties</p>
        <h1>Featured <span>Luxury Projects</span></h1>
        <span className="project-line"></span>
      </div>

      <div className="project-grid">
        {projects.map((item) => (
          <div className="project-card" key={item.id}>
            <div className="project-image">
              <img src={item.img} alt={item.title} />
              <span className="project-badge">Premium</span>
            </div>

            <div className="project-info">
              <h2>{item.title}</h2>

              <div className="project-meta">
                <p>📍 {item.location}</p>
                <p>🏢 {item.type}</p>
                <p>💰 {item.price}</p>
              </div>

              <div className="project-actions">
                <Link to={`/projects/${item.id}`} className="main-btn">
                  View Details
                </Link>

                <Link to="/enquiry" className="outline-btn">
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;