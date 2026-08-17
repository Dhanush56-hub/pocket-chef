import React, { useState } from 'react';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../hooks/useToast';
import { useFavorites } from '../hooks/useFavorites';
import './FeaturePage.css';

const CookNow = () => {
  const [ingredients, setIngredients] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!ingredients.trim()) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const ingredientList = ingredients.split(',').map(i => i.trim()).filter(i => i);
      const response = await axios.post('/api/cook-now', {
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
    <div className="feature-page cook-now-page">
      <div className="container">
        <Link to="/" className="back-home-link">← Back to Home</Link>
        <div className="page-header">
          <h1>🥘 What Can I Cook Right Now?</h1>
          <p>Tell us what ingredients you have, we'll suggest recipes!</p>
        </div>

        <form onSubmit={handleSearch} className="search-form card">
          <div className="form-group">
            <label>Enter ingredients (comma separated):</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., rice, eggs, onion, tomato"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '🔍 Searching...' : '🔍 Find Recipes'}
          </button>
        </form>

        {recipes.length > 0 && (
          <div className="results-section">
            <h2>🎉 Found {recipes.length} recipe{recipes.length > 1 ? 's' : ''} using ONLY your ingredients!</h2>
            <div className="recipes-grid">
              {recipes.map((recipe, idx) => (
                <RecipeCard 
                  key={recipe._id || idx} 
                  recipe={recipe} 
                  onCook={handleCook}
                  showMatch={false}
                  isFavorite={isFavorite(recipe)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          </div>
        )}

        {!loading && hasSearched && recipes.length === 0 && ingredients && (
          <div className="no-results">
            <p>😕 No recipes found that can be cooked with only these ingredients.</p>
            <p className="hint">💡 Try adding more common ingredients like: eggs, bread, rice, noodles, potato</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookNow;
