import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useToast } from '../hooks/useToast';
import './FeaturePage.css';

const FixDish = () => {
  const [selectedProblem, setSelectedProblem] = useState('');
  const [dishType, setDishType] = useState('general');
  const [solution, setSolution] = useState(null);
  const [loading, setLoading] = useState(false);
  const [customDish, setCustomDish] = useState('');
  const { toast } = useToast();

  const problems = [
    { value: 'too-salty', label: 'Too Salty', icon: '🧂' },
    { value: 'too-spicy', label: 'Too Spicy', icon: '🌶️' },
    { value: 'too-sour', label: 'Too Sour', icon: '🍋' },
    { value: 'too-watery', label: 'Too Watery', icon: '💧' },
    { value: 'too-sweet', label: 'Too Sweet', icon: '🍯' },
    { value: 'burnt', label: 'Burnt', icon: '🔥' }
  ];

  const handleGetFix = async (e) => {
    e.preventDefault();
    if (!selectedProblem) {
      alert('Please select a problem!');
      return;
    }

    const dishName = customDish.trim();

    setLoading(true);
    try {
      const response = await axios.post('/api/fix-dish', {
        problem: selectedProblem,
        dishType,
        description: dishName // Send dish name as description
      });
      setSolution(response.data);
      toast.success('🔧 Solution found! Your dish will be saved!');
    } catch (error) {
      console.error('Error fetching fix:', error);
      toast.error('Failed to get fix. Please try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feature-page fix-dish-page">
      <div className="container">
        <Link to="/" className="back-home-link">← Back to Home</Link>
        <div className="page-header">
          <h1>🔧 Fix My Dish</h1>
          <p>Rescue your cooking disasters with instant fixes!</p>
        </div>

        <form onSubmit={handleGetFix} className="search-form">
          {/* Step 1: Enter Dish Name */}
          <div className="remix-step-card">
            <h3>Step 1: What dish needs fixing?</h3>
            
            <input
              type="text"
              className="remix-input"
              placeholder="e.g., Butter Chicken, Dal Tadka, Biryani, Pasta..."
              value={customDish}
              onChange={(e) => { setCustomDish(e.target.value); setSolution(null); }}
            />
          </div>

          {/* Step 2: Select Problem */}
          <div className="remix-step-card">
            <h3>Step 2: What's the problem?</h3>
            <div className="problem-grid">
              {problems.map((problem) => (
                <button
                  key={problem.value}
                  type="button"
                  className={`problem-card ${selectedProblem === problem.value ? 'active' : ''}`}
                  onClick={() => setSelectedProblem(problem.value)}
                >
                  <div className="problem-icon">{problem.icon}</div>
                  <div className="problem-label">{problem.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Optional Dish Type */}
          <div className="remix-step-card">
            <h3>Step 3: Dish Type (optional)</h3>
            <select 
              className="remix-select"
              value={dishType}
              onChange={(e) => setDishType(e.target.value)}
            >
              <option value="general">General / Any Dish</option>
              <option value="curry">Curry</option>
              <option value="dal">Dal / Lentils</option>
              <option value="sabzi">Sabzi / Vegetables</option>
              <option value="rice">Rice</option>
              <option value="biryani">Biryani / Pulao</option>
              <option value="roti">Roti / Bread</option>
              <option value="pasta">Pasta</option>
              <option value="noodles">Noodles</option>
              <option value="soup">Soup</option>
              <option value="gravy">Gravy Dish</option>
              <option value="stir-fry">Stir Fry</option>
              <option value="fried">Fried Items</option>
              <option value="baked">Baked Items</option>
              <option value="dessert">Dessert / Sweet</option>
              <option value="salad">Salad</option>
              <option value="sandwich">Sandwich / Wrap</option>
              <option value="eggs">Eggs</option>
              <option value="meat">Meat / Chicken</option>
              <option value="seafood">Seafood / Fish</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary remix-create-btn" 
            disabled={loading || !selectedProblem}
          >
            {loading ? '🔧 Getting Fix...' : '🔧 Get Instant Fix'}
          </button>
        </form>

        {solution && (
          <div className="solution-section card">
            <h2>💡 Quick Fixes:</h2>
            <p className="solution-problem">
              Problem: <strong>{solution.problem.replace(/-/g, ' ').toUpperCase()}</strong>
            </p>
            <div className="solutions-list">
              {solution.solutions
                .sort((a, b) => a.priority - b.priority)
                .map((sol, idx) => (
                  <div key={idx} className="solution-item">
                    <span className="solution-number">{idx + 1}</span>
                    <p className="solution-tip">{sol.tip}</p>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FixDish;
