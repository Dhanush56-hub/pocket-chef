import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFavorites } from '../hooks/useFavorites';
import './StepByCook.css';

const StepByCook = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [recipe, setRecipe] = useState(location.state?.recipe || null);
  const [currentStep, setCurrentStep] = useState(0);
  const [timer, setTimer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    // Skip fetching if it's an AI-generated recipe (passed via state)
    if (!recipe && id !== 'remix' && !id.startsWith('ai-recipe-')) {
      fetchRecipe();
    }
  }, [id, recipe]);

  useEffect(() => {
    let interval;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            alert('⏰ Timer finished!');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  const fetchRecipe = async () => {
    try {
      const response = await axios.get(`/api/recipes/${id}`);
      setRecipe(response.data);
    } catch (error) {
      console.error('Error fetching recipe:', error);
      alert('Recipe not found!');
      navigate('/');
    }
  };

  const startTimer = (minutes) => {
    setTimeLeft(minutes * 60);
    setIsTimerRunning(true);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    if (currentStep < recipe.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleDone = () => {
    alert('🎉 Congratulations! Enjoy your meal!');
    navigate('/');
  };

  if (!recipe) {
    return (
      <div className="loading-screen">
        <p>Loading recipe...</p>
      </div>
    );
  }

  // Ensure steps array exists
  if (!recipe.steps || !Array.isArray(recipe.steps) || recipe.steps.length === 0) {
    return (
      <div className="loading-screen">
        <p>⚠️ Recipe format error. Please go back and try again.</p>
        <button onClick={() => navigate(-1)}>← Go Back</button>
      </div>
    );
  }

  const isLastStep = currentStep === recipe.steps.length - 1;
  const progress = ((currentStep + 1) / recipe.steps.length) * 100;

  return (
    <div className="cook-mode">
      <div className="cook-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <button
          type="button"
          className={`fav-btn ${recipe && isFavorite(recipe) ? 'active' : ''}`}
          onClick={() => recipe && toggleFavorite(recipe)}
        >
          {recipe && isFavorite(recipe) ? '♥ Saved' : '♡ Fav'}
        </button>
        <h2>{recipe.name}</h2>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="step-counter">
          Step {currentStep + 1} of {recipe.steps.length}
        </p>
      </div>

      <div className="cook-content">
        <div className="ingredients-sidebar card">
          <h3>🧺 Ingredients</h3>
          <ul className="ingredients-list">
            {(recipe.ingredientsUsed || recipe.requiredIngredients || recipe.ingredients || []).map((ing, idx) => (
              <li key={idx}>
                <span className="ing-name">
                  {typeof ing === 'string' ? ing : ing.name}
                </span>
                {typeof ing === 'object' && ing.quantity && (
                  <span className="ing-qty">{ing.quantity}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="step-container">
          <div className="step-card card">
            <div className="step-number">Step {currentStep + 1}</div>
            <p className="step-text">{recipe.steps[currentStep]}</p>

            {/* Timer Section */}
            <div className="timer-section">
              {timeLeft > 0 && (
                <div className="timer-display">
                  <span className="timer-icon">⏱️</span>
                  <span className="timer-time">{formatTime(timeLeft)}</span>
                </div>
              )}
              
              {!isTimerRunning && (
                <div className="timer-buttons">
                  <button className="timer-btn" onClick={() => startTimer(2)}>
                    2 min
                  </button>
                  <button className="timer-btn" onClick={() => startTimer(5)}>
                    5 min
                  </button>
                  <button className="timer-btn" onClick={() => startTimer(10)}>
                    10 min
                  </button>
                </div>
              )}
            </div>

            <div className="step-actions">
              <button 
                className="btn btn-secondary"
                onClick={handlePrevious}
                disabled={currentStep === 0}
              >
                ← Previous
              </button>

              {!isLastStep ? (
                <button 
                  className="btn btn-primary"
                  onClick={handleNext}
                >
                  Next →
                </button>
              ) : (
                <button 
                  className="btn btn-primary"
                  onClick={handleDone}
                >
                  🎉 Done!
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepByCook;
