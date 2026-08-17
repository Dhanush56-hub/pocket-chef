const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  // REQUIRED ingredients - user MUST have all of these
  requiredIngredients: [{
    name: String,
    quantity: String
  }],
  // OPTIONAL ingredients - nice to have but recipe works without them
  optionalIngredients: [{
    name: String,
    quantity: String
  }],
  // Legacy field - kept for backward compatibility
  ingredients: [{
    name: String,
    quantity: String
  }],
  steps: [String],
  timeRequired: {
    type: Number, // in minutes
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Easy'
  },
  cookingMethod: {
    type: String,
    enum: ['pan', 'no-gas', 'kettle', 'oven', 'microwave', 'any'],
    default: 'any'
  },
  moods: [{
    type: String,
    enum: ['lazy', 'sick', 'craving', 'healthy', 'budget']
  }],
  hostelFriendly: {
    onePan: Boolean,
    noFridge: Boolean,
    lowBudget: Boolean,
    noGas: Boolean
  },
  category: {
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'snack', 'dessert'],
    default: 'snack'
  },
  servings: {
    type: Number,
    default: 2
  },
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster ingredient matching
recipeSchema.index({ 'requiredIngredients.name': 1 });
recipeSchema.index({ 'ingredients.name': 1 });
recipeSchema.index({ moods: 1 });
recipeSchema.index({ timeRequired: 1 });

module.exports = mongoose.model('Recipe', recipeSchema);
