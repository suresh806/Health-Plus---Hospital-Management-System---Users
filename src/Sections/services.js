import {
  FaAmbulance,
  FaSyringe,
  FaStethoscope,
  FaBriefcaseMedical,
} from "react-icons/fa";
import { TbMedicineSyrup } from "react-icons/tb";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "./services.css";

const settings = {
  dots: true,
  arrows: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: true,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
      },
    },
  ],
};

function Services() {
  const services = [
    {
      icon: <FaBriefcaseMedical />,
      title: "Specialized Surgery",
      description: "Advanced surgical procedures with state-of-the-art facilities and expert surgeons.",
      link: "/service#surgery"
    },
    {
      icon: <FaSyringe />,
      title: "Vaccination Services",
      description: "Comprehensive vaccination programs for all age groups with certified medical staff.",
      link: "/service#vaccination"
    },
    {
      icon: <FaAmbulance />,
      title: "24/7 Emergency Care",
      description: "Round-the-clock emergency medical services with rapid response teams.",
      link: "/service#emergency"
    },
    {
      icon: <FaStethoscope />,
      title: "Expert Diagnostics",
      description: "Advanced diagnostic services with modern equipment and quick results.",
      link: "/service#diagnostics"
    },
    {
      icon: <TbMedicineSyrup />,
      title: "Treatment & Therapy",
      description: "Personalized treatment plans with continuous monitoring and care.",
      link: "/service#treatment"
    }
  ];

  return (
    <section className="services-section" data-aos="fade-up">
      <div className="container">
        <div className="services-header">
          <span className="services-subtitle">Our Services</span>
          <h2 className="services-title">
            Comprehensive Healthcare Solutions
          </h2>
          <p className="services-description">
            We offer a wide range of medical services using cutting-edge technology
            and experienced healthcare professionals to ensure the best care for our patients.
          </p>
        </div>

        <div className="row">
          <div className="col-12">
            <Slider className="services-slider" {...settings}>
              {services.map((service, index) => {
                return (
                  <div key={index}>
                    <div className="service-card">
                      <div className="service-icon">
                        {service.icon}
                      </div>
                      <h3 className="service-title">{service.title}</h3>
                      <p className="service-description">{service.description}</p>
                      <Link to={service.link} className="service-link">
                        Learn More <i className="fas fa-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;