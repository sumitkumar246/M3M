import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import "./ProjectsDetails.css";

const projectsData = {
  "M3M Tracess": {
    title: "M3M Luxury Residences",
    image: "/images/images1.png",
    price: "₹ 1.20 Cr*",
    description:
      "Experience luxury living with premium amenities, green landscapes and world-class architecture.",
    features: [
      "3 & 4 BHK",
      "Club House",
      "Swimming Pool",
      "24x7 Security",
    ],
  },

  "Private Bhutani": {
    title: "M3M Crown",
    image: "/images/bhutani.png",
    price: "₹ 1.80 Cr*",
    description:
      "Modern residences with luxury interiors and premium lifestyle facilities.",
    features: [
      "Premium Apartments",
      "Sky Lounge",
      "Gym",
      "Kids Play Area",
    ],
  },

  "Nihalika": {
    title: "Nikhalika",
    image: "/images/nikharika.png",
    price: "₹ 2.10 Cr*",
    description:
      "Ultra luxury golf-facing residences with world-class amenities.",
    features: [
      "Golf View",
      "Luxury Club",
      "Swimming Pool",
      "Smart Security",
    ],
  },
};

function ProjectsDetails() {
  const { id } = useParams();

  const project = projectsData[id];

  if (!project) {
    return <h1>Project Not Found</h1>;
  }

  return (
    <section className="details-page">
      <div className="details-box">
        <img src={project.image} alt={project.title} />

        <div className="details-content">
          <h1>{project.title}</h1>

          <p>{project.description}</p>

          <div className="project-price">
            Starting Price: {project.price}
          </div>

          <div className="feature-grid">
            {project.features.map((feature, index) => (
              <div key={index}>{feature}</div>
            ))}
          </div>

          <Link to="/enquiry" className="main-btn">
            Book Site Visit
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProjectsDetails;