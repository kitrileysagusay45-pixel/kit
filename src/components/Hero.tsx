import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>Hi, I'm a Developer</h1>
          <p className="subtitle">
            I create beautiful, responsive, and functional web applications
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">View My Work</button>
            <button className="btn btn-secondary">Contact Me</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="placeholder-image">
            <img src="/dada.jpg" alt="Profile" className="dada" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
