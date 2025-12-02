import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="main-title">
            <span className="word">Cafe</span>
            <span className="word">&</span>
            <span className="word">Bloom</span>
          </h1>
          <p>
            Experience the perfect blend of aromatic coffee and floral elegance
          </p>
          <div className="cta-buttons">
            <a href="#menu" className="btn primary-btn">Order Now</a>
            <a href="#menu" className="btn secondary-btn">View Full Menu</a>
          </div>
        </div>
      </div>
      <div className="floating-elements">
        <div className="floating-element leaf-1"></div>
        <div className="floating-element leaf-2"></div>
        <div className="floating-element leaf-3"></div>
        {/* 3D Coffee Cup */}
        <div className="coffee-cup-3d">
          <div className="cup-container">
            <div className="cup">
              <div className="cup-body">
                <div className="cup-top"></div>
                <div className="cup-handle"></div>
                <div className="coffee-liquid"></div>
                <div className="coffee-steam">
                  <div className="steam-bubble"></div>
                  <div className="steam-bubble"></div>
                  <div className="steam-bubble"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;