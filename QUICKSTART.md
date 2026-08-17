# 🚀 QUICK START GUIDE

## Get Pocket Chef running in 5 minutes!

### ⚡ Fast Setup

1. **Install Dependencies**
   ```bash
   npm run install-all
   ```

2. **Start MongoDB**
   ```bash
   # Windows
   net start MongoDB
   
   # Mac/Linux
   sudo systemctl start mongod
   ```

3. **Seed Database**
   ```bash
   node server/seedData.js
   ```

4. **Run the App**
   ```bash
   npm run dev
   ```

5. **Open Browser**
   ```
   http://localhost:3000
   ```

### ✅ You're ready to cook!

---

## 🎯 First Time Testing?

Try this flow:

1. **Home Page** → Click "What Can I Cook?"
2. Enter: `rice, eggs, onion`
3. Click "Find Recipes"
4. Click "Cook This" on any recipe
5. Experience Step-by-Step Cook Mode!

---

## 🔧 Common Issues

**MongoDB not found?**
```bash
# Install MongoDB Community Edition
# Visit: https://www.mongodb.com/try/download/community
```

**Port 3000 in use?**
```bash
npx kill-port 3000
```

**Port 5000 in use?**
```bash
npx kill-port 5000
# Or change in .env: PORT=5001
```

---

## 📝 Sample Test Data

After seeding, you'll have:
- 8 Sample Recipes (Maggi, Bread Omelette, Lemon Rice, etc.)
- 6 Fix Tips (for common cooking problems)
- All moods, constraints, and methods configured

---

## 🎨 Feature Testing Checklist

- [ ] What Can I Cook - Enter ingredients
- [ ] Quick Cook - Set time limit & method
- [ ] Mood Cook - Select a mood
- [ ] Fix Dish - Choose a problem
- [ ] Hostel Mode - Select constraints
- [ ] Recipe Remix - Remix a recipe
- [ ] Step-by-Step - Cook with timer

---

**Need help? Check the main README.md**
