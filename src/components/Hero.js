import React from 'react';
import heroImage from '../images/profile.png';

function Hero() {
  return (
    <section className="hero">
      {/* Floating Bubbles Background */}
      <div className="bubbles">
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
      </div>

      <div className="hero-content">
        <p className="hero-subtitle">Hi, I am</p>
        <h1 className="hero-title">
          <span className="name-line-1">HARVEY</span><br />
          <span className="name-line-2">RELOS</span>
        </h1>
        <p className="hero-description">ASPIRING WEB DEVELOPER</p>
        <p className="hero-footer">
         
        </p>
      </div>

      <div className="hero-image">
        <div className="image-container">
          <img 
            src={heroImage} 
            alt="Harvey Relos - Programmer"
            style={{ width: '400px', height: '400px', objectFit: 'cover' }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;