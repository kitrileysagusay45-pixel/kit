import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate web developer with expertise in modern web technologies.
              With a focus on creating user-centric solutions, I build applications that are
              not only functional but also beautifully designed.
            </p>
            <p>
              My journey in web development started with a curiosity about how things work,
              and it has evolved into a passion for solving real-world problems through code.
              I believe in continuous learning and staying up-to-date with the latest technologies.
            </p>
            <div className="stats">
              <div className="stat">
                <h3>50+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h3>30+</h3>
                <p>Happy Clients</p>
              </div>
              <div className="stat">
                <h3>5+</h3>
                <p>Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
