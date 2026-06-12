import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch("https://m3m-tlii.onrender.com/api/enquiry", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(formData),
});

const data = await response.json();

console.log("API Response:", data);

if (!response.ok) {
  alert(data.message || "Data save nahi hua ❌");
  return;
}

      

      if (data.success) {
        alert("Enquiry Submitted Successfully ✅");

        const whatsappMsg = `
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Message: ${formData.message}
`;

        window.open(
          `https://wa.me/917082003056?text=${encodeURIComponent(
            whatsappMsg
          )}`,
          "_blank"
        );

        setFormData({
          name: "",
          phone: "",
          email: "",
          message: "",
        });
      }
   } catch (error) {
  console.log("Submit Error:", error);
  alert("Backend URL ya CORS problem hai ❌");
}

    setLoading(false);
  };

  return (
    <section className="contact-section">
      <div className="contact-left">
        <span className="contact-tag">
          GET IN TOUCH
        </span>

        <h1>
          Let's Find Your
          <span> Dream Property</span>
        </h1>

        <div className="contact-card">
          <FaPhoneAlt />
          <div>
            <h3>Call Us</h3>
            <p>7082003056</p>
          </div>
        </div>

        <div className="contact-card">
          <FaEnvelope />
          <div>
            <h3>Email Us</h3>
            <p>info@apinfragroup.com</p>
          </div>
        </div>

        <div className="contact-card">
          <FaMapMarkerAlt />
          <div>
            <h3>Location</h3>
            <p>Panipat, Haryana</p>
          </div>
        </div>
      </div>

      <div className="contact-form">
        <h2>Book A Free Consultation</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit">
            {loading ? "Submitting..." : "Submit Enquiry"}
          </button>
        </form>
      </div>

      <div className="map-section">
        <h2 className="map-title">
          Visit Our <span>Office</span>
        </h2>

        <iframe
          title="Google Map"
          src="https://maps.google.com/maps?q=Panipat%20Haryana&t=&z=13&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}

export default Contact;