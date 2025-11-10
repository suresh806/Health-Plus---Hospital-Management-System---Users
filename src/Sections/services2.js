import "../index.css";
import "./services2.css";
import { FaCalendarAlt, FaTrophy, FaUserMd, FaSmileBeam } from 'react-icons/fa';
import { useEffect, useState, useRef } from 'react';

function Services2() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entries[0].target);
        }
      },
      { threshold: 0.3 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const achievements = [
    {
      icon: <FaCalendarAlt />,
      count: "10+",
      title: "Years With You",
      description: "A decade of trusted healthcare service"
    },
    {
      icon: <FaTrophy />,
      count: "200+",
      title: "Awards Won",
      description: "Recognition for medical excellence"
    },
    {
      icon: <FaUserMd />,
      count: "25+",
      title: "Expert Doctors",
      description: "Specialized in various fields"
    },
    {
      icon: <FaSmileBeam />,
      count: "8000+",
      title: "Happy Patients",
      description: "Successfully treated with care"
    }
  ];

  return (
    <section className="achievements-section" ref={sectionRef}>
      <div className="achievements-overlay"></div>
      <div className="container">
        <div className="row">
          {achievements.map((item, index) => (
            <div key={index} className="col-xl-3 col-sm-6 mb-30">
              <div className={`achievement-card ${isVisible ? 'animate' : ''}`} 
                   style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="achievement-icon">
                  {item.icon}
                </div>
                <div className="achievement-content">
                  <h2 className="achievement-count">{item.count}</h2>
                  <h3 className="achievement-title">{item.title}</h3>
                  <p className="achievement-description">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services2;
