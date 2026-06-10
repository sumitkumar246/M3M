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
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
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