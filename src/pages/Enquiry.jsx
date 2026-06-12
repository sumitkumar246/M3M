import { useState } from "react";
import "./Enquiry.css";

function Enquiry() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openWhatsApp = () => {
    const whatsappMessage = `
*New Property Enquiry*

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Message: ${formData.message}
`;

    const whatsappURL = `https://wa.me/917082003056?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");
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

      if (data.success) {
        alert("Enquiry Submitted Successfully ✅");
        openWhatsApp();
        setFormData({ name: "", phone: "", email: "", message: "" });
      } else {
        alert("Data save nahi hua ❌");
      }
    } catch (error) {
      alert("Server error aa raha hai ❌");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="enquiry-page">
      <div className="enquiry-box">
        <div className="enquiry-left">
          <p className="mini-title">Premium Enquiry</p>
          <h1>Book Your <span>Luxury Site Visit</span></h1>
          <p>Fill the enquiry form and our property expert will contact you soon.</p>

          <div className="enquiry-info">
            <h3>Call Now</h3>
            <p>7082003056</p>
          </div>
        </div>

        <form className="enquiry-form" onSubmit={handleSubmit}>
          <input name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
          <input name="phone" placeholder="Mobile Number" value={formData.phone} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <textarea name="message" placeholder="Your Requirement" value={formData.message} onChange={handleChange} rows="5"></textarea>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit & Open WhatsApp"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Enquiry;