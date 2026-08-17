import React from 'react';
import { Link } from 'react-router-dom';
import './FeaturePage.css';

const AboutUs = () => {
  const features = [
    {
      title: 'What Can I Cook?',
      description: 'Enter the ingredients you already have, and Pocket Chef suggests recipes you can make right now.'
    },
    {
      title: 'Quick Cooking',
      description: 'Get fast meal ideas when you are short on time and need something simple in minutes.'
    },
    {
      title: 'Mood-Based',
      description: 'Pick your mood and get recipe suggestions that match how you feel today.'
    },
    {
      title: 'Fix My Dish',
      description: 'If something goes wrong while cooking, get practical fixes to save your dish.'
    },
    {
      title: 'Hostel Mode',
      description: 'Find recipes made for limited tools, small budgets, and basic ingredients.'
    },
    {
      title: 'Recipe Remix',
      description: 'Turn one recipe into creative variations so you can try new versions easily.'
    }
  ];

  return (
    <div className="feature-page about-us-page">
      <div className="container">
        <Link to="/" className="back-home-link">← Back to Home</Link>
        <div className="page-header">
          <h1>About Us</h1>
          <p>Pocket Chef helps you decide what to cook quickly with practical, simple cooking flows.</p>
        </div>

        <div className="card about-us-card">
          <p>
            This app is designed for students, bachelors, and busy people who want useful recipe ideas
            without overthinking. Pick a feature, add your input, and get straight-to-the-point cooking help.
          </p>

          <h3 className="about-us-title">Our 6 Features</h3>

          <div className="about-us-grid">
            {features.map((feature) => (
              <div key={feature.title} className="about-us-item">
                <strong>{feature.title}</strong>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
