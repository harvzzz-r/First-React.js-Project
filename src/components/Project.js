import React from 'react';
import project1Image from '../images/Pro1.jpg';
import project2Image from '../images/Pro2.jpg';

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Barangay Health Records",
      description: "A system that shows the Health Information of the residents, calculates the BMI and gives the record/history of their health.",
      image: project1Image,
      technologies: ["PHP", "CSS", "HTML"],
      liveLink: "", // Update with actual link
      githubLink: "" // Update with actual link
    },
    {
      id: 2,
      title: "E-Commerce App",
      description: "An interactive system that you can use to browse and shop with the latest smartphones, accessories and more.",
      image: project2Image, // Update this when you add the second image
      technologies: ["Laravel", "PHP"],
      liveLink: "", // Update with actual link
      githubLink: "" // Update with actual link
    }
  ];

  return (
    <section className="page-section">
      <div className="projects-container">
        <h1>My Projects</h1>
        <p className="projects-intro">
          Here are some of my recent projects that showcase my skills and passion for web development.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    {project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-link">
                        View Live
                      </a>
                    )}
                    {project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link">
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;