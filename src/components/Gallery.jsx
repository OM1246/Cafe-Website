import React from 'react';

const Gallery = () => {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="section-header">
          <h2>Gallery</h2>
          <div className="divider"></div>
          <p>A visual journey through our space</p>
        </div>
        <div className="gallery-grid">
          <div className="gallery-item">
            <div className="gallery-3d">
              <img
                src="https://i.pinimg.com/originals/9d/03/fb/9d03fb8d48a2ac51fea1b27a4101a479.png"
                alt="Cafe Interior"
              />
              <div className="gallery-overlay">
                <i className="fas fa-search-plus"></i>
              </div>
            </div>
          </div>
          <div className="gallery-item">
            <div className="gallery-3d">
              <img
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
                alt="Coffee Bar"
              />
              <div className="gallery-overlay">
                <i className="fas fa-search-plus"></i>
              </div>
            </div>
          </div>
          <div className="gallery-item">
            <div className="gallery-3d">
              <img
                src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
                alt="Floral Arrangement"
              />
              <div className="gallery-overlay">
                <i className="fas fa-search-plus"></i>
              </div>
            </div>
          </div>
          <div className="gallery-item">
            <div className="gallery-3d">
              <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
                alt="Coffee Beans"
              />
              <div className="gallery-overlay">
                <i className="fas fa-search-plus"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;