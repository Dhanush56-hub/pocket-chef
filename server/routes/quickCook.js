const express = require('express');
const router = express.Router();
const { parseResponse } = require('../utils/aiHelper');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Quick Cooking (Time-Based) - Uses Google Gemini
router.post('/', async (req, res) => {
  try {
    const { ingredients, timeLimit, cookingMethod } = req.body;

    if (!timeLimit) {
      return res.status(400).json({ message: 'Please specify a time limit' });
    }

    console.log('⏱️ Quick Cook - Time:', timeLimit, 'mins, Method:', cookingMethod || 'any');
    console.log('🥕 Ingredients:', ingredients?.join(', ') || 'any');

    // Generate quick recipes
    const recipes = await getQuickRecipes(ingredients, timeLimit, cookingMethod);
    
    res.json(recipes);
  } catch (error) {
    console.error('❌ Quick Cook Error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// Call Gemini for quick recipes
async function getQuickRecipes(ingredients, timeLimit, cookingMethod) {
  const methodDescriptions = {
    'stove': 'stovetop/gas cooking only',
    'pan': 'pan/tawa stovetop cooking only',
    'microwave': 'microwave only (no stovetop)',
    'no-cook': 'no cooking required (salads, sandwiches, etc.)',
    'no-gas': 'NO gas/stove - only cold recipes, sandwiches, or use microwave/kettle',
    'electric-kettle': 'using only an electric kettle (boiling water only)',
    'kettle': 'using only an electric kettle (boiling water, instant noodles, eggs, etc.)',
    'pressure-cooker': 'pressure cooker only for fast cooking',
    'induction': 'induction cooktop compatible recipes',
    'oven': 'oven or OTG only (baking, roasting)',
    'air-fryer': 'air fryer only (crispy, healthy frying)',
    'toaster': 'toaster or sandwich maker only',
    'boil': 'boiling only (pasta, eggs, noodles)',
    'steam': 'steaming only (momos, idli, veggies)',
    'one-pot': 'one pot or one pan cooking for minimal cleanup',
    'any': 'any cooking method'
  };

  const method = methodDescriptions[cookingMethod] || cookingMethod || 'any cooking method';
  
  // Build ingredient instruction  
  let ingredientInstruction = '';
  if (ingredients && ingredients.length > 0) {
    ingredientInstruction = `MAIN INGREDIENTS TO USE: ${ingredients.join(', ')}
You can add common pantry items like salt, oil, water if needed, but focus on the given ingredients.`;
  } else {
    ingredientInstruction = 'Use common quick-cooking ingredients available in most kitchens.';
  }

  const prompt = `You are a quick cooking helper. Make 2 SUPER EASY recipes in ${timeLimit} minutes using ${method}.

${ingredientInstruction}

Use SIMPLE ENGLISH:
- Write like talking to a friend
- Use easy words: cook, mix, heat, add
- Short, clear steps
- No fancy terms
- Very easy to follow

Return ONLY JSON array:
[{"name":"Simple Recipe Name","ingredientsUsed":["a","b"],"steps":["Step 1 - easy words","Step 2 - simple"],"type":"Quick","difficulty":"Easy","timeRequired":${Math.min(parseInt(timeLimit), 10)},"servings":1}]`;

  // Try gemini-2.5-flash first since others are rate-limited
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
        console.log(`❌ ${model} HTTP error:`, errData.error?.message || response.status);
        continue;
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!text) {
        console.log(`❌ ${model}: No text in response`);
        continue;
      }

      console.log(`📥 ${model} full response:`, text);

      // Parse JSON with robust cleaning
      const recipes = parseResponse(text, true);
      if (!recipes || recipes.length === 0) {
        console.log(`❌ ${model}: Failed to parse recipes from response`);
        continue;
      }
      
      // Add IDs and ensure time is under limit
      const recipesWithIds = recipes.map((r, i) => ({
        ...r,
        _id: `quick-recipe-${Date.now()}-${i}`,
        isGenerated: true,
        timeRequired: Math.min(r.timeRequired || 10, parseInt(timeLimit))
      }));

      console.log('✅ Generated', recipesWithIds.length, 'quick recipes under', timeLimit, 'mins');
      return recipesWithIds;
      
    } catch (err) {
      console.log(`❌ ${model} error:`, err.message);
    }
  }

  throw new Error('Recipe service temporarily unavailable');
}

module.exports = router;
