const express = require('express');
const router = express.Router();
const { parseResponse } = require('../utils/aiHelper');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Mood-Based Cooking - Uses Google Gemini
router.post('/', async (req, res) => {
  try {
    const { mood, ingredients, preferences } = req.body;

    if (!mood) {
      return res.status(400).json({ message: 'Please select a mood' });
    }

    console.log('🎭 Mood Cook - Mood:', mood);
    console.log('🥕 Ingredients:', ingredients?.join(', ') || 'any');

    // Generate mood-based recipes
    const recipes = await getMoodRecipes(mood, ingredients, preferences);
    
    res.json(recipes);
  } catch (error) {
    console.error('❌ Mood Cook Error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// Call Gemini for mood-based recipes
async function getMoodRecipes(mood, ingredients, preferences) {
  const moodDescriptions = {
    comfort: 'warm, cozy comfort food',
    lazy: 'minimal effort, quick recipes',
    happy: 'bright, celebratory dishes',
    sad: 'soothing, soul-warming food',
    stressed: 'simple, calming recipes',
    energetic: 'protein-rich, energizing meals',
    romantic: 'elegant dishes for a date',
    party: 'fun, shareable snacks',
    healthy: 'nutritious, balanced meals',
    indulgent: 'rich, decadent treats',
    sick: 'light, healing, easy-to-digest comfort food for recovery',
    craving: 'satisfying, tasty dishes that hit the spot',
    budget: 'affordable, economical recipes'
  };

  const moodDescription = moodDescriptions[mood.toLowerCase()] || mood;
  
  let ingredientInstruction = '';
  if (ingredients && ingredients.length > 0) {
    ingredientInstruction = `MAIN INGREDIENTS: ${ingredients.join(', ')}. Can add common pantry items.`;
  } else {
    ingredientInstruction = 'Use common kitchen ingredients.';
  }

  const prompt = `Create 2 easy recipes for someone feeling "${mood}" (${moodDescription}).
${ingredientInstruction}

Use SIMPLE ENGLISH - like a caring friend:
- Use basic words: cook, mix, warm, add
- Write short, easy steps
- No difficult cooking words
- Make it comforting and simple

Return ONLY JSON array:
[{"name":"Easy Comfort Recipe","ingredientsUsed":["a","b"],"steps":["Step 1 - simple way","Step 2 - easy method"],"type":"Meal","difficulty":"Easy","timeRequired":15,"servings":1}]`;

  // Try gemini-2.5-flash first since 2.0 models are rate-limited
  const models = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];
  
  for (const model of models) {
    try {
      console.log(`🤖 Trying ${model}...`);
      const url = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.5, maxOutputTokens: 2048 }
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        console.log(`❌ ${model}:`, errData.error?.message || response.status);
        continue;
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!text) continue;

      console.log(`📥 ${model} response:`, text.substring(0, 300));

      // Parse JSON with robust parser
      const recipeArray = parseResponse(text, true);
      if (!recipeArray || recipeArray.length === 0) {
        console.log(`❌ ${model}: Failed to parse`);
        continue;
      }
      
      // Add IDs
      const recipesWithIds = recipeArray.map((r, i) => ({
        ...r,
        _id: `mood-recipe-${Date.now()}-${i}`,
        isGenerated: true,
        mood: mood
      }));

      console.log('✅ Generated', recipesWithIds.length, 'mood recipes for:', mood);
      return recipesWithIds;
      
    } catch (err) {
      console.log(`❌ ${model} error:`, err.message);
    }
  }

  throw new Error('Recipe service temporarily unavailable');
}

module.exports = router;
