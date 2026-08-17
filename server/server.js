const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch((err) => console.error('❌ MongoDB Connection Error:', err));

// API Routes
app.use('/api/recipes', require('./routes/recipes'));
app.use('/api/cook-now', require('./routes/aiRecipeGenerator')); // Recipe generator
app.use('/api/quick-cook', require('./routes/quickCook'));
app.use('/api/mood-cook', require('./routes/moodCook'));
app.use('/api/fix-dish', require('./routes/fixDish'));
app.use('/api/hostel-mode', require('./routes/hostelMode'));
app.use('/api/remix', require('./routes/remix'));

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Pocket Chef API 🍳' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
