import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <h2>Cafe & Bloom</h2>
            <p>Where coffee meets nature</p>
          </div>
          <div className="footer-links">
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-newsletter">
            <h3>Join Our Newsletter</h3>
            <form>
              <input type="email" placeholder="Your Email" />
              <button type="submit"><i className="fas fa-paper-plane"></i></button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 Cafe & Bloom. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;