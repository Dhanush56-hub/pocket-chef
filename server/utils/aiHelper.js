// Shared helper utilities for Gemini

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Available Gemini models (v1 API)
const MODELS = ['gemini-2.0-flash', 'gemini-2.0-flash-lite', 'gemini-2.5-flash'];

// Robust JSON parser for responses
function parseResponse(text, expectArray = true) {
  if (!text) return null;
  
  // Multiple parsing attempts
  const attempts = [
    () => tryDirectParse(text, expectArray),
    () => tryCleanAndParse(text, expectArray),
    () => tryExtractAndParse(text, expectArray),
    () => tryManualExtract(text)
  ];
  
  for (const attempt of attempts) {
    try {
      const result = attempt();
      if (result && (expectArray ? result.length > 0 : result)) {
        return result;
      }
    } catch (e) {
      // Continue to next attempt
    }
  }
  
  console.log('All JSON parse attempts failed');
  return null;
}

// Attempt 1: Direct parse after removing markdown
function tryDirectParse(text, expectArray) {
  let jsonText = text.trim();
  
  // Remove markdown code blocks
  if (jsonText.includes('```json')) {
    jsonText = jsonText.split('```json')[1].split('```')[0].trim();
  } else if (jsonText.includes('```')) {
    jsonText = jsonText.split('```')[1].split('```')[0].trim();
  }
  
  // Find JSON structure
  if (expectArray) {
    const start = jsonText.indexOf('[');
    const end = jsonText.lastIndexOf(']') + 1;
    if (start !== -1 && end > start) {
      jsonText = jsonText.substring(start, end);
    }
  } else {
    const start = jsonText.indexOf('{');
    const end = jsonText.lastIndexOf('}') + 1;
    if (start !== -1 && end > start) {
      jsonText = jsonText.substring(start, end);
    }
  }
  
  const result = JSON.parse(jsonText);
  return expectArray ? (Array.isArray(result) ? result : [result]).filter(r => r && r.name) : result;
}

// Attempt 2: Clean common issues and parse
function tryCleanAndParse(text, expectArray) {
  let jsonText = text.trim();
  
  // Remove markdown
  if (jsonText.includes('```')) {
    const parts = jsonText.split('```');
    jsonText = parts.length > 2 ? parts[1] : parts[1] || parts[0];
    if (jsonText.startsWith('json')) jsonText = jsonText.substring(4);
    jsonText = jsonText.trim();
  }
  
  // Find structure
  const bracket = expectArray ? '[' : '{';
  const endBracket = expectArray ? ']' : '}';
  const start = jsonText.indexOf(bracket);
  const end = jsonText.lastIndexOf(endBracket) + 1;
  if (start !== -1 && end > start) {
    jsonText = jsonText.substring(start, end);
  }
  
  // Aggressive cleaning
  jsonText = jsonText
    .replace(/,(\s*[}\]])/g, '$1')      // Remove trailing commas
    .replace(/\n/g, ' ')                 // Remove newlines
    .replace(/\r/g, '')                  // Remove carriage returns
    .replace(/\t/g, ' ')                 // Remove tabs
    .replace(/\s+/g, ' ')                // Normalize whitespace
    .replace(/"\s*:\s*"/g, '": "')       // Normalize key-value spacing
    .replace(/\\'/g, "'")                // Fix escaped single quotes
    .replace(/([^\\])"/g, '$1\\"')       // Escape internal quotes (risky)
    .replace(/\\\\"/g, '\\"')            // Fix double escapes
    .replace(/^"/, '')                   // Remove leading quote
    .replace(/"$/, '');                  // Remove trailing quote
  
  // Try to fix by re-wrapping if needed
  if (!jsonText.startsWith(bracket)) {
    jsonText = bracket + jsonText;
  }
  if (!jsonText.endsWith(endBracket)) {
    jsonText = jsonText + endBracket;
  }
  
  const result = JSON.parse(jsonText);
  return expectArray ? (Array.isArray(result) ? result : [result]).filter(r => r && r.name) : result;
}

// Attempt 3: Extract JSON from text using regex
function tryExtractAndParse(text, expectArray) {
  // Find complete JSON structures
  const jsonPattern = expectArray 
    ? /\[\s*\{[\s\S]*?\}\s*\]/g
    : /\{[\s\S]*?\}/g;
  
  const matches = text.match(jsonPattern);
  if (!matches) return null;
  
  for (const match of matches) {
    try {
      const cleaned = match
        .replace(/,(\s*[}\]])/g, '$1')
        .replace(/\n/g, ' ')
        .replace(/\s+/g, ' ');
      const result = JSON.parse(cleaned);
      if (expectArray) {
        const arr = Array.isArray(result) ? result : [result];
        if (arr.length > 0 && arr[0].name) return arr;
      } else if (result) {
        return result;
      }
    } catch (e) {
      continue;
    }
  }
  return null;
}

// Attempt 4: Manual object extraction
function tryManualExtract(text) {
  // Find individual objects with "name" field
  const objectPattern = /\{[^{}]*"name"\s*:\s*"[^"]+[^{}]*\}/g;
  const matches = text.match(objectPattern);
  
  if (!matches || matches.length === 0) return null;
  
  const results = [];
  for (const m of matches) {
    try {
      const cleaned = m.replace(/,(\s*\})/g, '}');
      const obj = JSON.parse(cleaned);
      if (obj && obj.name) {
        results.push(obj);
      }
    } catch (e) {
      // Try to build object manually
      const nameMatch = m.match(/"name"\s*:\s*"([^"]+)"/);
      if (nameMatch) {
        results.push({
          name: nameMatch[1],
          ingredientsUsed: [],
          steps: ['Recipe details could not be fully parsed'],
          type: 'Quick Meal',
          difficulty: 'Easy',
          timeRequired: 10,
          servings: 1
        });
      }
    }
  }
  
  return results.length > 0 ? results : null;
}

// Call Gemini API with retry across models
async function callGemini(prompt, options = {}) {
  const { temperature = 0.7, maxTokens = 2048 } = options;
  
  for (const model of MODELS) {
    try {
      console.log(`🤖 Trying ${model}...`);
      
      const url = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { 
            temperature, 
            maxOutputTokens: maxTokens 
          }
        })
      });

      if (!response.ok) {
        const err = await response.json();
        console.log(`❌ ${model}: ${err.error?.message || response.statusText}`);
        continue;
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!text) {
        console.log(`❌ ${model}: Empty response`);
        continue;
      }

      console.log(`✅ ${model} responded`);
      return text;
      
    } catch (err) {
      console.log(`❌ ${model} error:`, err.message);
    }
  }
  
  throw new Error('All models failed');
}

module.exports = { parseResponse, callGemini, MODELS };
