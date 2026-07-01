import React from 'react';
import './Footer.css';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = ({ data }) => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-logo">
            Ganesh Giri<span>.</span>
          </div>
          <p className="footer-text">Building responsive and scalable web applications with MERN stack.</p>
          <div className="social-links">
            <a href={data?.socialLinks?.github || "https://github.com/GaneshDGiri"} target="_blank" rel="noreferrer" className="social-icon"><FaGithub /></a>
            <a href={data?.socialLinks?.linkedin || "https://www.linkedin.com/in/ganeshgiri1"} target="_blank" rel="noreferrer" className="social-icon"><FaLinkedin /></a>
            <a href={`mailto:${data?.contactEmail || "giriganesh016@gmail.com"}`} className="social-icon"><FaEnvelope /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ganesh Giri. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
