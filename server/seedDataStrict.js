require('dotenv').config();
const mongoose = require('mongoose');
const Recipe = require('./models/Recipe');
const FixTip = require('./models/FixTip');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pocket-chef')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

const strictRecipes = [
  // ============ EGGS ONLY RECIPES ============
  {
    name: 'Boiled Eggs',
    requiredIngredients: [
      { name: 'eggs', quantity: '2-4' }
    ],
    optionalIngredients: [
      { name: 'salt', quantity: 'pinch' },
      { name: 'water', quantity: 'to boil' }
    ],
    ingredients: [
      { name: 'eggs', quantity: '2-4' },
      { name: 'water', quantity: 'to boil' }
    ],
    steps: [
      'Place eggs in pot',
      'Cover with water',
      'Boil for 8-10 minutes',
      'Cool in cold water',
      'Peel and eat (sprinkle salt if available)'
    ],
    timeRequired: 12,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'healthy', 'budget'],
    hostelFriendly: { onePan: true, noFridge: false, lowBudget: true, noGas: false },
    category: 'snack',
    tags: ['protein', 'simple', 'minimal']
  },

  // ============ EGGS + CHILLI RECIPES ============
  {
    name: 'Spicy Scrambled Eggs',
    requiredIngredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'chilli', quantity: '1-2 chopped' }
    ],
    optionalIngredients: [
      { name: 'oil', quantity: '1 tsp' },
      { name: 'salt', quantity: 'to taste' }
    ],
    ingredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'chilli', quantity: '1-2 chopped' },
      { name: 'oil', quantity: '1 tsp' },
      { name: 'salt', quantity: 'to taste' }
    ],
    steps: [
      'Beat eggs with chopped chilli',
      'Heat pan with oil (or cook without if being careful)',
      'Pour egg mixture',
      'Scramble till cooked',
      'Season with salt if available'
    ],
    timeRequired: 6,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['craving', 'lazy', 'budget'],
    hostelFriendly: { onePan: true, noFridge: false, lowBudget: true, noGas: false },
    category: 'breakfast',
    tags: ['spicy', 'protein', 'quick']
  },
  {
    name: 'Chilli Omelette',
    requiredIngredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'chilli', quantity: '1-2 chopped' }
    ],
    optionalIngredients: [
      { name: 'oil', quantity: '1 tsp' },
      { name: 'salt', quantity: 'pinch' }
    ],
    ingredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'chilli', quantity: '1-2 chopped' },
      { name: 'oil', quantity: '1 tsp' }
    ],
    steps: [
      'Beat eggs with chopped chilli',
      'Heat pan with minimal oil',
      'Pour mixture and spread',
      'Cook till bottom sets',
      'Flip and cook other side'
    ],
    timeRequired: 7,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['craving', 'budget'],
    hostelFriendly: { onePan: true, noFridge: false, lowBudget: true, noGas: false },
    category: 'breakfast',
    tags: ['spicy', 'protein', 'filling']
  },

  // ============ BREAD ONLY RECIPES ============
  {
    name: 'Toast',
    requiredIngredients: [
      { name: 'bread', quantity: '2 slices' }
    ],
    optionalIngredients: [
      { name: 'butter', quantity: '1 tsp' }
    ],
    ingredients: [
      { name: 'bread', quantity: '2 slices' }
    ],
    steps: [
      'Toast bread in toaster or on pan',
      'Apply butter if available',
      'Serve hot'
    ],
    timeRequired: 3,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy'],
    hostelFriendly: { onePan: true, noFridge: true, lowBudget: true, noGas: false },
    category: 'breakfast',
    tags: ['minimal', 'quick']
  },

  // ============ BREAD + EGGS RECIPES ============
  {
    name: 'Bread Omelette',
    requiredIngredients: [
      { name: 'bread', quantity: '2 slices' },
      { name: 'eggs', quantity: '2' }
    ],
    optionalIngredients: [
      { name: 'oil', quantity: '1 tsp' },
      { name: 'salt', quantity: 'to taste' }
    ],
    ingredients: [
      { name: 'bread', quantity: '2 slices' },
      { name: 'eggs', quantity: '2' },
      { name: 'oil', quantity: '1 tsp' },
      { name: 'salt', quantity: 'to taste' }
    ],
    steps: [
      'Beat eggs with salt',
      'Heat pan with oil',
      'Pour eggs, place bread on top',
      'Flip and cook both sides',
      'Serve hot'
    ],
    timeRequired: 10,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget'],
    hostelFriendly: { onePan: true, noFridge: false, lowBudget: true, noGas: false },
    category: 'breakfast',
    tags: ['protein', 'filling']
  },

  // ============ RICE ONLY RECIPES ============
  {
    name: 'Plain Rice',
    requiredIngredients: [
      { name: 'rice', quantity: '1 cup' }
    ],
    optionalIngredients: [
      { name: 'water', quantity: '2 cups' },
      { name: 'salt', quantity: 'pinch' }
    ],
    ingredients: [
      { name: 'rice', quantity: '1 cup' },
      { name: 'water', quantity: '2 cups' }
    ],
    steps: [
      'Wash rice',
      'Add water (2:1 ratio)',
      'Cook till done',
      'Fluff and serve'
    ],
    timeRequired: 20,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'sick'],
    hostelFriendly: { onePan: true, noFridge: true, lowBudget: true, noGas: false },
    category: 'lunch',
    tags: ['basic', 'filling']
  },

  // ============ EGGS + RICE RECIPES ============
  {
    name: 'Egg Rice',
    requiredIngredients: [
      { name: 'rice', quantity: '2 cups cooked' },
      { name: 'eggs', quantity: '2' }
    ],
    optionalIngredients: [
      { name: 'oil', quantity: '2 tsp' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'pepper', quantity: 'pinch' }
    ],
    ingredients: [
      { name: 'rice', quantity: '2 cups cooked' },
      { name: 'eggs', quantity: '2' },
      { name: 'oil', quantity: '2 tsp' }
    ],
    steps: [
      'Heat pan with oil',
      'Scramble eggs',
      'Add rice and mix',
      'Season if available',
      'Serve hot'
    ],
    timeRequired: 10,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget'],
    hostelFriendly: { onePan: true, noFridge: false, lowBudget: true, noGas: false },
    category: 'lunch',
    tags: ['protein', 'filling', 'quick']
  },

  // ============ NOODLES ONLY RECIPES ============
  {
    name: 'Instant Noodles',
    requiredIngredients: [
      { name: 'noodles', quantity: '1 pack' }
    ],
    optionalIngredients: [
      { name: 'water', quantity: '1.5 cups' }
    ],
    ingredients: [
      { name: 'noodles', quantity: '1 pack' },
      { name: 'water', quantity: '1.5 cups' }
    ],
    steps: [
      'Boil water',
      'Add noodles',
      'Cook for 2-3 minutes',
      'Add masala packet',
      'Serve hot'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget'],
    hostelFriendly: { onePan: true, noFridge: true, lowBudget: true, noGas: false },
    category: 'snack',
    tags: ['instant', 'quick']
  },

  // ============ EGGS + ONION RECIPES ============
  {
    name: 'Onion Omelette',
    requiredIngredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'onion', quantity: '1 small chopped' }
    ],
    optionalIngredients: [
      { name: 'oil', quantity: '1 tsp' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'chilli', quantity: '1 optional' }
    ],
    ingredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'onion', quantity: '1 small' },
      { name: 'oil', quantity: '1 tsp' }
    ],
    steps: [
      'Beat eggs with chopped onion',
      'Heat pan with oil',
      'Pour mixture',
      'Cook till golden',
      'Flip and serve'
    ],
    timeRequired: 8,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'craving'],
    hostelFriendly: { onePan: true, noFridge: false, lowBudget: true, noGas: false },
    category: 'breakfast',
    tags: ['protein', 'tasty']
  },

  // ============ POTATO ONLY RECIPES ============
  {
    name: 'Boiled Potato',
    requiredIngredients: [
      { name: 'potato', quantity: '2-3' }
    ],
    optionalIngredients: [
      { name: 'water', quantity: 'to boil' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'pepper', quantity: 'pinch' }
    ],
    ingredients: [
      { name: 'potato', quantity: '2-3' },
      { name: 'water', quantity: 'to boil' }
    ],
    steps: [
      'Wash potatoes',
      'Boil in water till soft',
      'Peel and eat with salt/pepper if available',
      'Or mash and eat'
    ],
    timeRequired: 20,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'sick', 'budget'],
    hostelFriendly: { onePan: true, noFridge: true, lowBudget: true, noGas: false },
    category: 'snack',
    tags: ['simple', 'filling']
  },

  // ============ BANANA ONLY RECIPES ============
  {
    name: 'Fresh Banana',
    requiredIngredients: [
      { name: 'banana', quantity: '1-2' }
    ],
    optionalIngredients: [
      { name: 'honey', quantity: '1 tsp' },
      { name: 'nuts', quantity: '1 tbsp' }
    ],
    ingredients: [
      { name: 'banana', quantity: '1-2' }
    ],
    steps: [
      'Peel banana',
      'Slice if preferred',
      'Top with honey/nuts if available',
      'Eat fresh'
    ],
    timeRequired: 1,
    difficulty: 'Easy',
    cookingMethod: 'no-gas',
    moods: ['healthy', 'lazy'],
    hostelFriendly: { onePan: false, noFridge: true, lowBudget: true, noGas: true },
    category: 'snack',
    tags: ['no-cook', 'healthy', 'instant']
  },

  // ============ MAGGI/NOODLES + EGGS ============
  {
    name: 'Egg Noodles',
    requiredIngredients: [
      { name: 'noodles', quantity: '1 pack' },
      { name: 'eggs', quantity: '1' }
    ],
    optionalIngredients: [
      { name: 'water', quantity: '1.5 cups' }
    ],
    ingredients: [
      { name: 'noodles', quantity: '1 pack' },
      { name: 'eggs', quantity: '1' },
      { name: 'water', quantity: '1.5 cups' }
    ],
    steps: [
      'Boil water',
      'Add noodles and cook',
      'Crack egg into it',
      'Stir and cook 1 more minute',
      'Add masala and serve'
    ],
    timeRequired: 6,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'craving'],
    hostelFriendly: { onePan: true, noFridge: false, lowBudget: true, noGas: false },
    category: 'snack',
    tags: ['protein', 'quick', 'filling']
  }
];

const fixTips = [
  {
    problem: 'too-salty',
    dishType: 'general',
    solutions: [
      { tip: 'Add water or unsalted liquid to dilute', priority: 1 },
      { tip: 'Add lemon juice - sourness masks salt', priority: 2 },
      { tip: 'Add sugar - 1/2 tsp to balance', priority: 3 }
    ]
  },
  {
    problem: 'too-spicy',
    dishType: 'general',
    solutions: [
      { tip: 'Add sugar - 1 tsp to balance heat', priority: 1 },
      { tip: 'Add plain rice or bread to absorb spice', priority: 2 },
      { tip: 'Eat with yogurt or milk', priority: 3 }
    ]
  },
  {
    problem: 'burnt',
    dishType: 'general',
    solutions: [
      { tip: 'Transfer to new pot immediately - DO NOT scrape burnt part', priority: 1 },
      { tip: 'Add extra spices to cover smell', priority: 2 }
    ]
  },
  {
    problem: 'eggs-rubbery',
    dishType: 'eggs',
    solutions: [
      { tip: 'Next time: Cook on lower heat for shorter time', priority: 1 },
      { tip: 'Chop and mix into rice or noodles', priority: 2 }
    ]
  },
  {
    problem: 'rice-mushy',
    dishType: 'rice',
    solutions: [
      { tip: 'Spread on plate to cool and dry out', priority: 1 },
      { tip: 'Make fried rice on high heat', priority: 2 }
    ]
  }
];

async function seedDatabase() {
  try {
    await Recipe.deleteMany({});
    await FixTip.deleteMany({});
    console.log('🗑️  Cleared existing data');

    await Recipe.insertMany(strictRecipes);
    console.log(`✅ Added ${strictRecipes.length} strict-match recipes`);

    await FixTip.insertMany(fixTips);
    console.log(`✅ Added ${fixTips.length} fix tips`);

    console.log('🎉 Database seeded with STRICT ingredient matching!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
