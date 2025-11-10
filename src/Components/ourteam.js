import "./about.css";
import "./team.css";
import "./banner.css";
import { FiHome } from "react-icons/fi";
import NavBars from "../Sections/navbar";
import Footer from "../Sections/footer";
import { FaPhone, FaCalendarAlt, FaStethoscope } from "react-icons/fa";
import member1 from "../Assets/member1.22ac1d59.jpg";
import member2 from "../Assets/member2.d03a0686.jpg";
import member3 from "../Assets/member3.0d822ecc.jpg";
import member4 from "../Assets/member4.9045579a.jpg";
import member5 from "../Assets/member5.24eb1821.jpg";
import member6 from "../Assets/member6.be2a77ad.jpg";
import ToTop from "../Sections/totop";
import { Link } from "react-router-dom";

function OurTeam() {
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
            <h1 className="banner-title-new">Meet Our Expert Doctors</h1>
            <p className="banner-subtitle-new">Highly Qualified Healthcare Professionals at Your Service</p>
            <div className="banner-navigation-new">
              <Link to="/" className="nav-button-new">
                <FiHome className="nav-icon" />
                <span>Home</span>
              </Link>
              <div className="nav-separator-new"></div>
              <div className="nav-button-new active">
                <span>Doctors</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container doctors-section">
        <div className="section-header text-center mb-5">
          <span className="subtitle">Our Medical Experts</span>
          <h2 className="title">Meet Our Specialized Doctors</h2>
          <p className="description">Our team of dedicated healthcare professionals is committed to providing you with the highest quality of care.</p>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-4 col-sm-6 mb-30">
            <div className="team-member modern">
              <div className="team-media">
                <img src={member3} alt="Dr. Sarah Mitchell" />
                <div className="doctor-specialties">
                  <span className="specialty">Dentist</span>
                  <span className="experience">15+ Years Experience</span>
                </div>
              </div>
              <div className="team-info">
                <div className="team-info-content">
                  <h4 className="title">Dr. Sarah Mitchell</h4>
                  <p className="doctor-desc">Specialized in Advanced Dental Care and Orthodontics</p>
                  <div className="availability">
                    <span>Mon - Fri: 9AM - 5PM</span>
                  </div>
                </div>
                <div className="team-actions">
                  <Link to="/booking" className="book-appointment">Book Appointment</Link>
                  <ul className="doctor-actions">
                    <li>
                      <Link to="" title="Call Doctor" className="action-btn">
                        <FaPhone />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="Check Schedule" className="action-btn">
                        <FaCalendarAlt />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="View Specialties" className="action-btn">
                        <FaStethoscope />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6 mb-30">
            <div className="team-member modern">
              <div className="team-media">
                <img src={member4} alt="Dr. John Anderson" />
                <div className="doctor-specialties">
                  <span className="specialty">Cardiologist</span>
                  <span className="experience">20+ Years Experience</span>
                </div>
              </div>
              <div className="team-info">
                <div className="team-info-content">
                  <h4 className="title">Dr. John Anderson</h4>
                  <p className="doctor-desc">Expert in Interventional Cardiology & Heart Disease Prevention</p>
                  <div className="availability">
                    <span>Mon - Thu: 10AM - 6PM</span>
                  </div>
                </div>
                <div className="team-actions">
                  <Link to="/booking" className="book-appointment">Book Appointment</Link>
                  <ul className="doctor-actions">
                    <li>
                      <Link to="" title="Call Doctor" className="action-btn">
                        <FaPhone />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="Check Schedule" className="action-btn">
                        <FaCalendarAlt />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="View Specialties" className="action-btn">
                        <FaStethoscope />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6 mb-30">
            <div className="team-member modern">
              <div className="team-media">
                <img src={member6} alt="Dr. Emily Chen" />
                <div className="doctor-specialties">
                  <span className="specialty">Neurologist</span>
                  <span className="experience">12+ Years Experience</span>
                </div>
              </div>
              <div className="team-info">
                <div className="team-info-content">
                  <h4 className="title">Dr. Emily Chen</h4>
                  <p className="doctor-desc">Specialized in Neurology & Brain Disorders Treatment</p>
                  <div className="availability">
                    <span>Tue - Sat: 9AM - 5PM</span>
                  </div>
                </div>
                <div className="team-actions">
                  <Link to="/booking" className="book-appointment">Book Appointment</Link>
                  <ul className="doctor-actions">
                    <li>
                      <Link to="" title="Call Doctor" className="action-btn">
                        <FaPhone />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="Check Schedule" className="action-btn">
                        <FaCalendarAlt />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="View Specialties" className="action-btn">
                        <FaStethoscope />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-4 col-sm-6 mb-30">
            <div className="team-member modern">
              <div className="team-media">
                <img src={member1} alt="Dr. Michael Roberts" />
                <div className="doctor-specialties">
                  <span className="specialty">Physiotherapist</span>
                  <span className="experience">10+ Years Experience</span>
                </div>
              </div>
              <div className="team-info">
                <div className="team-info-content">
                  <h4 className="title">Dr. Michael Roberts</h4>
                  <p className="doctor-desc">Expert in Sports Medicine & Rehabilitation Therapy</p>
                  <div className="availability">
                    <span>Wed - Sun: 8AM - 4PM</span>
                  </div>
                </div>
                <div className="team-actions">
                  <Link to="/booking" className="book-appointment">Book Appointment</Link>
                  <ul className="doctor-actions">
                    <li>
                      <Link to="" title="Call Doctor" className="action-btn">
                        <FaPhone />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="Check Schedule" className="action-btn">
                        <FaCalendarAlt />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="View Specialties" className="action-btn">
                        <FaStethoscope />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6 mb-30">
            <div className="team-member modern">
              <div className="team-media">
                <img src={member2} alt="Dr. Lisa Thompson" />
                <div className="doctor-specialties">
                  <span className="specialty">ENT Specialist</span>
                  <span className="experience">18+ Years Experience</span>
                </div>
              </div>
              <div className="team-info">
                <div className="team-info-content">
                  <h4 className="title">Dr. Lisa Thompson</h4>
                  <p className="doctor-desc">Expert in Ear, Nose, Throat & Head-Neck Surgery</p>
                  <div className="availability">
                    <span>Mon - Fri: 11AM - 7PM</span>
                  </div>
                </div>
                <div className="team-actions">
                  <Link to="/booking" className="book-appointment">Book Appointment</Link>
                  <ul className="doctor-actions">
                    <li>
                      <Link to="" title="Call Doctor" className="action-btn">
                        <FaPhone />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="Check Schedule" className="action-btn">
                        <FaCalendarAlt />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="View Specialties" className="action-btn">
                        <FaStethoscope />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6 mb-30">
            <div className="team-member modern">
              <div className="team-media">
                <img src={member5} alt="Dr. David Wilson" />
                <div className="doctor-specialties">
                  <span className="specialty">General Surgeon</span>
                  <span className="experience">22+ Years Experience</span>
                </div>
              </div>
              <div className="team-info">
                <div className="team-info-content">
                  <h4 className="title">Dr. David Wilson</h4>
                  <p className="doctor-desc">Specialized in Advanced Surgical Procedures & Laparoscopy</p>
                  <div className="availability">
                    <span>Mon - Fri: 9AM - 6PM</span>
                  </div>
                </div>
                <div className="team-actions">
                  <Link to="/booking" className="book-appointment">Book Appointment</Link>
                  <ul className="doctor-actions">
                    <li>
                      <Link to="" title="Call Doctor" className="action-btn">
                        <FaPhone />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="Check Schedule" className="action-btn">
                        <FaCalendarAlt />
                      </Link>
                    </li>
                    <li>
                      <Link to="" title="View Specialties" className="action-btn">
                        <FaStethoscope />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <ToTop />
    </div>
  );
}

export default OurTeam;
