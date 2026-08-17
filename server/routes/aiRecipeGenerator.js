const express = require('express');
const router = express.Router();
const { parseResponse } = require('../utils/aiHelper');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Recipe Generator - Uses Google Gemini
router.post('/', async (req, res) => {
  try {
    const { ingredients } = req.body;
    
    if (!ingredients || ingredients.length === 0) {
      return res.status(400).json({ message: 'Please provide ingredients' });
    }

    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_api_key_here') {
      return res.status(500).json({ 
        message: 'Recipe service not configured. Please add GEMINI_API_KEY to .env' 
      });
    }

    // Clean ingredient list
    const ingredientList = ingredients
      .map(ing => ing.toLowerCase().trim())
      .filter(ing => ing.length > 0);

    console.log('🤖 Calling Google Gemini for:', ingredientList.join(', '));

    // Generate recipes using Gemini
    const recipes = await callGeminiAPI(ingredientList);
    
    // Add temporary IDs
    const recipesWithIds = recipes.map((recipe, index) => ({
      ...recipe,
      _id: `recipe-${Date.now()}-${index}`,
      isGenerated: true
    }));
    
    console.log('✅ Gemini generated', recipesWithIds.length, 'recipes!');
    res.json(recipesWithIds);
    
  } catch (error) {
    console.error('❌ Gemini Error:', error.message);
    res.status(500).json({ 
      message: 'Recipe generation failed. Try again.',
      error: error.message
    });
  }
});

// Direct HTTP call to Gemini API (uses v1 endpoint, NOT v1beta)
async function callGeminiAPI(ingredients) {
  const prompt = `Create 2 easy recipes using: ${ingredients.join(', ')}.
Can add common items like salt, oil, water.

Use SIMPLE ENGLISH - talk like helping a friend:
- Use basic words: cook, mix, add, heat
- Short, clear steps
- No fancy cooking terms
- Make it easy to follow

Return ONLY JSON:
[{"name":"Simple Recipe Name","ingredientsUsed":["a","b"],"steps":["Step 1 - easy words","Step 2 - simple way"],"type":"Meal","difficulty":"Easy","timeRequired":15,"servings":1}]`;

  // Try gemini-2.5-flash first (2.0 models are rate-limited)
  const models = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];

  let lastError = null;

  for (const modelName of models) {
    try {
      console.log(`🔍 Trying model: ${modelName}...`);
      
      const url = `https://generativelanguage.googleapis.com/v1/models/${modelName}:generateContent?key=${GEMINI_API_KEY}`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 2048
          }
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        console.log(`❌ ${modelName}: ${errData.error?.message || response.statusText}`);
        lastError = errData.error?.message || response.statusText;
        continue;
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!text) {
        console.log(`❌ ${modelName}: No text in response`);
        continue;
      }

      console.log(`✅ ${modelName} responded!`);
      console.log('📥 Raw response:', text.substring(0, 150) + '...');

      // Parse JSON with robust parser
      const valid = parseResponse(text, true);
      
      if (valid && valid.length > 0) {
        console.log(`🎉 Successfully generated ${valid.length} recipes with ${modelName}!`);
        return valid;
      }
    } catch (err) {
      console.log(`❌ ${modelName} error: ${err.message}`);
      lastError = err.message;
    }
  }

  throw new Error(`All Gemini models failed. Last error: ${lastError}`);
}

module.exports = router;
