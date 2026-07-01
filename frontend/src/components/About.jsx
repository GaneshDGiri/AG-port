import React from 'react';
import './About.css';
import { FaUserGraduate, FaAward, FaLaptopCode, FaCode } from 'react-icons/fa';

const About = ({ data, education = [] }) => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-grid">
          <div className="about-card glass">
            <FaLaptopCode className="about-icon" />
            <h3>Work Experience</h3>
            <div className="card-content">
              <h4>Associate Trainee (Full Stack Developer)</h4>
              <p className="highlight">VCreaTek Consulting | Sept 2025 - Present</p>
              <ul>
                <li>Frontend and backend MERN stack development.</li>
                <li>Collaborated on real-time web applications.</li>
                <li>Developed responsive UI components & RESTful APIs.</li>
                <li>Implemented auth and role-based authorization.</li>
              </ul>
            </div>
          </div>

          <div className="about-card glass">
            <FaUserGraduate className="about-icon" />
            <h3>Education</h3>
            {education.map((edu, index) => (
              <div className="card-content" key={index} style={{marginBottom: '1rem'}}>
                <h4>{edu.degree}</h4>
                <p className="highlight">{edu.institution} | {edu.year}</p>
              </div>
            ))}
            
            <h3 className="mt-4">Certifications</h3>
            <div className="card-content">
              <ul>
                <li><FaAward className="inline-icon"/> Frontend Developer (React JS) - HackerRank</li>
              </ul>
            </div>
          </div>

          <div className="about-card glass skills-card">
            <FaCode className="about-icon" />
            <h3>Technical Skills</h3>
            <div className="skills-container">
              {data?.skills?.map((skill, index) => (
                <div className="skill-tag" key={index}>{skill}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
