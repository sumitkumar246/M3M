import "./Gallery.css";

const galleryImages = [
  { img: "/images/images1.png", title: "Luxury Interior" },
  { img: "/images/bedroom.png", title: "Premium Bedroom" },
  { img: "/images/m3m.png", title: "Modern Living Area" },
  { img: "/images/club.png", title: "Club House" },
  { img: "/images/pool.png", title: "Swimming Pool" },
  { img: "/images/park.png", title: "Green Landscape" },
];

function Gallery() {
  return (
    <section className="gallery-page">
      <div className="gallery-header">
        <p>Luxury Collection</p>
        <h1>Project <span>Gallery</span></h1>
        <span className="line"></span>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((item, index) => (
          <div className="gallery-card" key={index}>
            <img src={item.img} alt={item.title} />

            <div className="gallery-overlay">
              <h3>{item.title}</h3>
              <p>Premium Living Experience</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;