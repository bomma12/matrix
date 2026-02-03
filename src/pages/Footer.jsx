import React from "react";
import Navbarr2 from "../assets/Navbarr2.png";


const Footer = () => {
  return (
    <footer className="footer-main">
      {/* ================= TOP ================= */}
      <div className="footer-top">

        {/* BRAND */}
        <div className="footer-brand">
          <img
            src={Navbarr2}
            alt="Imatrix Technologies"
          />
          <p>
            Your trusted technology and advisory partner delivering secure,
            scalable, and innovative digital solutions.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/companies">Companies</a></li>
            <li><a href="/calculator">Company Calculator</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/sitemap">Sitemap</a></li>
          </ul>
        </div>

        {/* SERVICES */}
        <div className="footer-col services">
          <h4>Our Services</h4>
          <ul>
            <li>Cloud Services For Public & Private Sector</li>
            <li>Custom Application Development</li>
            <li>State Government IT Solutions</li>
            <li>Agile Product Delivery Teams</li>
            <li>Cybersecurity Consulting</li>
            <li>AI & Data Analytics Solutions</li>
            <li>M & A Strategy Consulting</li>
            <li>Financial Analysis & Contract Margin Insights</li>
            <li>Due Diligence Support</li>
            <li>Post-Merger Advisory</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col contact">
          <h4>Contact</h4>
          <p>
            1024 Iron Point Rd <br />
            Folsom, CA 95630
          </p>

          <div className="contact-item">
            <span>📞</span>
            <span>+1 (916) 547-3489</span>
          </div>

          <div className="contact-item">
            <span>✉️</span>
            <span>hr@imtxtech.com</span>
          </div>

          <div className="follow">
            <h4>Follow Us On</h4>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Twitter / X">X</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="Instagram">○</a>
              <a href="#" aria-label="YouTube">▶</a>
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM ================= */}
      <div className="footer-bottom">
        <span>
          © 2025, Imatrix Technologies. All rights reserved.
        </span>
        <span>
          Designed & Developed by <strong>Weblinking IT</strong>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
