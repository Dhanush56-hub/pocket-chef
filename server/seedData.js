const mongoose = require('mongoose');
const Recipe = require('./models/Recipe');
const FixTip = require('./models/FixTip');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch((err) => console.error('❌ MongoDB Connection Error:', err));

const sampleRecipes = [
  // LAZY MOOD - Quick & Easy
  {
    name: 'Maggi Noodles',
    ingredients: [
      { name: 'maggi', quantity: '1 pack' },
      { name: 'water', quantity: '1.5 cups' },
      { name: 'vegetables', quantity: 'optional' }
    ],
    steps: [
      'Boil water in a pan',
      'Add maggi and vegetables',
      'Cook for 2 minutes',
      'Add masala and mix well',
      'Serve hot'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget', 'craving'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'snack',
    tags: ['instant', 'noodles', 'quick']
  },
  {
    name: 'Bread Omelette',
    ingredients: [
      { name: 'bread', quantity: '2 slices' },
      { name: 'eggs', quantity: '2' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'oil', quantity: '1 tsp' }
    ],
    steps: [
      'Beat eggs with salt',
      'Heat oil in pan',
      'Pour egg mixture',
      'Place bread slices on top',
      'Flip and cook both sides',
      'Serve hot'
    ],
    timeRequired: 10,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget', 'healthy'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['protein', 'quick', 'filling']
  },
  {
    name: 'Cup Noodles',
    ingredients: [
      { name: 'cup noodles', quantity: '1' },
      { name: 'hot water', quantity: '1 cup' }
    ],
    steps: [
      'Open cup noodles',
      'Pour hot water till the line',
      'Cover and wait for 3 minutes',
      'Stir and enjoy'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'kettle',
    moods: ['lazy', 'budget'],
    hostelFriendly: {
      onePan: false,
      noFridge: true,
      lowBudget: true,
      noGas: true
    },
    category: 'snack',
    tags: ['instant', 'no-cooking']
  },
  {
    name: 'Cheese Toast',
    ingredients: [
      { name: 'bread', quantity: '2 slices' },
      { name: 'cheese', quantity: '2 slices' },
      { name: 'butter', quantity: '1 tsp' }
    ],
    steps: [
      'Butter the bread slices',
      'Place cheese between them',
      'Toast in pan till golden',
      'Serve hot'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'craving'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: false,
      noGas: false
    },
    category: 'snack',
    tags: ['cheesy', 'quick', 'comfort']
  },
  
  // SICK MOOD - Comfort Food
  {
    name: 'Khichdi',
    ingredients: [
      { name: 'rice', quantity: '1/2 cup' },
      { name: 'dal', quantity: '1/2 cup' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'turmeric', quantity: '1/4 tsp' },
      { name: 'ghee', quantity: '1 tsp' },
      { name: 'water', quantity: '3 cups' }
    ],
    steps: [
      'Wash rice and dal together',
      'Add water, salt, turmeric',
      'Cook in pressure cooker for 3 whistles',
      'Add ghee on top',
      'Serve with yogurt or pickle'
    ],
    timeRequired: 20,
    difficulty: 'Easy',
    cookingMethod: 'any',
    moods: ['sick', 'lazy', 'healthy'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'lunch',
    tags: ['comfort', 'healthy', 'complete-meal']
  },
  {
    name: 'Lemon Rice',
    ingredients: [
      { name: 'cooked rice', quantity: '2 cups' },
      { name: 'lemon', quantity: '1' },
      { name: 'peanuts', quantity: '2 tbsp' },
      { name: 'curry leaves', quantity: '1 sprig' },
      { name: 'mustard seeds', quantity: '1 tsp' },
      { name: 'turmeric', quantity: '1/2 tsp' },
      { name: 'oil', quantity: '2 tsp' }
    ],
    steps: [
      'Heat oil in pan',
      'Add mustard seeds, let them splutter',
      'Add peanuts and curry leaves',
      'Add turmeric and mix',
      'Add cooked rice',
      'Squeeze lemon juice',
      'Mix well and serve'
    ],
    timeRequired: 15,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'sick', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'lunch',
    tags: ['rice', 'tangy', 'light']
  },
  {
    name: 'Curd Rice',
    ingredients: [
      { name: 'cooked rice', quantity: '1 cup' },
      { name: 'yogurt', quantity: '1/2 cup' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'milk', quantity: '2 tbsp' },
      { name: 'cucumber', quantity: '1/4 cup diced' }
    ],
    steps: [
      'Mash rice with a little milk',
      'Add yogurt and salt',
      'Mix well',
      'Add diced cucumber',
      'Serve chilled'
    ],
    timeRequired: 10,
    difficulty: 'Easy',
    cookingMethod: 'no-gas',
    moods: ['sick', 'healthy', 'lazy'],
    hostelFriendly: {
      onePan: false,
      noFridge: false,
      lowBudget: true,
      noGas: true
    },
    category: 'lunch',
    tags: ['cooling', 'probiotic', 'easy']
  },
  {
    name: 'Tomato Soup',
    ingredients: [
      { name: 'tomatoes', quantity: '3' },
      { name: 'water', quantity: '2 cups' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'pepper', quantity: '1/4 tsp' },
      { name: 'butter', quantity: '1 tsp' }
    ],
    steps: [
      'Boil tomatoes in water',
      'Blend till smooth',
      'Strain and boil again',
      'Add salt, pepper, butter',
      'Serve hot'
    ],
    timeRequired: 15,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['sick', 'healthy'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'dinner',
    tags: ['soup', 'comfort', 'warm']
  },

  // CRAVING MOOD - Tasty Food
  {
    name: 'Fried Rice',
    ingredients: [
      { name: 'cooked rice', quantity: '2 cups' },
      { name: 'vegetables', quantity: '1 cup' },
      { name: 'soy sauce', quantity: '2 tbsp' },
      { name: 'oil', quantity: '2 tsp' },
      { name: 'garlic', quantity: '2 cloves' },
      { name: 'spring onions', quantity: '2' }
    ],
    steps: [
      'Heat oil in pan',
      'Add chopped garlic',
      'Add vegetables, stir fry',
      'Add rice and soy sauce',
      'Mix well on high heat',
      'Garnish with spring onions'
    ],
    timeRequired: 15,
    difficulty: 'Medium',
    cookingMethod: 'pan',
    moods: ['craving', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'lunch',
    tags: ['chinese', 'tasty', 'leftover-rice']
  },
  {
    name: 'Aloo Paratha',
    ingredients: [
      { name: 'wheat flour', quantity: '2 cups' },
      { name: 'potato', quantity: '2 boiled' },
      { name: 'onion', quantity: '1 chopped' },
      { name: 'spices', quantity: 'to taste' },
      { name: 'oil', quantity: '2 tbsp' }
    ],
    steps: [
      'Make dough with wheat flour',
      'Mash potatoes with onion and spices',
      'Stuff potato in dough balls',
      'Roll and cook on tawa with oil',
      'Serve hot with yogurt'
    ],
    timeRequired: 25,
    difficulty: 'Medium',
    cookingMethod: 'pan',
    moods: ['craving', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['indian', 'filling', 'tasty']
  },
  {
    name: 'Cheese Pasta',
    ingredients: [
      { name: 'pasta', quantity: '200g' },
      { name: 'cheese', quantity: '1/2 cup' },
      { name: 'milk', quantity: '1/2 cup' },
      { name: 'butter', quantity: '2 tbsp' },
      { name: 'pepper', quantity: 'to taste' }
    ],
    steps: [
      'Boil pasta and drain',
      'Heat butter, add milk and cheese',
      'Stir till cheese melts',
      'Add pasta and mix',
      'Season with pepper and serve'
    ],
    timeRequired: 20,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['craving', 'lazy'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: false,
      noGas: false
    },
    category: 'dinner',
    tags: ['creamy', 'cheesy', 'comfort']
  },
  {
    name: 'Veg Sandwich',
    ingredients: [
      { name: 'bread', quantity: '4 slices' },
      { name: 'tomato', quantity: '1' },
      { name: 'cucumber', quantity: '1' },
      { name: 'onion', quantity: '1' },
      { name: 'butter', quantity: '2 tsp' },
      { name: 'chutney', quantity: '2 tbsp' }
    ],
    steps: [
      'Butter the bread slices',
      'Apply chutney on one side',
      'Layer sliced vegetables',
      'Cover with another slice',
      'Toast or serve fresh'
    ],
    timeRequired: 10,
    difficulty: 'Easy',
    cookingMethod: 'no-gas',
    moods: ['craving', 'healthy', 'lazy'],
    hostelFriendly: {
      onePan: false,
      noFridge: false,
      lowBudget: true,
      noGas: true
    },
    category: 'snack',
    tags: ['fresh', 'crunchy', 'light']
  },

  // HEALTHY MOOD - Nutritious Food
  {
    name: 'Banana Smoothie',
    ingredients: [
      { name: 'banana', quantity: '2' },
      { name: 'milk', quantity: '1 cup' },
      { name: 'honey', quantity: '1 tbsp' },
      { name: 'ice', quantity: 'optional' }
    ],
    steps: [
      'Peel and chop bananas',
      'Add all ingredients to blender',
      'Blend until smooth',
      'Pour in glass and serve'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'no-gas',
    moods: ['healthy', 'sick', 'craving'],
    hostelFriendly: {
      onePan: false,
      noFridge: false,
      lowBudget: true,
      noGas: true
    },
    category: 'breakfast',
    tags: ['healthy', 'sweet', 'drink']
  },
  {
    name: 'Poha',
    ingredients: [
      { name: 'poha', quantity: '1 cup' },
      { name: 'onion', quantity: '1' },
      { name: 'potato', quantity: '1' },
      { name: 'peanuts', quantity: '2 tbsp' },
      { name: 'curry leaves', quantity: '1 sprig' },
      { name: 'turmeric', quantity: '1/2 tsp' },
      { name: 'oil', quantity: '2 tsp' },
      { name: 'lemon', quantity: '1/2' }
    ],
    steps: [
      'Wash poha and drain',
      'Heat oil, add peanuts',
      'Add chopped onion and potato',
      'Add curry leaves and turmeric',
      'Add poha and salt',
      'Cook for 5 minutes',
      'Squeeze lemon and serve'
    ],
    timeRequired: 20,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget', 'healthy'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['traditional', 'filling', 'light']
  },
  {
    name: 'Fruit Salad',
    ingredients: [
      { name: 'apple', quantity: '1' },
      { name: 'banana', quantity: '1' },
      { name: 'orange', quantity: '1' },
      { name: 'grapes', quantity: '1/2 cup' },
      { name: 'lemon juice', quantity: '1 tbsp' },
      { name: 'honey', quantity: '1 tsp' }
    ],
    steps: [
      'Chop all fruits into small pieces',
      'Mix in a bowl',
      'Add lemon juice and honey',
      'Toss well and serve'
    ],
    timeRequired: 10,
    difficulty: 'Easy',
    cookingMethod: 'no-gas',
    moods: ['healthy', 'craving'],
    hostelFriendly: {
      onePan: false,
      noFridge: false,
      lowBudget: false,
      noGas: true
    },
    category: 'snack',
    tags: ['fresh', 'vitamins', 'sweet']
  },
  {
    name: 'Oats Porridge',
    ingredients: [
      { name: 'oats', quantity: '1/2 cup' },
      { name: 'milk', quantity: '1 cup' },
      { name: 'banana', quantity: '1' },
      { name: 'honey', quantity: '1 tbsp' },
      { name: 'nuts', quantity: '2 tbsp' }
    ],
    steps: [
      'Boil milk in a pan',
      'Add oats and cook 5 minutes',
      'Add sliced banana',
      'Add honey and nuts',
      'Mix and serve hot'
    ],
    timeRequired: 10,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['healthy', 'sick'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['fiber', 'nutritious', 'filling']
  },
  {
    name: 'Sprouts Salad',
    ingredients: [
      { name: 'sprouts', quantity: '1 cup' },
      { name: 'tomato', quantity: '1' },
      { name: 'onion', quantity: '1' },
      { name: 'lemon', quantity: '1' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'pepper', quantity: '1/4 tsp' }
    ],
    steps: [
      'Wash sprouts thoroughly',
      'Chop tomato and onion',
      'Mix everything in a bowl',
      'Add salt, pepper, lemon juice',
      'Serve fresh'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'no-gas',
    moods: ['healthy'],
    hostelFriendly: {
      onePan: false,
      noFridge: false,
      lowBudget: true,
      noGas: true
    },
    category: 'snack',
    tags: ['protein', 'raw', 'crunchy']
  },

  // BUDGET MOOD - Affordable Options
  {
    name: 'Dal Chawal',
    ingredients: [
      { name: 'dal', quantity: '1 cup' },
      { name: 'rice', quantity: '1 cup' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'turmeric', quantity: '1/4 tsp' },
      { name: 'oil', quantity: '1 tsp' },
      { name: 'cumin', quantity: '1/2 tsp' }
    ],
    steps: [
      'Cook dal with turmeric and salt',
      'Cook rice separately',
      'Heat oil, add cumin',
      'Pour on dal',
      'Serve dal with rice'
    ],
    timeRequired: 25,
    difficulty: 'Easy',
    cookingMethod: 'any',
    moods: ['budget', 'healthy', 'lazy'],
    hostelFriendly: {
      onePan: false,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'lunch',
    tags: ['protein', 'complete-meal', 'indian']
  },
  {
    name: 'Egg Curry',
    ingredients: [
      { name: 'eggs', quantity: '4' },
      { name: 'onion', quantity: '2' },
      { name: 'tomato', quantity: '2' },
      { name: 'spices', quantity: 'to taste' },
      { name: 'oil', quantity: '2 tbsp' }
    ],
    steps: [
      'Boil eggs and peel',
      'Fry onions till golden',
      'Add tomatoes and spices',
      'Add eggs and cook 5 minutes',
      'Serve with rice or roti'
    ],
    timeRequired: 20,
    difficulty: 'Medium',
    cookingMethod: 'pan',
    moods: ['budget', 'craving'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'lunch',
    tags: ['protein', 'spicy', 'curry']
  },
  {
    name: 'Aloo Sabzi',
    ingredients: [
      { name: 'potato', quantity: '3' },
      { name: 'onion', quantity: '1' },
      { name: 'tomato', quantity: '1' },
      { name: 'spices', quantity: 'to taste' },
      { name: 'oil', quantity: '2 tbsp' }
    ],
    steps: [
      'Cut potatoes into cubes',
      'Heat oil, fry onions',
      'Add tomatoes and spices',
      'Add potatoes and water',
      'Cook till done'
    ],
    timeRequired: 20,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['budget', 'lazy'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'lunch',
    tags: ['vegetarian', 'filling', 'curry']
  },
  {
    name: 'Roti with Jam',
    ingredients: [
      { name: 'roti', quantity: '2' },
      { name: 'jam', quantity: '2 tbsp' },
      { name: 'butter', quantity: '1 tsp' }
    ],
    steps: [
      'Heat roti on tawa',
      'Apply butter',
      'Spread jam',
      'Roll and eat'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['sweet', 'quick', 'kids']
  },

  // EXTRA VARIETY
  {
    name: 'Upma',
    ingredients: [
      { name: 'rava', quantity: '1 cup' },
      { name: 'onion', quantity: '1' },
      { name: 'vegetables', quantity: '1/2 cup' },
      { name: 'mustard seeds', quantity: '1 tsp' },
      { name: 'curry leaves', quantity: '1 sprig' },
      { name: 'oil', quantity: '2 tbsp' },
      { name: 'water', quantity: '2.5 cups' }
    ],
    steps: [
      'Roast rava till light brown',
      'Heat oil, add mustard and curry leaves',
      'Add onions and vegetables',
      'Add water and salt',
      'Add rava and stir continuously',
      'Cook till done'
    ],
    timeRequired: 15,
    difficulty: 'Medium',
    cookingMethod: 'pan',
    moods: ['healthy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['south-indian', 'filling', 'healthy']
  },
  {
    name: 'Boiled Egg Salad',
    ingredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'cucumber', quantity: '1' },
      { name: 'tomato', quantity: '1' },
      { name: 'lemon', quantity: '1' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'pepper', quantity: '1/4 tsp' }
    ],
    steps: [
      'Boil eggs and chop',
      'Dice cucumber and tomato',
      'Mix all in a bowl',
      'Add lemon, salt, pepper',
      'Toss and serve'
    ],
    timeRequired: 15,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['healthy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'snack',
    tags: ['protein', 'fresh', 'light']
  },
  {
    name: 'Peanut Butter Sandwich',
    ingredients: [
      { name: 'bread', quantity: '2 slices' },
      { name: 'peanut butter', quantity: '2 tbsp' },
      { name: 'banana', quantity: '1 optional' }
    ],
    steps: [
      'Spread peanut butter on bread',
      'Add sliced banana if using',
      'Cover with another slice',
      'Cut and serve'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'no-gas',
    moods: ['lazy', 'healthy', 'budget'],
    hostelFriendly: {
      onePan: false,
      noFridge: true,
      lowBudget: true,
      noGas: true
    },
    category: 'breakfast',
    tags: ['protein', 'quick', 'no-cook']
  },
  {
    name: 'Jeera Rice',
    ingredients: [
      { name: 'rice', quantity: '1 cup' },
      { name: 'cumin seeds', quantity: '1 tsp' },
      { name: 'ghee', quantity: '1 tbsp' },
      { name: 'bay leaf', quantity: '1' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'water', quantity: '2 cups' }
    ],
    steps: [
      'Heat ghee, add cumin and bay leaf',
      'Add washed rice and saute',
      'Add water and salt',
      'Cook till rice is done',
      'Fluff and serve'
    ],
    timeRequired: 20,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'lunch',
    tags: ['aromatic', 'simple', 'indian']
  },
  {
    name: 'Mixed Veg Sabzi',
    ingredients: [
      { name: 'mixed vegetables', quantity: '2 cups' },
      { name: 'onion', quantity: '1' },
      { name: 'tomato', quantity: '1' },
      { name: 'spices', quantity: 'to taste' },
      { name: 'oil', quantity: '2 tbsp' }
    ],
    steps: [
      'Heat oil, fry onions',
      'Add tomatoes and spices',
      'Add chopped vegetables',
      'Add little water and cook',
      'Serve with roti or rice'
    ],
    timeRequired: 20,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['healthy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'lunch',
    tags: ['vegetarian', 'nutritious', 'colorful']
  },
  {
    name: 'Cornflakes with Milk',
    ingredients: [
      { name: 'cornflakes', quantity: '1 cup' },
      { name: 'milk', quantity: '1 cup' },
      { name: 'sugar', quantity: '1 tsp' },
      { name: 'banana', quantity: '1 optional' }
    ],
    steps: [
      'Pour cornflakes in a bowl',
      'Add cold milk',
      'Add sugar if needed',
      'Top with banana slices',
      'Eat immediately'
    ],
    timeRequired: 2,
    difficulty: 'Easy',
    cookingMethod: 'no-gas',
    moods: ['lazy', 'healthy'],
    hostelFriendly: {
      onePan: false,
      noFridge: false,
      lowBudget: true,
      noGas: true
    },
    category: 'breakfast',
    tags: ['instant', 'cereal', 'quick']
  },
  {
    name: 'Moong Dal',
    ingredients: [
      { name: 'moong dal', quantity: '1 cup' },
      { name: 'water', quantity: '3 cups' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'turmeric', quantity: '1/4 tsp' },
      { name: 'oil', quantity: '1 tsp' },
      { name: 'cumin', quantity: '1/2 tsp' }
    ],
    steps: [
      'Pressure cook dal with turmeric',
      'Heat oil, add cumin',
      'Pour tempering on dal',
      'Add salt and mix',
      'Serve with rice'
    ],
    timeRequired: 20,
    difficulty: 'Easy',
    cookingMethod: 'any',
    moods: ['healthy', 'budget', 'sick'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'lunch',
    tags: ['protein', 'light', 'dal']
  },
  {
    name: 'Instant Dosa',
    ingredients: [
      { name: 'dosa batter', quantity: '1 cup' },
      { name: 'oil', quantity: '2 tbsp' },
      { name: 'chutney', quantity: 'for serving' }
    ],
    steps: [
      'Heat tawa and oil it',
      'Pour batter and spread',
      'Cook till golden on both sides',
      'Serve with chutney'
    ],
    timeRequired: 15,
    difficulty: 'Medium',
    cookingMethod: 'pan',
    moods: ['craving', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['south-indian', 'crispy', 'traditional']
  },
  {
    name: 'Vegetable Soup',
    ingredients: [
      { name: 'mixed vegetables', quantity: '2 cups' },
      { name: 'water', quantity: '3 cups' },
      { name: 'salt', quantity: 'to taste' },
      { name: 'pepper', quantity: '1/2 tsp' },
      { name: 'butter', quantity: '1 tsp' }
    ],
    steps: [
      'Boil vegetables in water',
      'Blend half of it',
      'Add back to pot',
      'Season with salt, pepper, butter',
      'Serve hot'
    ],
    timeRequired: 20,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['healthy', 'sick'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'dinner',
    tags: ['soup', 'warm', 'nutritious']
  },
  {
    name: 'Simple Toast',
    ingredients: [
      { name: 'bread', quantity: '2 slices' }
    ],
    steps: [
      'Toast bread slices in toaster or on pan',
      'Serve hot or with available toppings'
    ],
    timeRequired: 3,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['minimal', 'quick', 'basic']
  },
  {
    name: 'Bread Chips',
    ingredients: [
      { name: 'bread', quantity: '4 slices' },
      { name: 'oil', quantity: '2 tbsp' }
    ],
    steps: [
      'Cut bread into small squares',
      'Heat oil in pan',
      'Fry bread pieces till crispy golden',
      'Sprinkle salt if available',
      'Serve as crunchy snack'
    ],
    timeRequired: 10,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'craving'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'snack',
    tags: ['crispy', 'simple', 'kids']
  },
  {
    name: 'Caramelized Onions',
    ingredients: [
      { name: 'onion', quantity: '2 large' },
      { name: 'oil', quantity: '2 tbsp' }
    ],
    steps: [
      'Slice onions thinly',
      'Heat oil in pan on low',
      'Cook onions slowly for 20 minutes till golden',
      'Stir occasionally',
      'Use as topping for bread or rice'
    ],
    timeRequired: 25,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'snack',
    tags: ['sweet', 'topping', 'versatile']
  },
  {
    name: 'Onion Toast',
    ingredients: [
      { name: 'bread', quantity: '2 slices' },
      { name: 'onion', quantity: '1 chopped' }
    ],
    steps: [
      'Chop onion finely',
      'Toast bread lightly',
      'Top with raw onion',
      'Press and toast again if you like',
      'Serve as open sandwich'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'snack',
    tags: ['simple', 'fresh', 'minimal']
  },
  {
    name: 'Bread Onion Fry',
    ingredients: [
      { name: 'bread', quantity: '3 slices' },
      { name: 'onion', quantity: '1' },
      { name: 'oil', quantity: '2 tbsp' }
    ],
    steps: [
      'Tear bread into small pieces',
      'Slice onion thinly',
      'Heat oil, fry onions till golden',
      'Add bread pieces and toss',
      'Cook till bread is crispy',
      'Serve hot'
    ],
    timeRequired: 10,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget', 'craving'],
    hostelFriendly: {
      onePan: true,
      noFridge: true,
      lowBudget: true,
      noGas: false
    },
    category: 'snack',
    tags: ['crispy', 'savory', 'filling']
  },
  {
    name: 'Boiled Eggs',
    ingredients: [
      { name: 'eggs', quantity: '2-4' },
      { name: 'water', quantity: 'enough to cover' }
    ],
    steps: [
      'Place eggs in a pot',
      'Cover with water',
      'Boil for 8-10 minutes',
      'Remove and place in cold water',
      'Peel and eat with salt or chilli powder'
    ],
    timeRequired: 12,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['healthy', 'lazy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'snack',
    tags: ['protein', 'simple', 'healthy']
  },
  {
    name: 'Scrambled Eggs',
    ingredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'oil', quantity: '1 tsp' },
      { name: 'salt', quantity: 'to taste' }
    ],
    steps: [
      'Beat eggs with salt',
      'Heat oil in pan',
      'Pour beaten eggs',
      'Scramble with spatula till cooked',
      'Serve hot'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'healthy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['protein', 'quick', 'filling']
  },
  {
    name: 'Spicy Scrambled Eggs',
    ingredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'green chilli', quantity: '1-2 chopped' },
      { name: 'oil', quantity: '1 tsp' }
    ],
    steps: [
      'Beat eggs with chopped chilli',
      'Heat oil in pan',
      'Pour egg mixture',
      'Scramble till cooked',
      'Serve hot'
    ],
    timeRequired: 6,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['craving', 'lazy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['spicy', 'protein', 'tasty']
  },
  {
    name: 'Chilli Omelette',
    ingredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'green chilli', quantity: '2 chopped' },
      { name: 'oil', quantity: '1 tsp' }
    ],
    steps: [
      'Beat eggs with chopped chilli',
      'Heat oil in pan',
      'Pour egg mixture',
      'Cook till bottom sets',
      'Flip and cook other side',
      'Serve hot'
    ],
    timeRequired: 7,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['craving', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['spicy', 'protein', 'quick']
  },
  {
    name: 'Egg Bhurji',
    ingredients: [
      { name: 'eggs', quantity: '3' },
      { name: 'onion', quantity: '1 chopped' },
      { name: 'green chilli', quantity: '2 chopped' },
      { name: 'tomato', quantity: '1 small' },
      { name: 'oil', quantity: '2 tsp' }
    ],
    steps: [
      'Heat oil, fry onions and chilli',
      'Add chopped tomato, cook till soft',
      'Beat eggs and pour in',
      'Scramble everything together',
      'Cook till eggs are done',
      'Serve hot with bread or roti'
    ],
    timeRequired: 10,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['craving', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['spicy', 'indian', 'filling']
  },
  {
    name: 'Simple Egg Fry',
    ingredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'oil', quantity: '1 tbsp' }
    ],
    steps: [
      'Heat oil in pan',
      'Crack eggs directly into pan',
      'Cook till edges are crispy',
      'Season with salt and chilli powder if available',
      'Serve hot'
    ],
    timeRequired: 5,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['lazy', 'budget'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['crispy', 'simple', 'protein']
  },
  {
    name: 'Masala Omelette',
    ingredients: [
      { name: 'eggs', quantity: '2' },
      { name: 'onion', quantity: '1 small chopped' },
      { name: 'green chilli', quantity: '1-2 chopped' },
      { name: 'oil', quantity: '1 tsp' }
    ],
    steps: [
      'Beat eggs with onion and chilli',
      'Heat oil in pan',
      'Pour egg mixture',
      'Cook till bottom is golden',
      'Flip and cook other side',
      'Serve with bread or as is'
    ],
    timeRequired: 8,
    difficulty: 'Easy',
    cookingMethod: 'pan',
    moods: ['craving', 'lazy'],
    hostelFriendly: {
      onePan: true,
      noFridge: false,
      lowBudget: true,
      noGas: false
    },
    category: 'breakfast',
    tags: ['spicy', 'indian', 'tasty']
  }
];

const fixTips = [
  {
    problem: 'too-salty',
    dishType: 'general',
    solutions: [
      { tip: 'Add a peeled potato and cook for 5 minutes - it absorbs salt', priority: 1 },
      { tip: 'Add 1 tsp sugar to balance the saltiness', priority: 2 },
      { tip: 'Add more water or coconut milk to dilute', priority: 3 },
      { tip: 'Add lemon juice - sourness masks salt', priority: 4 }
    ]
  },
  {
    problem: 'too-spicy',
    dishType: 'general',
    solutions: [
      { tip: 'Add yogurt or cream to reduce heat', priority: 1 },
      { tip: 'Add coconut milk for creamy and cooling effect', priority: 2 },
      { tip: 'Add sugar - 1 tsp can balance spice', priority: 3 },
      { tip: 'Add more tomatoes or tomato puree', priority: 4 },
      { tip: 'Serve with raita or plain yogurt on the side', priority: 5 }
    ]
  },
  {
    problem: 'too-sour',
    dishType: 'general',
    solutions: [
      { tip: 'Add 1-2 tsp sugar to neutralize sourness', priority: 1 },
      { tip: 'Add a pinch of baking soda (careful - it fizzes!)', priority: 2 },
      { tip: 'Add cream or coconut milk', priority: 3 },
      { tip: 'Cook longer to reduce acidity', priority: 4 }
    ]
  },
  {
    problem: 'too-watery',
    dishType: 'general',
    solutions: [
      { tip: 'Cook uncovered on medium heat to evaporate water', priority: 1 },
      { tip: 'Mix 1 tbsp cornstarch in water and add to thicken', priority: 2 },
      { tip: 'Add mashed potato to absorb liquid', priority: 3 },
      { tip: 'Make a paste of flour and water, add slowly', priority: 4 }
    ]
  },
  {
    problem: 'too-sweet',
    dishType: 'general',
    solutions: [
      { tip: 'Add lemon juice or vinegar to cut sweetness', priority: 1 },
      { tip: 'Add salt to balance flavor', priority: 2 },
      { tip: 'Add spices like chili or pepper', priority: 3 }
    ]
  },
  {
    problem: 'burnt',
    dishType: 'general',
    solutions: [
      { tip: 'Transfer to new pan immediately - DO NOT scrape burnt part', priority: 1 },
      { tip: 'Add peanut butter (1 tbsp) to mask burnt taste', priority: 2 },
      { tip: 'Add extra spices and salt to cover smell', priority: 3 },
      { tip: 'If rice is burnt: place bread slice on top, cover for 5 min', priority: 4 }
    ]
  },
  {
    problem: 'too-oily',
    dishType: 'general',
    solutions: [
      { tip: 'Skim oil from surface with a spoon or ladle', priority: 1 },
      { tip: 'Place bread slices on top to absorb oil, then remove', priority: 2 },
      { tip: 'Add ice cubes in a ladle - oil sticks to it, remove quickly', priority: 3 },
      { tip: 'Refrigerate and remove solid fat layer from top', priority: 4 }
    ]
  },
  {
    problem: 'too-bland',
    dishType: 'general',
    solutions: [
      { tip: 'Add salt first - season properly (taste after each pinch)', priority: 1 },
      { tip: 'Add acid: lemon juice, vinegar, or tamarind', priority: 2 },
      { tip: 'Add spices: garam masala, chili powder, or pepper', priority: 3 },
      { tip: 'Add fresh herbs: coriander, mint, curry leaves', priority: 4 },
      { tip: 'Add umami: soy sauce, cheese, or MSG', priority: 5 }
    ]
  },
  {
    problem: 'too-thick',
    dishType: 'curry',
    solutions: [
      { tip: 'Add water or stock slowly while stirring', priority: 1 },
      { tip: 'Add coconut milk for creamy texture', priority: 2 },
      { tip: 'Add tomato puree to thin and enhance flavor', priority: 3 }
    ]
  },
  {
    problem: 'rice-mushy',
    dishType: 'rice',
    solutions: [
      { tip: 'Spread on a plate and let it cool - dries out excess moisture', priority: 1 },
      { tip: 'Make fried rice - stir fry on high heat with veggies', priority: 2 },
      { tip: 'Make rice balls or patties and shallow fry', priority: 3 },
      { tip: 'Convert to rice pudding/kheer with milk and sugar', priority: 4 }
    ]
  },
  {
    problem: 'rice-undercooked',
    dishType: 'rice',
    solutions: [
      { tip: 'Sprinkle 2-3 tbsp water, cover and cook 5 more minutes on low', priority: 1 },
      { tip: 'Microwave with some water for 2-3 minutes', priority: 2 },
      { tip: 'Make rice pudding - long cooking will soften it', priority: 3 }
    ]
  },
  {
    problem: 'rice-sticky',
    dishType: 'rice',
    solutions: [
      { tip: 'Rinse with hot water to remove excess starch', priority: 1 },
      { tip: 'Spread on plate and separate grains with fork', priority: 2 },
      { tip: 'Make fried rice - works great with sticky rice', priority: 3 }
    ]
  },
  {
    problem: 'lumpy-gravy',
    dishType: 'curry',
    solutions: [
      { tip: 'Use immersion blender to make it smooth', priority: 1 },
      { tip: 'Strain through fine sieve to remove lumps', priority: 2 },
      { tip: 'Whisk vigorously while reheating', priority: 3 }
    ]
  },
  {
    problem: 'curdled-milk',
    dishType: 'curry',
    solutions: [
      { tip: 'Add fresh cream immediately and blend', priority: 1 },
      { tip: 'Add cornstarch slurry and stir on low heat', priority: 2 },
      { tip: 'Strain to use only liquid part, discard solids', priority: 3 },
      { tip: 'Prevention: Add milk at room temp, stir constantly on low heat', priority: 4 }
    ]
  },
  {
    problem: 'eggs-rubbery',
    dishType: 'eggs',
    solutions: [
      { tip: 'Chop and mix into fried rice or noodles', priority: 1 },
      { tip: 'Make egg curry with lots of gravy', priority: 2 },
      { tip: 'Mash with mayo for egg salad sandwich', priority: 3 },
      { tip: 'Next time: Cook on lower heat for shorter time', priority: 4 }
    ]
  },
  {
    problem: 'pasta-sticky',
    dishType: 'pasta',
    solutions: [
      { tip: 'Rinse with hot water, drain, and toss with oil', priority: 1 },
      { tip: 'Make cheesy pasta bake in oven', priority: 2 },
      { tip: 'Stir fry with sauce and vegetables', priority: 3 },
      { tip: 'Next time: Use more water, stir while cooking, add oil', priority: 4 }
    ]
  },
  {
    problem: 'pasta-overcooked',
    dishType: 'pasta',
    solutions: [
      { tip: 'Make mac and cheese - baking helps texture', priority: 1 },
      { tip: 'Make creamy pasta bake with cheese sauce', priority: 2 },
      { tip: 'Stir fry with veggies and thick sauce', priority: 3 }
    ]
  },
  {
    problem: 'dough-too-sticky',
    dishType: 'bread',
    solutions: [
      { tip: 'Add flour gradually (1 tbsp at a time) and knead', priority: 1 },
      { tip: 'Oil your hands instead of adding too much flour', priority: 2 },
      { tip: 'Refrigerate dough for 30 min - easier to handle', priority: 3 }
    ]
  },
  {
    problem: 'dough-too-dry',
    dishType: 'bread',
    solutions: [
      { tip: 'Add water slowly (1 tsp at a time) and knead', priority: 1 },
      { tip: 'Wet your hands and knead to add moisture', priority: 2 },
      { tip: 'Cover with wet cloth for 10 minutes, then knead', priority: 3 }
    ]
  },
  {
    problem: 'dal-not-soft',
    dishType: 'dal',
    solutions: [
      { tip: 'Cook for 2-3 more whistles in pressure cooker', priority: 1 },
      { tip: 'Add baking soda (tiny pinch) and cook more', priority: 2 },
      { tip: 'Simmer covered for 20-30 more minutes', priority: 3 }
    ]
  }
];

async function seedDatabase() {
  try {
    // Clear existing data
    await Recipe.deleteMany({});
    await FixTip.deleteMany({});
    
    console.log('🗑️  Cleared existing data');

    // Insert sample recipes
    await Recipe.insertMany(sampleRecipes);
    console.log('✅ Added sample recipes');

    // Insert fix tips
    await FixTip.insertMany(fixTips);
    console.log('✅ Added fix tips');

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
