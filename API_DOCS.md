# 📡 API DOCUMENTATION

Base URL: `http://localhost:5000/api`

---

## 🍳 RECIPES

### Get All Recipes
```http
GET /recipes
```

**Response:**
```json
[
  {
    "_id": "65abc...",
    "name": "Maggi Noodles",
    "ingredients": [
      { "name": "maggi", "quantity": "1 pack" }
    ],
    "steps": ["Boil water...", "Add maggi..."],
    "timeRequired": 5,
    "difficulty": "Easy",
    "cookingMethod": "pan",
    "moods": ["lazy", "budget"],
    "hostelFriendly": {
      "onePan": true,
      "noFridge": true,
      "lowBudget": true,
      "noGas": false
    },
    "category": "snack"
  }
]
```

### Get Single Recipe
```http
GET /recipes/:id
```

### Create Recipe
```http
POST /recipes
Content-Type: application/json

{
  "name": "Recipe Name",
  "ingredients": [
    { "name": "ingredient1", "quantity": "1 cup" }
  ],
  "steps": ["Step 1", "Step 2"],
  "timeRequired": 15,
  "difficulty": "Easy",
  "cookingMethod": "pan",
  "moods": ["lazy"],
  "hostelFriendly": {
    "onePan": true,
    "noFridge": false,
    "lowBudget": true,
    "noGas": false
  }
}
```

---

## 🥘 WHAT CAN I COOK NOW

Find recipes by ingredients with match percentage.

```http
POST /cook-now
Content-Type: application/json

{
  "ingredients": ["rice", "eggs", "onion"]
}
```

**Response:**
```json
[
  {
    ...recipe,
    "matchPercentage": 85,
    "matchCount": 4
  }
]
```

**Algorithm:**
- Matches user ingredients with recipe ingredients
- Calculates match percentage
- Returns recipes with ≥60% match
- Sorted by match percentage (highest first)

---

## ⚡ QUICK COOKING

Filter recipes by time and cooking method.

```http
POST /quick-cook
Content-Type: application/json

{
  "timeLimit": 10,
  "cookingMethod": "pan",
  "ingredients": ["bread", "eggs"]  // optional
}
```

**Parameters:**
- `timeLimit`: Number (5, 10, 20, etc.)
- `cookingMethod`: "pan" | "no-gas" | "kettle" | "any"
- `ingredients`: Array of strings (optional)

**Response:** Array of matching recipes sorted by time (fastest first)

---

## 😊 MOOD-BASED COOKING

Find recipes based on mood.

```http
POST /mood-cook
Content-Type: application/json

{
  "mood": "lazy",
  "ingredients": ["rice"]  // optional
}
```

**Mood Options:**
- `"lazy"` - Minimal effort
- `"sick"` - Comfort food
- `"craving"` - Tasty dishes
- `"healthy"` - Nutritious
- `"budget"` - Affordable

**Response:** Recipes matching the mood, prioritized by ingredient match if provided

---

## 🔧 FIX MY DISH

Get instant fixes for cooking problems.

```http
POST /fix-dish
Content-Type: application/json

{
  "problem": "too-salty",
  "dishType": "general"  // optional
}
```

**Problem Types:**
- `"too-salty"`
- `"too-spicy"`
- `"too-sour"`
- `"too-watery"`
- `"too-sweet"`
- `"burnt"`
- `"undercooked"`

**Dish Types:**
- `"general"` (default)
- `"curry"`
- `"rice"`
- `"pasta"`
- `"soup"`

**Response:**
```json
{
  "problem": "too-salty",
  "dishType": "general",
  "solutions": [
    {
      "tip": "Add a peeled potato and cook for 5 minutes",
      "priority": 1
    },
    {
      "tip": "Add 1 tsp sugar to balance",
      "priority": 2
    }
  ]
}
```

### Get All Problems
```http
GET /fix-dish/problems
```

**Response:** `["too-salty", "too-spicy", "too-sour", ...]`

---

## 🎒 HOSTEL MODE

Find recipes suitable for hostel/bachelor constraints.

```http
POST /hostel-mode
Content-Type: application/json

{
  "constraints": ["onePan", "lowBudget"],
  "ingredients": ["bread"]  // optional
}
```

**Constraint Options:**
- `"onePan"` - Can be made in one pan
- `"noFridge"` - No refrigeration needed
- `"lowBudget"` - Budget-friendly
- `"noGas"` - No cooking required

**Response:** Recipes matching ALL selected constraints

---

## 🎨 RECIPE REMIX

Transform a recipe into variations.

```http
POST /remix/:id
Content-Type: application/json

{
  "remixType": "spicy"
}
```

**Remix Types:**
- `"spicy"` - Add heat and chilies
- `"healthy"` - Reduce oil, add healthy alternatives
- `"street-style"` - Add chaat masala, tangy flavors
- `"kids"` - Remove spices, add mild flavors

**Response:**
```json
{
  ...originalRecipe,
  "name": "Recipe Name (Spicy Version)",
  "remixedFrom": "original-recipe-id",
  "remixType": "spicy",
  "ingredients": [...modifiedIngredients],
  "steps": [...modifiedSteps]
}
```

**Transformation Logic:**

1. **Spicy:**
   - Adds chili powder, green chilies
   - Adds cooking step for extra heat

2. **Healthy:**
   - Replaces oil with minimal olive oil
   - Replaces sugar with honey
   - Adds healthy cooking note

3. **Street-Style:**
   - Adds chaat masala, lemon, onions
   - Adds garnishing step

4. **Kids:**
   - Removes all chili/pepper
   - Adds ketchup
   - Simplifies flavors

---

## 📊 DATA MODELS

### Recipe Schema
```javascript
{
  name: String (required),
  ingredients: [
    {
      name: String,
      quantity: String
    }
  ],
  steps: [String],
  timeRequired: Number (required),
  difficulty: "Easy" | "Medium" | "Hard",
  cookingMethod: "pan" | "no-gas" | "kettle" | "oven" | "microwave" | "any",
  moods: ["lazy" | "sick" | "craving" | "healthy" | "budget"],
  hostelFriendly: {
    onePan: Boolean,
    noFridge: Boolean,
    lowBudget: Boolean,
    noGas: Boolean
  },
  category: "breakfast" | "lunch" | "dinner" | "snack" | "dessert",
  servings: Number,
  tags: [String],
  createdAt: Date
}
```

### FixTip Schema
```javascript
{
  problem: String (required, enum),
  dishType: String (default: "general"),
  solutions: [
    {
      tip: String,
      priority: Number
    }
  ],
  createdAt: Date
}
```

---

## 🔍 SEARCH & FILTERING

### Ingredient Matching Algorithm

1. **Normalize** - Convert to lowercase, trim whitespace
2. **Fuzzy Match** - Partial string matching (e.g., "tomat" matches "tomato")
3. **Score** - Calculate match percentage
4. **Filter** - Show only ≥60% matches
5. **Sort** - Highest match first

### Time-Based Filtering

```javascript
timeRequired <= userTimeLimit
```

### Method Filtering

```javascript
cookingMethod === userMethod || cookingMethod === "any"
```

---

## ⚠️ ERROR HANDLING

All endpoints return errors in this format:

```json
{
  "message": "Error description"
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (missing/invalid data)
- `404` - Not Found
- `500` - Server Error

---

## 🧪 TESTING EXAMPLES

### cURL Examples

**Get all recipes:**
```bash
curl http://localhost:5000/api/recipes
```

**Find by ingredients:**
```bash
curl -X POST http://localhost:5000/api/cook-now \
  -H "Content-Type: application/json" \
  -d '{"ingredients": ["rice", "eggs"]}'
```

**Get fix for salty dish:**
```bash
curl -X POST http://localhost:5000/api/fix-dish \
  -H "Content-Type: application/json" \
  -d '{"problem": "too-salty"}'
```

### Axios Examples (React)

```javascript
// Find recipes by mood
const response = await axios.post('/api/mood-cook', {
  mood: 'lazy',
  ingredients: ['bread', 'eggs']
});

// Remix a recipe
const remixed = await axios.post(`/api/remix/${recipeId}`, {
  remixType: 'spicy'
});
```

---

## 🔐 CORS Configuration

The server accepts requests from:
- `http://localhost:3000` (React dev server)
- Can be configured in `server.js`

---

## 📈 PERFORMANCE TIPS

1. **Database Indexes**
   - Ingredients indexed for faster searches
   - Mood and time indexed for quick filtering

2. **Query Limits**
   - Default 50 recipes returned
   - Use pagination for large datasets

3. **Caching**
   - Consider Redis for frequently accessed recipes
   - Cache fix tips (rarely change)

---

**Happy Coding! 🚀**
