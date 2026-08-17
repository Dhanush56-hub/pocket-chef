import React, { useState } from 'react';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';
import { useNavigate, Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import './FeaturePage.css';

const MoodCook = () => {
  const [selectedMood, setSelectedMood] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const moods = [
    { value: 'lazy', label: 'Lazy', icon: '😴', desc: 'Minimal effort recipes' },
    { value: 'sick', label: 'Sick', icon: '🤧', desc: 'Comfort & healing food' },
    { value: 'craving', label: 'Craving', icon: '😋', desc: 'Tasty & satisfying' },
    { value: 'healthy', label: 'Healthy', icon: '💪', desc: 'Nutritious meals' },
    { value: 'budget', label: 'Budget', icon: '💰', desc: 'Affordable options' }
  ];

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!selectedMood) {
      alert('Please select a mood!');
      return;
    }

    setLoading(true);
    setHasSearched(true);
    try {
      const ingredientList = ingredients 
        ? ingredients.split(',').map(i => i.trim()).filter(i => i)
        : [];
      
      const response = await axios.post('/api/mood-cook', {
        mood: selectedMood,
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
    <div className="feature-page mood-cook-page">
      <div className="container">
        <Link to="/" className="back-home-link">← Back to Home</Link>
        <div className="page-header">
          <h1>😊 Mood-Based Cooking</h1>
          <p>What's your mood today? We'll suggest the perfect dish!</p>
        </div>

        <form onSubmit={handleSearch} className="search-form card">
          <div className="form-group">
            <label>Select Your Mood:</label>
            <div className="mood-grid">
              {moods.map((mood) => (
                <button
                  key={mood.value}
                  type="button"
                  className={`mood-card ${selectedMood === mood.value ? 'active' : ''}`}
                  onClick={() => setSelectedMood(mood.value)}
                >
                  <div className="mood-icon">{mood.icon}</div>
                  <div className="mood-label">{mood.label}</div>
                  <div className="mood-desc">{mood.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Ingredients (optional):</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., rice, vegetables, chicken"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '🔍 Finding...' : '🔍 Find Recipes'}
          </button>
        </form>

        {recipes.length > 0 && (
          <div className="results-section">
            <h2>Perfect for your mood! 🎉</h2>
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

        {!loading && hasSearched && recipes.length === 0 && selectedMood && (
          <div className="no-results">
            <p>No recipes found for this mood. Try different ingredients!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoodCook;
