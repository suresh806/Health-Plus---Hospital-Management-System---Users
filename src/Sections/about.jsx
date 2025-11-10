import React from 'react';
import { motion } from 'framer-motion';
import { SiMongodb, SiExpress, SiReact, SiNodedotjs, SiRedux } from 'react-icons/si';
import { BsGithub, BsLinkedin } from 'react-icons/bs';
import { MdEmail } from 'react-icons/md';
import NavBars from './navbar';
import Footer from './footer';
import DeveloperAvatar from '../Assets/developer-avatar';
import './about.css';

const AboutSection = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <>
      <NavBars />
      <section className="about-section">
        <div className="about-container">
          <motion.div 
            className="about-header"
            initial={fadeIn.initial}
            animate={fadeIn.animate}
            transition={fadeIn.transition}
          >
            <h1>Building the Future of Healthcare Management</h1>
            <p className="subtitle">Innovative Solutions for Modern Hospitals</p>
          </motion.div>

          <div className="about-grid">
            <motion.div 
              className="profile-card"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="profile-image">
                <DeveloperAvatar />
              </div>
              <div className="profile-details">
                <h2>Suresh</h2>
                <h3>Full Stack Developer</h3>
                <div className="social-links">
                  <a href="https://github.com/suresh806" target="_blank" rel="noopener noreferrer">
                    <BsGithub />
                  </a>
                  <a href="https://www.linkedin.com/in/suresh-n-a284472a9?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                    <BsLinkedin />
                  </a>
                  <a href="mailto:suresh997678@gmail.com">
                    <MdEmail />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="tech-stack"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2>Technology Stack</h2>
              <div className="tech-grid">
                <div className="tech-item">
                  <SiMongodb className="mongodb" />
                  <span>MongoDB</span>
                  <p>NoSQL Database for flexible data storage</p>
                </div>
                <div className="tech-item">
                  <SiExpress className="express" />
                  <span>Express.js</span>
                  <p>Fast, unopinionated web framework</p>
                </div>
                <div className="tech-item">
                  <SiReact className="react" />
                  <span>React</span>
                  <p>UI library for modern web apps</p>
                </div>
                <div className="tech-item">
                  <SiNodedotjs className="node" />
                  <span>Node.js</span>
                  <p>JavaScript runtime environment</p>
                </div>
                <div className="tech-item">
                  <SiRedux className="redux" />
                  <span>Redux</span>
                  <p>State management for complex apps</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="features-section"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h2>Key Features</h2>
              <div className="features-grid">
                <div className="feature-item">
                  <h3>Patient Management</h3>
                  <p>Streamlined patient registration, history tracking, and appointment scheduling</p>
                </div>
                <div className="feature-item">
                  <h3>Doctor Dashboard</h3>
                  <p>Comprehensive interface for managing appointments, prescriptions, and patient records</p>
                </div>
                <div className="feature-item">
                  <h3>Admin Controls</h3>
                  <p>Advanced administrative tools for hospital management and staff oversight</p>
                </div>
                <div className="feature-item">
                  <h3>Secure Access</h3>
                  <p>Role-based access control ensuring data privacy and security</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default AboutSection;