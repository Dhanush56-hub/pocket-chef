import React from 'react';
import './RecipeCard.css';

const RecipeCard = ({ recipe, onCook, showMatch = false, isFavorite = false, onToggleFavorite }) => {
  // Handle both database recipes and generated recipes
  const ingredients = recipe.ingredientsUsed || recipe.requiredIngredients || recipe.ingredients || [];
  const hasRequiredOptional = recipe.requiredIngredients && recipe.optionalIngredients;
  
  return (
    <div className="recipe-card card">
      <div className="recipe-header">
        <h3>{recipe.name}</h3>
        <div className="recipe-actions">
          {onToggleFavorite && (
            <button
              type="button"
              className={`favorite-btn ${isFavorite ? 'active' : ''}`}
              onClick={() => onToggleFavorite(recipe)}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              title={isFavorite ? 'Remove from Fav' : 'Add to Fav'}
            >
              <span className="favorite-icon" aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>
            </button>
          )}

          {showMatch && recipe.matchPercentage !== undefined && (
            <div className="match-info">
            <span className="match-badge">{recipe.matchPercentage}% match</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="recipe-meta">
        <span className="meta-item">⏱️ {recipe.timeRequired} min</span>
        <span className="meta-item">📊 {recipe.difficulty}</span>
        {recipe.type && <span className="meta-item">🍽️ {recipe.type}</span>}
        {recipe.cookingMethod && (
          <span className="meta-item">🔥 {recipe.cookingMethod}</span>
        )}
      </div>

      <div className="recipe-ingredients">
        {hasRequiredOptional ? (
          <>
            <strong>Required:</strong>
            <div className="ingredient-tags">
              {recipe.requiredIngredients.slice(0, 3).map((ing, idx) => (
                <span key={idx} className="ingredient-tag required">{ing.name}</span>
              ))}
              {recipe.requiredIngredients.length > 3 && (
                <span className="ingredient-tag">+{recipe.requiredIngredients.length - 3} more</span>
              )}
            </div>
            {recipe.optionalIngredients && recipe.optionalIngredients.length > 0 && (
              <>
                <strong className="optional-label">Optional:</strong>
                <div className="ingredient-tags">
                  {recipe.optionalIngredients.slice(0, 2).map((ing, idx) => (
                    <span key={idx} className="ingredient-tag optional">{ing.name}</span>
                  ))}
                  {recipe.optionalIngredients.length > 2 && (
                    <span className="ingredient-tag optional">+{recipe.optionalIngredients.length - 2} more</span>
                  )}
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <strong>Ingredients Used:</strong>
            <div className="ingredient-tags">
              {ingredients.slice(0, 5).map((ing, idx) => (
                <span key={idx} className="ingredient-tag">
                  {typeof ing === 'string' ? ing : ing.name}
                </span>
              ))}
              {ingredients.length > 5 && (
                <span className="ingredient-tag">+{ingredients.length - 5} more</span>
              )}
            </div>
          </>
        )}
      </div>

      <button 
        className="btn btn-primary cook-btn"
        onClick={() => onCook(recipe)}
      >
        👨‍🍳 Cook This
      </button>
    </div>
  );
};

export default RecipeCard;
