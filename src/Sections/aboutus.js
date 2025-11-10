import about1 from "../Assets/pic-1.ad1ed7ee.jpg";
import about2 from "../Assets/pic-2.0593bc2f.jpg";
import about3 from "../Assets/pic-3.fa689b10.jpg";
import { FaAmbulance, FaBed, FaSyringe } from "react-icons/fa";
import { IoWater } from "react-icons/io5";
import "./aboutus.css";

function AboutUs() {
  return (
    <section className="about-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="about-content" data-aos="fade-right">
              <span className="section-subtitle">About Our Hospital</span>
              <h2 className="section-title">
                Providing Quality Healthcare for a Brighter and Healthy Future
              </h2>
              <p className="about-description">
                At HMS Healthcare, we combine world-class medical expertise with state-of-the-art 
                technology to deliver exceptional patient care. Our commitment to excellence and 
                innovation has made us a trusted healthcare provider for over 25 years.
              </p>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">
                    <FaAmbulance />
                  </div>
                  <h3 className="stat-title">24/7 Emergency</h3>
                  <div className="stat-value">
                    100<span>%</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">
                    <FaBed />
                  </div>
                  <h3 className="stat-title">Hospital Rooms</h3>
                  <div className="stat-value">
                    250<span>+</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">
                    <IoWater />
                  </div>
                  <h3 className="stat-title">Success Rate</h3>
                  <div className="stat-value">
                    98<span>%</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">
                    <FaSyringe />
                  </div>
                  <h3 className="stat-title">Expert Doctors</h3>
                  <div className="stat-value">
                    150<span>+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="about-images" data-aos="fade-left">
              <div className="about-image-grid">
                <div className="image-card large">
                  <img src={about1} alt="Modern Medical Facility" />
                </div>
                <div className="image-card">
                  <img src={about2} alt="Expert Medical Team" />
                </div>
                <div className="image-card">
                  <img src={about3} alt="Advanced Medical Care" />
                </div>
              </div>
              <div className="experience-badge">
                <div className="experience-number">25+</div>
                <div className="experience-text">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    
    </section>
  );
}

export default AboutUs;