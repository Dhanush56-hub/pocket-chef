const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');
const { parseResponse } = require('../utils/aiHelper');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Recipe Remix - Uses Google Gemini
router.post('/:id', async (req, res) => {
  try {
    const { remixType, customInstructions } = req.body;
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    if (!remixType) {
      return res.status(400).json({ message: 'Please specify a remix type' });
    }

    console.log('🔄 Recipe Remix - Recipe:', recipe.name, 'Type:', remixType);

    // Generate remixed recipe
    const remixed = await getRemixedRecipe(recipe, remixType, customInstructions);
    
    res.json(remixed);
  } catch (error) {
    console.error('❌ Recipe Remix Error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// Remix without ID (for generated recipes)
router.post('/', async (req, res) => {
  try {
    const { recipe, remixType, customInstructions } = req.body;

    if (!recipe || !remixType) {
      return res.status(400).json({ message: 'Please provide recipe and remix type' });
    }

    console.log('🔄 Recipe Remix (no ID) - Recipe:', recipe.name, 'Type:', remixType);

    const remixed = await getRemixedRecipe(recipe, remixType, customInstructions);
    
    res.json(remixed);
  } catch (error) {
    console.error('❌ Recipe Remix Error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// Call Gemini to remix a recipe
async function getRemixedRecipe(recipe, remixType, customInstructions) {
  const remixDescriptions = {
    'spicy': 'Make it spicier with chillies, peppers, and heat',
    'healthy': 'Make it healthier - reduce oil, use better ingredients, add nutrients',
    'street-style': 'Give it an Indian street food twist with chaat masala, lemon, onions',
    'kids': 'Make it kid-friendly - milder, fun, colorful, appealing to children',
    'vegan': 'Make it completely vegan - no dairy, no eggs, no animal products',
    'protein': 'Add more protein - eggs, paneer, legumes, etc.',
    'low-carb': 'Make it low-carb/keto friendly',
    'fusion': 'Add a creative fusion twist mixing cuisines',
    'gourmet': 'Elevate it to restaurant quality with fancy techniques',
    'budget': 'Make it cheaper with budget-friendly substitutes',
    'quick': 'Make it faster to prepare - shortcuts and quick techniques',
    'cheesy': 'Add lots of cheese - mozzarella, cheddar, cheese sauce'
  };

  const remixDescription = remixDescriptions[remixType.toLowerCase()] || remixType;
  
  // Get ingredients list
  const ingredientsList = recipe.ingredientsUsed || 
    recipe.requiredIngredients || 
    (recipe.ingredients?.map(i => typeof i === 'string' ? i : i.name) || []);

  const hasIngredients = ingredientsList && ingredientsList.length > 0 && ingredientsList[0];

  const prompt = `You are a creative cooking friend. Make a ${remixType} version of ${recipe.name}.

ORIGINAL RECIPE: ${recipe.name}
${hasIngredients ? `Ingredients: ${ingredientsList.join(', ')}` : '(Use normal ingredients for this dish)'}
${recipe.steps?.length ? `Steps: ${recipe.steps.join(' | ')}` : ''}

REMIX GOAL: ${remixDescription}
${customInstructions ? `EXTRA: ${customInstructions}` : ''}

Use SIMPLE ENGLISH - like helping a friend cook:
- Use easy words: add, mix, cook, heat
- Write short, clear steps
- No fancy cooking words
- Make it sound fun and easy
- Keep the recipe simple but different

Return ONLY JSON:
{"name":"${recipe.name} (${remixType})","ingredientsUsed":["a","b","c"],"steps":["Step 1 - simple way","Step 2 - easy method","Step 3 - clear instruction"],"type":"${recipe.type || 'Meal'}","difficulty":"Easy","timeRequired":${recipe.timeRequired || 15},"servings":${recipe.servings || 2}}`;

  // Try gemini-2.5-flash first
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
          generationConfig: { temperature: 0.5, maxOutputTokens: 1536 }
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

      console.log(`📥 ${model} response:`, text.substring(0, 200));

      // Parse JSON with robust parser
      const remixed = parseResponse(text, false);
      if (!remixed) {
        console.log(`❌ ${model}: Failed to parse`);
        continue;
      }
      
      remixed._id = `remix-${Date.now()}`;
      remixed.isAIGenerated = true;
      remixed.remixedFrom = recipe._id || recipe.name;

      console.log('✅ AI remixed:', recipe.name, '→', remixed.name);
      return remixed;
      
    } catch (err) {
      console.log(`❌ ${model} error:`, err.message);
    }
  }

  throw new Error('AI service temporarily unavailable');
}

module.exports = router;
