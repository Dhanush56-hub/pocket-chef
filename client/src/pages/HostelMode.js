import React, { useState } from 'react';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';
import { useNavigate, Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import './FeaturePage.css';

const HostelMode = () => {
  const [constraints, setConstraints] = useState([]);
  const [ingredients, setIngredients] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const constraintOptions = [
    { value: 'onePan', label: 'One Pan Only', icon: '🍳' },
    { value: 'noFridge', label: 'No Fridge', icon: '📦' },
    { value: 'lowBudget', label: 'Low Budget', icon: '💰' },
    { value: 'noGas', label: 'No Gas', icon: '⚡' },
    { value: 'kettleOnly', label: 'Kettle Only', icon: '🫖' },
    { value: 'noKitchen', label: 'No Kitchen Access', icon: '🚫' },
    { value: 'quickMeal', label: 'Under 10 Mins', icon: '⏱️' },
    { value: 'lateNight', label: 'Late Night Snack', icon: '🌙' },
    { value: 'sharedUtensils', label: 'Minimal Utensils', icon: '🥄' }
  ];

  const toggleConstraint = (constraint) => {
    setConstraints(prev => 
      prev.includes(constraint)
        ? prev.filter(c => c !== constraint)
        : [...prev, constraint]
    );
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (constraints.length === 0) {
      alert('Please select at least one constraint!');
      return;
    }

    setLoading(true);
    setHasSearched(true);
    try {
      const ingredientList = ingredients 
        ? ingredients.split(',').map(i => i.trim()).filter(i => i)
        : [];
      
      const response = await axios.post('/api/hostel-mode', {
        constraints,
        ingredients: ingredientList
      });
      setRecipes(response.data);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      alert('Failed to fetch recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCook = (recipe) => {
    navigate(`/cook/${recipe._id}`, { state: { recipe } });
  };

  return (
    <div className="feature-page hostel-mode-page">
      <div className="container">
        <Link to="/" className="back-home-link">← Back to Home</Link>
        <div className="page-header">
          <h1>🎒 Hostel / Bachelor Mode</h1>
          <p>Cooking with limited resources? We got you covered!</p>
        </div>

        <form onSubmit={handleSearch} className="search-form card">
          <div className="form-group">
            <label>Select Your Constraints:</label>
            <div className="constraint-grid">
              {constraintOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`constraint-card ${constraints.includes(option.value) ? 'active' : ''}`}
                  onClick={() => toggleConstraint(option.value)}
                >
                  <div className="constraint-icon">{option.icon}</div>
                  <div className="constraint-label">{option.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Ingredients (optional):</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., bread, eggs, maggi"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '🔍 Finding...' : '🔍 Find Hostel-Friendly Recipes'}
          </button>
        </form>

        {recipes.length > 0 && (
          <div className="results-section">
            <h2>Found {recipes.length} hostel-friendly recipe(s)! 🎉</h2>
            <div className="recipes-grid">
              {recipes.map((recipe, idx) => (
                <RecipeCard 
                  key={recipe._id || idx} 
                  recipe={recipe} 
                  onCook={handleCook}
                  isFavorite={isFavorite(recipe)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          </div>
        )}

        {!loading && hasSearched && recipes.length === 0 && constraints.length > 0 && (
          <div className="no-results">
            <p>No recipes found. Try different constraints or add ingredients!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HostelMode;
