import "./footer.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaArrowRight,
  FaHospitalAlt
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-3 col-md-6">
              <div className="widget widget-info">
                <div className="footer-logo">
                  <Link to={"/"} className="logo-link">
                    <FaHospitalAlt className="logo-icon" />
                    <span className="logo-text">
                      <span className="logo-health">Health</span>
                      <span className="logo-plus">Plus</span>
                    </span>
                  </Link>
                </div>
                <div className="hospital-info">
                  <p className="hospital-motto">Excellence in Healthcare - Your Wellness, Our Priority</p>
                  <div className="contact-details">
                    <div className="contact-item">
                      <FaMapMarkerAlt />
                      <span>123 Anna Nagar, Chennai - 600040</span>
                    </div>
                    <div className="contact-item">
                      <FaPhoneAlt />
                      <span>+91 (044) 2345-6789</span>
                    </div>
                    <div className="contact-item">
                      <FaEnvelope />
                      <span>care@healthplus.com</span>
                    </div>
                    <div className="contact-item">
                      <FaClock />
                      <span>24/7 Emergency Services</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-lg-3 col-md-6">
              <div className="widget footer-widget">
                <h3 className="footer-title">Quick Links</h3>
                <ul className="footer-links">
                  <li>
                    <Link to={"/ourteam"}>
                      <FaArrowRight />
                      <span>Our Doctors</span>
                    </Link>
                  </li>
                  <li>
                    <Link to={"/about"}>
                      <FaArrowRight />
                      <span>About Hospital</span>
                    </Link>
                  </li>
                  <li>
                    <Link to={"/service"}>
                      <FaArrowRight />
                      <span>Our Services</span>
                    </Link>
                  </li>
                  <li>
                    <Link to={"/booking"}>
                      <FaArrowRight />
                      <span>Book Appointment</span>
                    </Link>
                  </li>
                  <li>
                    <Link to={"/team"}>
                      <FaArrowRight />
                      <span>Medical Team</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-xl-3 col-lg-3 col-md-6">
              <div className="widget footer-widget">
                <h3 className="footer-title">Our Services</h3>
                <ul className="footer-links">
                  <li>
                    <Link to="/service">
                      <FaArrowRight />
                      <span>Emergency Care</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/service">
                      <FaArrowRight />
                      <span>Advanced Cardiology</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/service">
                      <FaArrowRight />
                      <span>Neurology Services</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/service">
                      <FaArrowRight />
                      <span>Diagnostic Center</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/service">
                      <FaArrowRight />
                      <span>Critical Care Unit</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-xl-3 col-lg-3 col-md-6">
              <div className="widget footer-widget">
                <h3 className="footer-title">Connect With Us</h3>
                <div className="newsletter-box">
                  <p>Join our community for health tips and updates</p>
                  <div className="social-links">
                    <Link to="" className="social-link" aria-label="Facebook">
                      <FaFacebookF />
                    </Link>
                    <Link to="" className="social-link" aria-label="Twitter">
                      <FaTwitter />
                    </Link>
                    <Link to="" className="social-link" aria-label="Instagram">
                      <FaInstagram />
                    </Link>
                    <Link to="" className="social-link" aria-label="LinkedIn">
                      <FaLinkedin />
                    </Link>
                  </div>
                </div>
                <div className="emergency-box">
                  <h4>Emergency Helpline</h4>
                  <div className="emergency-number">
                    <FaPhoneAlt />
                    <span>1800-123-4567</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="copyright-text">
                © {new Date().getFullYear()} HealthPlus Hospital - All Rights Reserved
              </p>
            </div>
            <div className="col-md-6">
              <p className="developer-text">
                Designed & Developed by
                <a href="https://github.com/suresh" target="_blank" rel="noopener noreferrer"> Suresh</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
