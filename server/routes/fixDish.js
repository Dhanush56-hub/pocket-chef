const express = require('express');
const router = express.Router();
const { parseResponse, callGemini } = require('../utils/aiHelper');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Fix My Dish - Uses Google Gemini
router.post('/', async (req, res) => {
  try {
    const { problem, dishType, description } = req.body;

    if (!problem) {
      return res.status(400).json({ message: 'Please specify the problem' });
    }

    console.log('🔧 Fix Dish - Problem:', problem, 'Dish:', dishType || 'general');

    // Generate fix tips
    const tips = await getFixTips(problem, dishType, description);
    
    res.json(tips);
  } catch (error) {
    console.error('❌ Fix Dish Error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

// Get common problems list
router.get('/problems', async (req, res) => {
  try {
    const problems = [
      'too salty', 'too spicy', 'too bland', 'burnt', 'undercooked',
      'too oily', 'too watery', 'too thick', 'not crispy', 'too dry'
    ];
    res.json(problems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Call Gemini for cooking fix tips
async function getFixTips(problem, dishType, description) {
  const prompt = `Help fix cooking problem: "${problem}" for ${dishType || 'dish'}.
${description ? `Details: ${description}` : ''}

Use SIMPLE ENGLISH - like helping a friend in kitchen:
- Use easy words: add, mix, taste, cook
- Write short, clear tips
- No fancy cooking terms
- Make it sound helpful and easy
- Sound like a caring friend giving advice

Return ONLY JSON:
{"problem":"${problem}","solutions":[{"tip":"easy tip in simple words","priority":1},{"tip":"another easy fix","priority":2},{"tip":"simple solution","priority":3}],"canBeSaved":true}`;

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
          generationConfig: { temperature: 0.5, maxOutputTokens: 1024 }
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

      console.log(`\uD83D\uDCE5 ${model} response:`, text.substring(0, 200));

      // Parse JSON with robust parser
      const result = parseResponse(text, false);
      if (!result) {
        console.log(`\u274C ${model}: Failed to parse`);
        continue;
      }
      
      // Convert tips array to solutions format if needed
      if (result.tips && !result.solutions) {
        result.solutions = result.tips.map((tip, idx) => ({
          tip: typeof tip === 'string' ? tip : tip.tip || tip,
          priority: idx + 1
        }));
      }
      
      result.isGenerated = true;
      console.log('✅ Generated fix tips for:', problem);
      return result;
      
    } catch (err) {
      console.log(`❌ ${model} error:`, err.message);
    }
  }

  throw new Error('Recipe service temporarily unavailable');
}

module.exports = router;
