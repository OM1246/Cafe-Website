import React from 'react';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2>Our Story</h2>
          <div className="divider"></div>
        </div>
        <div className="about-content">
          <div className="about-image">
            <div className="image-container">
              <div className="floating-card card-1"></div>
              <div className="floating-card card-2"></div>
              <div className="floating-card card-3"></div>
            </div>
          </div>
          <div className="about-text">
            <h3>Blooming with Flavor</h3>
            <p>
              Founded in 2015, Cafe & Bloom began as a small passion project
              with a big vision: to create a space where exceptional coffee
              meets natural beauty. Our journey started with a single espresso
              machine and a dream to craft the perfect cup.
            </p>
            <p>
              We source our beans directly from sustainable farms across Central
              and South America, ensuring every sip carries the story of its
              origin. Our floral-inspired pastries are baked fresh daily using
              locally-sourced ingredients.
            </p>
            <div className="stats">
              <div className="stat-item">
                <h4>50+</h4>
                <p>Premium Blends</p>
              </div>
              <div className="stat-item">
                <h4>8</h4>
                <p>Award Winning</p>
              </div>
              <div className="stat-item">
                <h4>10k+</h4>
                <p>Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;