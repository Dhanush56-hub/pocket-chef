import React, { useState } from 'react';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';
import { useNavigate, Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import './FeaturePage.css';

const QuickCook = () => {
  const [ingredients, setIngredients] = useState('');
  const [timeLimit, setTimeLimit] = useState('20');
  const [cookingMethod, setCookingMethod] = useState('any');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleSearch = async (e) => {
    e.preventDefault();

    setLoading(true);
    setHasSearched(true);
    try {
      const ingredientList = ingredients 
        ? ingredients.split(',').map(i => i.trim()).filter(i => i)
        : [];
      
      const response = await axios.post('/api/quick-cook', {
        ingredients: ingredientList,
        timeLimit: parseInt(timeLimit),
        cookingMethod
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
    <div className="feature-page quick-cook-page">
      <div className="container">
        <Link to="/" className="back-home-link">← Back to Home</Link>
        <div className="page-header">
          <h1>⚡ Quick Cooking</h1>
          <p>Fast recipes when you're short on time!</p>
        </div>

        <form onSubmit={handleSearch} className="search-form card">
          <div className="form-group">
            <label>Time Available:</label>
            <div className="time-options">
              {['5', '10', '20'].map((time) => (
                <button
                  key={time}
                  type="button"
                  className={`option-btn ${timeLimit === time ? 'active' : ''}`}
                  onClick={() => setTimeLimit(time)}
                >
                  {time} min
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Cooking Method:</label>
            <select 
              className="form-select"
              value={cookingMethod}
              onChange={(e) => setCookingMethod(e.target.value)}
            >
              <option value="any">Any Method</option>
              <option value="pan">Pan / Tawa Only</option>
              <option value="no-gas">No Gas (Cold / No Cook)</option>
              <option value="kettle">Kettle Only</option>
              <option value="microwave">Microwave Only</option>
              <option value="pressure-cooker">Pressure Cooker</option>
              <option value="induction">Induction Cooktop</option>
              <option value="oven">Oven / OTG</option>
              <option value="air-fryer">Air Fryer</option>
              <option value="toaster">Toaster / Sandwich Maker</option>
              <option value="boil">Boiling Only</option>
              <option value="steam">Steaming</option>
              <option value="one-pot">One Pot / One Pan</option>
            </select>
          </div>

          <div className="form-group">
            <label>Ingredients (optional):</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., bread, eggs, noodles"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '⚡ Finding...' : '⚡ Find Quick Recipes'}
          </button>
        </form>

        {recipes.length > 0 && (
          <div className="results-section">
            <h2>Found {recipes.length} quick recipe(s)! ⚡</h2>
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

        {!loading && hasSearched && recipes.length === 0 && (
          <div className="no-results">
            <p>Try searching with different criteria!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickCook;
