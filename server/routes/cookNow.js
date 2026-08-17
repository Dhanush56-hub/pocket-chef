const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');

// What Can I Cook Right Now?
router.post('/', async (req, res) => {
  try {
    const { ingredients } = req.body;
    
    if (!ingredients || ingredients.length === 0) {
      return res.status(400).json({ message: 'Please provide ingredients' });
    }

    // Normalize user ingredients to lowercase
    const userIngredients = ingredients.map(ing => ing.toLowerCase().trim());

    // Get all recipes
    const recipes = await Recipe.find({});

    // STRICT MATCHING: Recipe valid ONLY if requiredIngredients ⊆ userIngredients
    const validRecipes = recipes
      .map(recipe => {
        // Get required and optional ingredients
        const required = (recipe.requiredIngredients || recipe.ingredients || [])
          .map(ing => ing.name.toLowerCase());
        const optional = (recipe.optionalIngredients || [])
          .map(ing => ing.name.toLowerCase());
        
        // Check if ALL required ingredients are in user's list
        const hasAllRequired = required.every(reqIng => 
          userIngredients.some(userIng => 
            reqIng.includes(userIng) || userIng.includes(reqIng)
          )
        );
        
        // Calculate how many user ingredients are used
        const usedCount = userIngredients.filter(userIng =>
          required.some(reqIng => reqIng.includes(userIng) || userIng.includes(reqIng)) ||
          optional.some(optIng => optIng.includes(userIng) || userIng.includes(optIng))
        ).length;
        
        // Calculate match percentage
        const matchPercentage = (usedCount / userIngredients.length) * 100;
        
        return {
          recipe,
          hasAllRequired,
          requiredCount: required.length,
          optionalCount: optional.length,
          usedCount,
          matchPercentage: Math.round(matchPercentage),
          allIngredients: [...(recipe.requiredIngredients || recipe.ingredients || []), 
                          ...(recipe.optionalIngredients || [])]
        };
      })
      // STRICT FILTER: Only show if user has ALL required ingredients
      .filter(item => item.hasAllRequired)
      // Sort by: recipes using most of user's ingredients first
      .sort((a, b) => {
        // Prefer recipes that use more of user's ingredients
        if (b.usedCount !== a.usedCount) return b.usedCount - a.usedCount;
        // Then prefer recipes with fewer required ingredients
        if (a.requiredCount !== b.requiredCount) return a.requiredCount - b.requiredCount;
        // Then by match percentage
        return b.matchPercentage - a.matchPercentage;
      })
      .map(item => ({
        ...item.recipe.toObject(),
        matchPercentage: item.matchPercentage,
        requiredCount: item.requiredCount,
        optionalCount: item.optionalCount,
        usedCount: item.usedCount,
        // Show combined ingredients for display
        ingredients: item.allIngredients
      }));

    res.json(validRecipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
