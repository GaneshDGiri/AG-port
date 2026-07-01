import React, { useState } from 'react';
import './Hero.css';
import profilePic from '../assets/profile.png';

const Hero = ({ data }) => {
  const [isTalking, setIsTalking] = useState(false);

  const handleImageClick = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utteranceText = `Hi, I'm ${data?.name || 'Ganesh Giri'} — a passionate ${data?.roles || 'Full Stack Developer'} dedicated to building fast, responsive, and scalable full-stack web applications. 🚀`;
      const utterance = new SpeechSynthesisUtterance(utteranceText);
      
      utterance.onstart = () => setIsTalking(true);
      utterance.onend = () => setIsTalking(false);
      utterance.onerror = () => setIsTalking(false);
      
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="greeting">Hi, I am</span>
            <span className="name">{data?.name || 'Ganesh Giri'}</span>
            <span className="role">{data?.roles || 'Full Stack Developer'}</span>
          </h1>
          <p className="hero-subtitle">
            {data?.subtitle || 'Enthusiastic and detail-oriented developer specializing in the MERN Stack. Passionate about building responsive web applications and scalable APIs.'}
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Hire Me</a>
            <a href="#projects" className="btn btn-outline">View Projects</a>
            
            {data?.resumeViewLink && data.resumeViewLink !== '#' && (
              <a href={data.resumeViewLink} target="_blank" rel="noreferrer" className="btn btn-outline">View Resume</a>
            )}
            
            {data?.resumeDownloadLink && data.resumeDownloadLink !== '#' && (
              <a href={data.resumeDownloadLink} download target="_blank" rel="noreferrer" className="btn btn-outline">Download Resume</a>
            )}
            
            {data?.resumeDriveLink && data.resumeDriveLink !== '#' && (
              <a href={data.resumeDriveLink} target="_blank" rel="noreferrer" className="btn btn-outline">Drive Resume</a>
            )}
            
            {data?.otherSupportLink && data.otherSupportLink !== '#' && (
              <a href={data.otherSupportLink} target="_blank" rel="noreferrer" className="btn btn-outline">Support Link</a>
            )}
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="image-container">
            <img 
              src={profilePic} 
              alt="Ganesh" 
              className={`profile-pic ${isTalking ? 'talking-animation' : ''}`}
              onClick={handleImageClick}
              style={{ cursor: 'pointer' }}
              title="Click to hear me speak!"
            />
            <div className="glow-circle"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
