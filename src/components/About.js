import React from 'react';

function About() {
  return (
    <section className="page-section">
      <div className="about-container">
        <h1>About Me</h1>
        
        <div className="about-content">
          <div className="about-intro">
            <p>
              Hello! Im Harvey Relos, an IT Student at CTU-Danao. Passionate about cratfing efficient code, solving complex problems, and building innovative solutions.
            </p>
          </div>

          <div className="about-section">
            <h2>What I Do</h2>
            <p>
              I specialize in building modern web applications using React and other 
              cutting-edge technologies. My focus is on creating user-friendly 
              interfaces that provide exceptional user experiences.
            </p>
          </div>

          <div className="about-section">
            <h2>Skills & Technologies</h2>
            <div className="skills-grid">
              <div className="skill-item">
                <h3>Frontend</h3>
                <p>React, JavaScript, HTML5, CSS3</p>
              </div>
              <div className="skill-item">
                <h3>Design</h3>
                <p>UI/UX, Figma</p>
              </div>
              <div className="skill-item">
                <h3>Tools</h3>
                <p>Git, VS Code, npm</p>
              </div>
              <div className="skill-item">
                <h3>Learning</h3>
                <p>Node.js, TypeScript, Next.js</p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Beyond Coding</h2>
            <p>
              When I'm not coding, I enjoy exploring new technologies, contributing 
              to open-source projects, and staying up-to-date with the latest web 
              development trends. I believe in continuous learning and improvement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;