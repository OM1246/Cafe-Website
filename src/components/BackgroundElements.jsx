import React, { useEffect } from 'react';

const BackgroundElements = () => {
  useEffect(() => {
    // Custom cursor
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (cursor && follower) {
      let posX = 0, posY = 0;
      let mouseX = 0, mouseY = 0;
      
      const updateCursor = () => {
        posX += (mouseX - posX) / 9;
        posY += (mouseY - posY) / 9;
        
        follower.style.left = `${posX - 12}px`;
        follower.style.top = `${posY - 12}px`;
        
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
        
        requestAnimationFrame(updateCursor);
      };
      
      updateCursor();
      
      const handleMouseMove = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      };
      
      document.addEventListener('mousemove', handleMouseMove);
      
      // Cursor effects on interactive elements
      const interactiveElements = document.querySelectorAll('a, button, .menu-item, .gallery-item');
      
      const handleMouseEnter = () => {
        cursor.classList.add('hover');
        follower.classList.add('hover');
      };
      
      const handleMouseLeave = () => {
        cursor.classList.remove('hover');
        follower.classList.remove('hover');
      };
      
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        interactiveElements.forEach(el => {
          el.removeEventListener('mouseenter', handleMouseEnter);
          el.removeEventListener('mouseleave', handleMouseLeave);
        });
      };
    }
  }, []);

  return (
    <>
      {/* Decorative background elements */}
      <div className="bg-elements">
        <div className="bg-element bg-element-1"></div>
        <div className="bg-element bg-element-2"></div>
        <div className="bg-element bg-element-3"></div>
        {/* Additional floating particles */}
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
        <div className="particle particle-5"></div>
      </div>
      {/* Custom cursor */}
      <div className="custom-cursor"></div>
      <div className="cursor-follower"></div>
    </>
  );
};

export default BackgroundElements;