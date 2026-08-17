import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <h3>🍳 Pocket Chef</h3>
            <p>Your smart kitchen companion. Cook anything, anytime, with whatever you have!</p>
          </div>

          <div className="footer-links">
            <h4>Features</h4>
            <ul>
              <li><Link to="/cook-now">🥘 What Can I Cook?</Link></li>
              <li><Link to="/quick-cook">⚡ Quick Cooking</Link></li>
              <li><Link to="/mood-cook">😋 Mood Based Cook</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>More</h4>
            <ul>
              <li><Link to="/fix-dish">🔧 Fix My Dish</Link></li>
              <li><Link to="/hostel-mode">🏠 Hostel Mode</Link></li>
              <li><Link to="/remix">🎨 Recipe Remix</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Made with ❤️ by Pocket Chef Team</p>
          <p className="footer-copy">&copy; {new Date().getFullYear()} Pocket Chef. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;