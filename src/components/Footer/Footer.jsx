import "./Footer.css";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  FaUserTie,
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaLinkedinIn,
  FaArrowUp,
} from "react-icons/fa";

import logoMark from "../../assets/logo-mark.png";
import iso9001 from "../../assets/iso-9001.png";
import iso14001 from "../../assets/iso-14001.png";
import iso45001 from "../../assets/iso-45001.png";

function Footer() {

  const navigate = useNavigate();

  const location = useLocation();

  const scrollToSection = (sectionId) => {

    if (location.pathname !== "/") {

      navigate("/");

      setTimeout(() => {

        document
          .getElementById(sectionId)
          ?.scrollIntoView({
            behavior: "smooth",
          });

      }, 300);

    } else {

      document
        .getElementById(sectionId)
        ?.scrollIntoView({
          behavior: "smooth",
        });

    }

  };

  return (

    <footer className="footer">

      {/* ================= CTA ================= */}

      <div className="footer-cta">

        <h2>
          Ready To Power
          <br />
          Your Next Project?
        </h2>

        <p>
          Let's discuss your electrical engineering
          requirements and deliver reliable
          solutions together.
        </p>

        <Link
          to="/consultation"
          className="consultation-btn"
        >

          <span className="consult-icon">
            <FaUserTie />
          </span>

          <span className="consult-text">
            Get Free Consultation
          </span>

          <span className="consult-arrow">
            <FaArrowRight />
          </span>

        </Link>

      </div>

      {/* ================= FOOTER ================= */}

      <div className="footer-main">

        {/* ================= ABOUT ================= */}

        <div className="footer-about">

          <div className="footer-brand">
            <img
              src={logoMark}
              alt="Darshikha Infrastructure Logo"
            />
            <div className="footer-brand-text">
              <span className="footer-brand-title">DARSHIKHA</span>
              <span className="footer-brand-subtitle">INFRASTRUCTURE PRIVATE LIMITED</span>
              <span className="footer-brand-tagline">Powering Infrastructure. Energizing Future.</span>
            </div>
          </div>

          <p>
            Darshikha Infrastructure Pvt Ltd provides complete
            electrical engineering solutions for commercial,
            industrial and infrastructure projects with
            quality, innovation and commitment.
          </p>

          <div className="footer-social">

            <a
              href="https://wa.me/919108146948?text=Hello%20Darshikha%20Infrastructure%2C%20I%20would%20like%20to%20enquire%20about%20your%20electrical%20engineering%20services."
              target="_blank"
              rel="noopener noreferrer"
              title="WhatsApp"
            >
              <FaWhatsapp />
            </a>

            <a
              href="https://www.linkedin.com/company/darshikha-infrastructure-private-limited/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://maps.google.com/?q=7-3/1A/303,+3rd+Floor,+Shivam+Elite,+Chevella+Road,+Rajendra+Nagar,+Above+Union+Bank+of+India,+Suncity,+Bandlaguda+Jagir,+Hyderabad,+Telangana+500091"
              target="_blank"
              rel="noopener noreferrer"
              title="Location"
            >
              <FaMapMarkerAlt />
            </a>

            <a
              href="mailto:info@darshikha.com"
              title="Email"
            >
              <FaEnvelope />
            </a>

            <a
              href="tel:+919108146948"
              title="Call"
            >
              <FaPhoneAlt />
            </a>

          </div>

        </div>

        {/* ================= QUICK LINKS ================= */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/about">About</Link>

          <button
            className="footer-link-btn"
            onClick={() => scrollToSection("services")}
          >
            Services
          </button>

          <button
            className="footer-link-btn"
            onClick={() => scrollToSection("projects")}
          >
            Projects
          </button>

          <Link to="/careers">
            Careers
          </Link>

          <Link to="/contact">
            Contact
          </Link>

        </div>
                {/* ================= CONTACT ================= */}

        <div className="footer-contact">

          <h3>Contact</h3>

          <a href="tel:+919108146948">

            <FaPhoneAlt />

            <span>+91 91081 46948</span>

          </a>

          <a
            href="https://wa.me/919108146948?text=Hello%20Darshikha%20Infrastructure%2C%20I%20would%20like%20to%20enquire%20about%20your%20electrical%20engineering%20services."
            target="_blank"
            rel="noopener noreferrer"
          >

            <FaWhatsapp />

            <span>WhatsApp</span>

          </a>

          <a
            href="https://www.linkedin.com/company/darshikha-infrastructure-private-limited/"
            target="_blank"
            rel="noopener noreferrer"
          >

            <FaLinkedinIn />

            <span>LinkedIn</span>

          </a>

          <a href="mailto:info@darshikha.com">

            <FaEnvelope />

            <span>info@darshikha.com</span>

          </a>

          <a href="mailto:sales@darshikha.com">

            <FaEnvelope />

            <span>sales@darshikha.com</span>

          </a>

          <a
            href="https://maps.google.com/?q=7-3/1A/303,+3rd+Floor,+Shivam+Elite,+Chevella+Road,+Rajendra+Nagar,+Above+Union+Bank+of+India,+Suncity,+Bandlaguda+Jagir,+Hyderabad,+Telangana+500091"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-address"
          >

            <FaMapMarkerAlt />

            <span>
              #7-3/1A/303, 3rd Floor, Shivam Elite,
              <br />
              Chevella Rd, Above Union Bank,
              <br />
              Suncity, Bandlaguda Jagir,
              <br />
              Hyderabad - 500091, Telangana
            </span>

          </a>

          <div className="branch-info">

            <FaMapMarkerAlt />

            <span>
              Branches:
              <br />
              Bangalore & Mumbai
            </span>

          </div>

        </div>

      </div>

      {/* ================= ISO CERTIFICATIONS STRIP ================= */}
      <div className="footer-iso-strip">

        <div className="footer-iso-container">

          <div className="footer-iso-intro">

            <span className="iso-tag">STANDARDS & CERTIFICATIONS</span>

            <h4>ISO Certified Engineering Company</h4>

            <p>
              Committed to international standards in Quality Management,
              Environmental Sustainability, and Occupational Health & Safety.
            </p>

          </div>

          <div className="footer-iso-badges">

            <div
              className="footer-iso-item"
              title="ISO 9001:2015 Quality Management System"
            >
              <img
                src={iso9001}
                alt="ISO 9001:2015 Certified"
              />
              <div className="footer-iso-meta">
                <strong>ISO 9001:2015</strong>
                <span>Quality Management</span>
              </div>
            </div>

            <div
              className="footer-iso-item"
              title="ISO 14001:2015 Environmental Management System"
            >
              <img
                src={iso14001}
                alt="ISO 14001:2015 Certified"
              />
              <div className="footer-iso-meta">
                <strong>ISO 14001:2015</strong>
                <span>Environmental Management</span>
              </div>
            </div>

            <div
              className="footer-iso-item"
              title="ISO 45001:2018 Occupational Health & Safety Management System"
            >
              <img
                src={iso45001}
                alt="ISO 45001:2018 Certified"
              />
              <div className="footer-iso-meta">
                <strong>ISO 45001:2018</strong>
                <span>Health & Safety Management</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* ================= FOOTER BOTTOM ================= */}

      <div className="footer-bottom">

        <p>
          © 2026 Darshikha Infrastructure Pvt Ltd.
          All Rights Reserved.
        </p>

        <p>

          Designed & Developed by{" "}

          <a
            href="https://www.qubnixtechnology.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="developer-link"
          >

            Qubnix Technology

          </a>

        </p>

      </div>

      {/* ================= SCROLL TOP ================= */}

      <button
        className="scroll-top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >

        <FaArrowUp />

      </button>

    </footer>

  );

}

export default Footer;