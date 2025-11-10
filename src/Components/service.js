import {
  FaAmbulance,
  FaSyringe,
  FaStethoscope,
  FaBriefcaseMedical,
} from "react-icons/fa";
import { TbMedicineSyrup } from "react-icons/tb";
import "./about.css";
import "../index.css";
import NavBars from "../Sections/navbar";
import { FiHome } from "react-icons/fi";
import { RiSurgicalMaskFill } from "react-icons/ri";
import Footer from "../Sections/footer";
import ToTop from "../Sections/totop";
import { Link } from "react-router-dom";

function Service() {
  return (
    <div>
      <NavBars />
      <div className="page-banner-new">
        <div className="banner-shapes">
          <div className="banner-shape-1"></div>
          <div className="banner-shape-2"></div>
        </div>
        <div className="container">
          <div className="banner-content-new">
            <h1 className="banner-title-new">Our Healthcare Services</h1>
            <p className="banner-subtitle-new">Expert Care for Every Medical Need</p>
            <div className="banner-navigation-new">
              <Link to="/" className="nav-button-new">
                <FiHome className="nav-icon" />
                <span>Home</span>
              </Link>
              <div className="nav-separator-new"></div>
              <div className="nav-button-new active">
                <span>Services</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="section-area section-sp1 service-wraper">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2 className="title">Our Medical Services</h2>
            <p className="subtitle">Comprehensive Healthcare Solutions for Your Well-being</p>
          </div>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="service-card">
                <div className="service-icon">
                  <RiSurgicalMaskFill className="icon" />
                </div>
                <div className="service-content">
                  <h3>Operations</h3>
                  <p>Advanced surgical procedures with state-of-the-art facilities and expert surgeons</p>
                  <ul className="service-features">
                    <li>Modern OT</li>
                    <li>Expert Team</li>
                    <li>Post-Op Care</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="service-card">
                <div className="service-icon">
                  <FaBriefcaseMedical className="icon" />
                </div>
                <div className="service-content">
                  <h3>Surgery</h3>
                  <p>Specialized surgical treatments across multiple medical disciplines</p>
                  <ul className="service-features">
                    <li>General</li>
                    <li>Ortho</li>
                    <li>Cardiac</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="service-card">
                <div className="service-icon">
                  <FaSyringe className="icon" />
                </div>
                <div className="service-content">
                  <h3>Vaccination</h3>
                  <p>Comprehensive vaccination services for all age groups with expert guidance</p>
                  <ul className="service-features">
                    <li>Child</li>
                    <li>Adult</li>
                    <li>Travel</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="service-card">
                <div className="service-icon">
                  <FaAmbulance className="icon" />
                </div>
                <div className="service-content">
                  <h3>Emergency</h3>
                  <p>24/7 emergency medical services with rapid response and critical care</p>
                  <ul className="service-features">
                    <li>24/7</li>
                    <li>ICU</li>
                    <li>Ambulance</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="service-card">
                <div className="service-icon">
                  <FaStethoscope className="icon" />
                </div>
                <div className="service-content">
                  <h3>Diagnostics</h3>
                  <p>Advanced diagnostic services with modern equipment and quick results</p>
                  <ul className="service-features">
                    <li>Lab Tests</li>
                    <li>Imaging</li>
                    <li>Scans</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="service-card">
                <div className="service-icon">
                  <TbMedicineSyrup className="icon" />
                </div>
                <div className="service-content">
                  <h3>Treatment</h3>
                  <p>Comprehensive medical treatments with personalized care plans</p>
                  <ul className="service-features">
                    <li>OPD</li>
                    <li>IPD</li>
                    <li>Specialist</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <ToTop />
    </div>
  );
}

export default Service;
