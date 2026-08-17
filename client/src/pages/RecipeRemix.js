import React, { useState } from 'react';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../hooks/useToast';
import { useFavorites } from '../hooks/useFavorites';
import './FeaturePage.css';

const RecipeRemix = () => {
  const [customDish, setCustomDish] = useState('');
  const [remixType, setRemixType] = useState('');
  const [remixedRecipe, setRemixedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isFavorite, toggleFavorite } = useFavorites();

  const remixOptions = [
    { value: 'spicy', label: 'Spicy Version', icon: '🌶️' },
    { value: 'healthy', label: 'Healthy Version', icon: '🥗' },
    { value: 'street-style', label: 'Street-Style', icon: '🍜' },
    { value: 'kids', label: 'Kids Version', icon: '👶' },
    { value: 'vegan', label: 'Vegan Version', icon: '🌱' },
    { value: 'protein', label: 'High Protein', icon: '💪' },
    { value: 'low-carb', label: 'Low Carb / Keto', icon: '🥑' },
    { value: 'fusion', label: 'Fusion Twist', icon: '🌍' },
    { value: 'gourmet', label: 'Gourmet Style', icon: '👨‍🍳' },
    { value: 'budget', label: 'Budget Friendly', icon: '💰' },
    { value: 'quick', label: 'Quick Version', icon: '⚡' },
    { value: 'cheesy', label: 'Extra Cheesy', icon: '🧀' }
  ];

  const handleRemix = async () => {
    const hasRecipe = customDish.trim();
    if (!hasRecipe || !remixType) {
      alert('Please enter a dish name and select a remix type!');
      return;
    }

    setLoading(true);
    try {
      // Custom dish - send to generic remix endpoint
      const response = await axios.post('/api/remix', {
        recipe: { name: customDish.trim(), ingredientsUsed: [] },
        remixType
      });
      setRemixedRecipe(response.data);
      toast.success('🎨 Recipe remix created! Time to try something new!');
    } catch (error) {
      console.error('Error remixing recipe:', error);
      toast.error('Failed to remix recipe. Please try again!');
    } finally {
      setLoading(false);
    }
  };

  const handleCook = (recipe) => {
    navigate(`/cook/${recipe._id || 'remix'}`, { state: { recipe } });
  };

  return (
    <div className="feature-page remix-page">
      <div className="container">
        <Link to="/" className="back-home-link">← Back to Home</Link>
        <div className="page-header">
          <h1>🎨 Recipe Remix</h1>
          <p>Transform any dish into exciting variations!</p>
        </div>

        <div className="remix-section">
          <div className="remix-step-card">
            <h3>Step 1: What dish do you want to remix?</h3>
            
            <input
              type="text"
              className="remix-input"
              placeholder="e.g., Maggi, Poha, Dal Rice, Sandwich..."
              value={customDish}
              onChange={(e) => { setCustomDish(e.target.value); setRemixedRecipe(null); }}
            />
          </div>

          {customDish.trim() && (
            <div className="remix-step-card">
              <h3>Step 2: Choose Remix Style</h3>
              <div className="remix-grid-compact">
                {remixOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`remix-card-compact ${remixType === option.value ? 'active' : ''}`}
                    onClick={() => setRemixType(option.value)}
                  >
                    <div className="remix-icon-compact">{option.icon}</div>
                    <div className="remix-label-compact">{option.label}</div>
                  </button>
                ))}
              </div>
              
              <button 
                className="btn btn-primary remix-create-btn"
                onClick={handleRemix}
                disabled={loading || !remixType}
              >
                {loading ? '🎨 Remixing...' : '🎨 Create Remix'}
              </button>
            </div>
          )}
        </div>

        {remixedRecipe && (
          <div className="results-section">
            <h2>✨ Your Remixed Recipe! ✨</h2>
            <RecipeCard 
              recipe={remixedRecipe} 
              onCook={handleCook}
              isFavorite={isFavorite(remixedRecipe)}
              onToggleFavorite={toggleFavorite}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeRemix;
