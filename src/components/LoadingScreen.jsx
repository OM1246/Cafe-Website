import React, { useState, useEffect } from 'react';

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Simulate loading progress
    let progressValue = 0;
    const interval = setInterval(() => {
      progressValue += Math.floor(Math.random() * 10) + 1;
      if (progressValue >= 100) {
        progressValue = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsVisible(false);
        }, 500);
      }
      setProgress(progressValue);
    }, 100);

    // Also hide loading screen when window loads
    const handleLoad = () => {
      if (progressValue < 100) {
        setProgress(100);
        setTimeout(() => {
          setIsVisible(false);
        }, 500);
      }
    };

    window.addEventListener("load", handleLoad);

    return () => {
      clearInterval(interval);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="loading-screen">
      <div className="coffee-loader">
        <div className="cup">
          <div className="liquid"></div>
          <div className="steam">
            <div className="steam-bubble"></div>
            <div className="steam-bubble"></div>
            <div className="steam-bubble"></div>
          </div>
        </div>
      </div>
      <div className="loading-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="loading-text">
          Brewing your experience... <span className="progress-percent">{progress}%</span>
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;