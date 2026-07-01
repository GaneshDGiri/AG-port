import React from 'react';
import './Projects.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = ({ data = [] }) => {

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
        <div className="projects-grid">
          {data.map((project, index) => (
            <div className="project-card glass" key={index}>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-stack">
                  {(project.technologies || project.tech || []).map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.repoLink && project.repoLink !== '#' && project.repoLink.trim() !== '' && (
                    <a href={project.repoLink} target="_blank" rel="noreferrer" className="icon-link"><FaGithub /></a>
                  )}
                  {project.liveLink && project.liveLink !== '#' && project.liveLink.trim() !== '' && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="icon-link"><FaExternalLinkAlt /></a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
