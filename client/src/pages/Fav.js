import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { useFavorites } from '../hooks/useFavorites';
import './FeaturePage.css';

const Fav = () => {
  const navigate = useNavigate();
  const { favorites, isFavorite, toggleFavorite, clearFavorites } = useFavorites();

  const handleCook = (recipe) => {
    navigate(`/cook/${recipe._id || 'fav'}`, { state: { recipe } });
  };

  return (
    <div className="feature-page">
      <div className="container">
        <Link to="/" className="back-home-link">← Back to Home</Link>
        <div className="page-header">
          <h1>Fav</h1>
          <p>Your saved recipes are here.</p>
        </div>

        {favorites.length > 0 && (
          <div className="search-form card" style={{ marginBottom: '24px' }}>
            <p style={{ marginBottom: '12px' }}>Saved: <strong>{favorites.length}</strong> recipe{favorites.length > 1 ? 's' : ''}</p>
            <button type="button" className="btn btn-outline" onClick={clearFavorites}>
              Clear All Favorites
            </button>
          </div>
        )}

        {favorites.length > 0 ? (
          <div className="results-section">
            <div className="recipes-grid">
              {favorites.map((recipe, idx) => (
                <RecipeCard
                  key={recipe.favoriteKey || recipe._id || idx}
                  recipe={recipe}
                  onCook={handleCook}
                  isFavorite={isFavorite(recipe)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <p>No favorites yet. Tap the ❤️ button on any recipe from the feature pages.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Fav;
