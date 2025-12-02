import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2>Visit Us</h2>
          <div className="divider"></div>
          <p>We'd love to serve you</p>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-item">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <h3>Location</h3>
                <p>123 Blossom Street<br />San Francisco, CA 94103</p>
              </div>
            </div>
            <div className="info-item">
              <i className="fas fa-clock"></i>
              <div>
                <h3>Hours</h3>
                <p>Monday-Friday: 7am-8pm<br />Saturday-Sunday: 8am-9pm</p>
              </div>
            </div>
            <div className="info-item">
              <i className="fas fa-phone"></i>
              <div>
                <h3>Contact</h3>
                <p>(415) 555-0123<br />hello@cafeandbloom.com</p>
              </div>
            </div>
            <div className="social-links">
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
          <div className="contact-form">
            <form id="reservationForm">
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Phone Number" />
              </div>
              <div className="form-group">
                <textarea placeholder="Special Requests" rows="4"></textarea>
              </div>
              <button type="submit" className="btn primary-btn">
                Book a Table
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;