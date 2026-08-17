const express = require('express');
const router = express.Router();
const { parseResponse } = require('../utils/aiHelper');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Hostel / Bachelor Mode - Uses Google Gemini
router.post('/', async (req, res) => {
  try {
    const { constraints, ingredients } = req.body;

    if (!constraints || constraints.length === 0) {
      return res.status(400).json({ message: 'Please select at least one constraint' });
    }

    console.log('🏠 Hostel Mode - Constraints:', constraints.join(', '));
    console.log('🥕 Ingredients:', ingredients?.join(', ') || 'any');

    // Generate hostel-friendly recipes
    const recipes = await getHostelRecipes(constraints, ingredients);
    
    res.json(recipes);
  } catch (error) {
    console.error('❌ Hostel Mode Error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// Call Gemini for hostel-friendly recipes
async function getHostelRecipes(constraints, ingredients) {
  const constraintDescriptions = {
    // Frontend constraint keys
    onePan: 'Only one pan/container available',
    noFridge: 'NO refrigerator - use non-perishable ingredients',
    lowBudget: 'Very budget friendly (cheap ingredients under ₹50)',
    noGas: 'NO stove/gas - use kettle, microwave, or no-cook methods',
    kettleOnly: 'ONLY electric kettle available (boiling water only)',
    noKitchen: 'NO kitchen access - only ready-to-eat or cold assembly',
    quickMeal: 'MUST be ready in under 10 minutes',
    lateNight: 'Late night snack - minimal noise, easy cleanup',
    sharedUtensils: 'Only basic shared utensils (1 spoon, 1 bowl, 1 plate)',
    // Legacy keys
    noStove: 'NO stove/gas available',
    noOven: 'NO oven available',
    minimalUtensils: 'Only basic utensils (spoon, bowl, plate)',
    noRefrigeration: 'NO refrigerator available',
    budgetFriendly: 'Very budget friendly (cheap ingredients)',
    quickPrep: 'Quick prep under 10 minutes'
  };

  const constraintList = constraints
    .map(c => constraintDescriptions[c] || c)
    .join(', ');

  let ingredientInstruction = '';
  if (ingredients && ingredients.length > 0) {
    ingredientInstruction = `INGREDIENTS: ${ingredients.join(', ')}.`;
  }

  const prompt = `Create 2 SUPER EASY recipes for hostel students.
CONSTRAINTS: ${constraintList}
${ingredientInstruction}

Use SIMPLE ENGLISH - like talking to a student friend:
- Use basic words: mix, heat, add, cook
- Write very short, easy steps
- No difficult cooking terms
- Make it sound quick and simple
- Perfect for busy students

Return ONLY JSON:
[{"name":"Easy Student Recipe","ingredientsUsed":["a","b"],"steps":["Step 1 - super simple","Step 2 - easy way"],"type":"Snack","difficulty":"Easy","timeRequired":10,"servings":1}]`;

  // Try gemini-2.5-flash first
  const models = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];
  
  for (const model of models) {
    try {
      console.log(`\uD83E\uDD16 Trying ${model}...`);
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
        console.log(`\u274C ${model}:`, errData.error?.message || response.status);
        continue;
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!text) continue;

      console.log(`\uD83D\uDCE5 ${model} response:`, text.substring(0, 300));

      // Parse JSON with robust parser
      const recipeArray = parseAIResponse(text, true);
      if (!recipeArray || recipeArray.length === 0) {
        console.log(`\u274C ${model}: Failed to parse`);
        continue;
      }
      
      // Add IDs
      const recipesWithIds = recipeArray.map((r, i) => ({
        ...r,
        _id: `hostel-ai-${Date.now()}-${i}`,
        isAIGenerated: true,
        isHostelFriendly: true
      }));

      console.log('✅ AI generated', recipesWithIds.length, 'hostel recipes');
      return recipesWithIds;
      
    } catch (err) {
      console.log(`❌ ${model} error:`, err.message);
    }
  }

  throw new Error('AI service temporarily unavailable');
}

module.exports = router;
