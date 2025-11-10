import { Link } from "react-router-dom";
import "./banner.css";
function Banner() {
  return (
    <div className="banner">
      <div className="banner-overlay"></div>
      <div className="banner-video-bg"></div>
      <div className="container">
        <div className="row align-items-center min-vh-80">
          <div className="col-lg-6 col-md-7 banner-content">
            <div className="banner-text" data-aos="fade-up" data-aos-delay="100">
              <div className="banner-header">
                <span className="sub-title">Welcome to HMS Healthcare</span>
                <h1 className="title">Expert Care for Your Health & Well-being</h1>
              </div>
              <p className="description">Experience world-class healthcare with cutting-edge technology and compassionate care from our team of experienced medical professionals.</p>
              <div className="banner-buttons">
                <Link to="/booking" className="btn btn-primary btn-appointment">
                  Book Appointment
                </Link>
                <Link to="/service" className="btn btn-outline btn-services">
                  Our Services
                </Link>
              </div>
              <div className="banner-features">
                <div className="feature">
                  <div className="feature-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="feature-text">
                    <h4>24/7 Emergency</h4>
                    <p>Round-the-clock care</p>
                  </div>
                </div>
                <div className="feature">
                  <div className="feature-icon">
                    <i className="fas fa-user-md"></i>
                  </div>
                  <div className="feature-text">
                    <h4>Expert Doctors</h4>
                    <p>Specialized care teams</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-5 banner-image-column">
            <div className="banner-image-wrapper" data-aos="fade-left" data-aos-delay="200">
              <div className="banner-shape"></div>
              <img src="https://img.freepik.com/free-photo/team-young-specialist-doctors-standing-corridor-hospital_1303-21199.jpg" 
                   alt="Medical Team" className="main-image" />
              <div className="experience-badge">
                <span className="years">25+</span>
                <span className="text">Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="banner-bottom">
        <div className="container">
          <div className="stats-container" data-aos="fade-up" data-aos-delay="300">
            <div className="stats-item">
              <div className="stats-number">50<span>+</span></div>
              <div className="stats-label">Specialist Doctors</div>
            </div>
            <div className="stats-item">
              <div className="stats-number">1000<span>+</span></div>
              <div className="stats-label">Happy Patients</div>
            </div>
            <div className="stats-item">
              <div className="stats-number">15<span>+</span></div>
              <div className="stats-label">Medical Departments</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner;
