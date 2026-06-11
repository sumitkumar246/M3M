import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        <div className="footer-brand">
          <h2>AP INFRA GROUP</h2>

          <p>
            Delivering premium real estate solutions with trust,
            transparency and excellence.
          </p>

          <div className="footer-social">
            <a href="https://www.facebook.com/apinfragroup?mibextid=wwXIfr&mibextid=wwXIfr"><FaFacebookF /></a>
            <a href="https://www.instagram.com/ap_infra_group?igsh=NXJ2NGp2YnE3bDZu&utm_source=qr"><FaInstagram /></a>
            <a href="https://www.linkedin.com/company/ap-infra-group/"><FaLinkedinIn /></a>
            <a href="https://wa.me/917082003056">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div>
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/projects">Projects</a>
          <a href="/gallery">Gallery</a>
        </div>

        <div>
          <h3>Contact Info</h3>

          <p>📞 7082003056</p>
          <p>📞 7082003053</p>
          <p>📧 info@apinfragroup.com</p>
          <p>📍 Panipat, Haryana</p>
        </div>
        

      </div>

      <div className="footer-bottom">
        © 2026 AP Infra Group. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;