import React from 'react';
import '../style.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import BackgroundElements from './components/BackgroundElements';
import useCafeInteractions from './hooks/useCafeInteractions';

function App() {
  useCafeInteractions();
  
  return (
    <div className="App">
      <LoadingScreen />
      <BackgroundElements />
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Contact />
      <Footer />
      {/* Modal for gallery images */}
      <div className="modal" id="imageModal">
        <span className="close">&times;</span>
        <div className="modal-content">
          <img id="modalImage" src="" alt="" />
        </div>
      </div>
    </div>
  );
}

export default App;