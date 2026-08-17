# 🍳 Pocket Chef - A Smart Cooking Assistant

![MERN Stack](https://img.shields.io/badge/Stack-MERN-success)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)
![React](https://img.shields.io/badge/Frontend-React-blue)
![Node.js](https://img.shields.io/badge/Backend-Node.js-green)
![Express](https://img.shields.io/badge/API-Express-lightgrey)

**Pocket Chef** is a web-based cooking assistant built using the MERN stack. Unlike traditional recipe websites, it provides multiple independent cooking-related features, each solving a real-life kitchen problem.

## 🎯 Core Philosophy

- **Minimal** - Clean, distraction-free interface
- **Practical** - Solves real cooking problems
- **Decision-based** - Not just recipe browsing
- **Mobile-first** - Works great on all devices
- **Independent Features** - Use any feature without completing others

## 🧩 Features

### 1️⃣ What Can I Cook Right Now?
**Purpose:** Suggest dishes based on available ingredients  
Enter your ingredients and instantly get recipe suggestions with match percentages.

### 2️⃣ Quick Cooking (Time-Based)
**Purpose:** Help users cook fast with limited time  
Filter recipes by:
- Time limit (5/10/20 minutes)
- Cooking method (pan/kettle/no gas)
- Available ingredients

### 3️⃣ Mood-Based Cooking
**Purpose:** Suggest food based on user mood  
Choose your mood:
- 😴 Lazy - Minimal effort recipes
- 🤧 Sick - Comfort & healing food
- 😋 Craving - Tasty & satisfying
- 💪 Healthy - Nutritious meals
- 💰 Budget - Affordable options

### 4️⃣ Fix My Dish
**Purpose:** Rescue failed cooking attempts  
Get instant fixes for:
- Too salty 🧂
- Too spicy 🌶️
- Too sour 🍋
- Too watery 💧
- Burnt 🔥
- And more!

### 5️⃣ Hostel / Bachelor Mode
**Purpose:** Cooking with limitations  
Filter recipes by constraints:
- One pan only
- No fridge
- Low budget
- No gas

### 6️⃣ Recipe Remix
**Purpose:** Modify recipes into creative variations  
Transform any recipe into:
- 🌶️ Spicy Version
- 🥗 Healthy Version
- 🍜 Street-Style Version
- 👶 Kids Version

### 7️⃣ Step-by-Step Cook Mode
**Purpose:** Act as a cooking companion  
- Shows ONE step at a time
- Built-in timers
- Progress tracking
- Clean, distraction-free UI

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM library

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Step 1: Clone the Repository
```bash
git clone <your-repo-url>
cd PC
```

### Step 2: Install Dependencies

#### Install Backend Dependencies
```bash
npm install
```

#### Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

Or use the convenience script:
```bash
npm run install-all
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pocket-chef
NODE_ENV=development
```

**For MongoDB Atlas** (cloud database):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pocket-chef
```

### Step 4: Seed the Database

Populate the database with sample recipes and fix tips:
```bash
node server/seedData.js
```

You should see:
```
✅ MongoDB Connected
🗑️  Cleared existing data
✅ Added sample recipes
✅ Added fix tips
🎉 Database seeded successfully!
```

### Step 5: Start the Application

#### Development Mode (Both servers simultaneously)
```bash
npm run dev
```

This will start:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

#### Production Mode

Start backend:
```bash
npm start
```

Build frontend:
```bash
cd client
npm run build
```

## 📁 Project Structure

```
PC/
├── client/                    # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Navbar.js
│   │   │   ├── Navbar.css
│   │   │   ├── RecipeCard.js
│   │   │   └── RecipeCard.css
│   │   ├── pages/            # Feature pages
│   │   │   ├── Home.js
│   │   │   ├── Home.css
│   │   │   ├── CookNow.js
│   │   │   ├── QuickCook.js
│   │   │   ├── MoodCook.js
│   │   │   ├── FixDish.js
│   │   │   ├── HostelMode.js
│   │   │   ├── RecipeRemix.js
│   │   │   ├── StepByCook.js
│   │   │   ├── FeaturePage.css
│   │   │   └── StepByCook.css
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── server/                   # Node.js Backend
│   ├── models/              # Database models
│   │   ├── Recipe.js
│   │   └── FixTip.js
│   ├── routes/              # API routes
│   │   ├── recipes.js
│   │   ├── cookNow.js
│   │   ├── quickCook.js
│   │   ├── moodCook.js
│   │   ├── fixDish.js
│   │   ├── hostelMode.js
│   │   └── remix.js
│   ├── server.js            # Express server
│   └── seedData.js          # Database seeding
├── .env                     # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Recipes
- `GET /api/recipes` - Get all recipes
- `GET /api/recipes/:id` - Get single recipe
- `POST /api/recipes` - Create new recipe

### Features
- `POST /api/cook-now` - Find recipes by ingredients
- `POST /api/quick-cook` - Filter by time and method
- `POST /api/mood-cook` - Find by mood
- `POST /api/fix-dish` - Get fix tips
- `GET /api/fix-dish/problems` - Get all problems
- `POST /api/hostel-mode` - Filter by constraints
- `POST /api/remix/:id` - Remix a recipe

## 🎨 UI Design Choices

- **Color Scheme:**
  - Primary: `#FF6B35` (Orange)
  - Secondary: `#4ECDC4` (Turquoise)
  - Success: `#95E1D3` (Mint)
  - Warning: `#F38181` (Coral)

- **Layout:**
  - Card-based design
  - Grid layouts for features
  - Mobile-first responsive design
  - Minimal text, maximum icons

- **Typography:**
  - System fonts for fast loading
  - Clear hierarchy
  - Readable sizes (16px base)

## 🚀 Usage Guide

### Adding New Recipes

You can add recipes via the API or directly in MongoDB:

```javascript
POST /api/recipes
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
  "moods": ["lazy", "budget"],
  "hostelFriendly": {
    "onePan": true,
    "noFridge": true,
    "lowBudget": true,
    "noGas": false
  },
  "category": "snack"
}
```

### Adding Fix Tips

```javascript
POST to MongoDB directly or add to seedData.js:

{
  "problem": "too-salty",
  "dishType": "general",
  "solutions": [
    { "tip": "Add a peeled potato", "priority": 1 }
  ]
}
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB service (Windows)
net start MongoDB

# Start MongoDB service (Mac/Linux)
sudo systemctl start mongod
```

### Port Already in Use
```bash
# Kill process on port 5000
npx kill-port 5000

# Or change PORT in .env file
PORT=5001
```

### Module Not Found Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

cd client
rm -rf node_modules package-lock.json
npm install
```

## 🔮 Future Enhancements

- [ ] User authentication & saved recipes
- [ ] Shopping list generator
- [ ] Voice-guided cooking mode
- [ ] Recipe ratings & reviews
- [ ] Nutritional information
- [ ] Smart grocery recommendations
- [ ] Multi-language support
- [ ] Recipe image uploads
- [ ] Social sharing features
- [ ] Progressive Web App (PWA)

## 👥 Target Audience

- Students living away from home
- Bachelors & working professionals
- Cooking beginners
- Busy people with limited time
- Hostel residents with limited resources

## 📱 Mobile Experience

The app is designed mobile-first:
- Touch-friendly buttons
- Large tap targets
- Minimal scrolling
- One-handed operation
- Fast loading times

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Built with MERN Stack
- UI inspired by modern cooking apps
- Recipe data structure designed for Indian cuisine
- Icons: Native emoji support

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check existing issues first
- Provide detailed reproduction steps

---

**Made with ❤️ for everyday cooks**

🍳 Happy Cooking! 🍳
