const mongoose = require('mongoose');

const fixTipSchema = new mongoose.Schema({
  problem: {
    type: String,
    required: true,
    enum: [
      'too-salty', 'too-spicy', 'too-sour', 'too-watery', 'too-sweet', 'burnt', 'undercooked',
      'too-oily', 'too-bland', 'too-thick',
      'rice-mushy', 'rice-undercooked', 'rice-sticky',
      'lumpy-gravy', 'curdled-milk',
      'eggs-rubbery',
      'pasta-sticky', 'pasta-overcooked',
      'dough-too-sticky', 'dough-too-dry',
      'dal-not-soft'
    ]
  },
  dishType: {
    type: String,
    default: 'general' // curry, rice, pasta, soup, bread, eggs, dal, general
  },
  solutions: [{
    tip: String,
    priority: Number // 1 = try this first
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('FixTip', fixTipSchema);
