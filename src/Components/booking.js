import "./about.css";
import "./banner.css";
import { FiHome } from "react-icons/fi";
import NavBars from "../Sections/navbar";
import Account from "../Sections/account";
import Footer from "../Sections/footer";
import ToTop from "../Sections/totop";
import { Link } from "react-router-dom";

function Booking() {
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
            <h1 className="banner-title-new">Schedule Your Visit</h1>
            <p className="banner-subtitle-new">Book an Appointment with Our Healthcare Experts</p>
            <div className="banner-navigation-new">
              <Link to="/" className="nav-button-new">
                <FiHome className="nav-icon" />
                <span>Home</span>
              </Link>
              <div className="nav-separator-new"></div>
              <div className="nav-button-new active">
                <span>Booking</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Account />
      <Footer />
      <ToTop />
    </div>
  );
}

export default Booking;
