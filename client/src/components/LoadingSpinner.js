import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ message = "Generating your recipe...", type = "default" }) => {
  const getLoadingMessage = () => {
    switch (type) {
      case 'recipe':
        return "🤖 Chef is cooking up something delicious...";
      case 'remix':
        return "🎨 Creating an exciting twist on your dish...";
      case 'fix':
        return "🔧 Finding the perfect solution for your dish...";
      case 'mood':
        return "😋 Matching recipes to your mood...";
      case 'quick':
        return "⚡ Finding quick recipes for you...";
      default:
        return message;
    }
  };

  return (
    <div className="loading-spinner-container">
      <div className="loading-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      <div className="loading-message">
        <p className="loading-text">{getLoadingMessage()}</p>
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;