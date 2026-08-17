# 🔧 TROUBLESHOOTING GUIDE

Common issues and their solutions for Pocket Chef.

---

## 🗄️ DATABASE ISSUES

### MongoDB Connection Failed

**Error:**
```
❌ MongoDB Connection Error: connect ECONNREFUSED
```

**Solutions:**

1. **Check if MongoDB is running:**
   ```bash
   # Windows
   net start MongoDB
   
   # Mac
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   sudo systemctl status mongod
   ```

2. **Verify MongoDB installation:**
   ```bash
   mongod --version
   # Should show: db version v6.x.x or v7.x.x
   ```

3. **Check connection string in .env:**
   ```env
   # Local MongoDB
   MONGODB_URI=mongodb://localhost:27017/pocket-chef
   
   # MongoDB Atlas
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pocket-chef
   ```

4. **Test MongoDB directly:**
   ```bash
   mongosh
   # or
   mongo
   ```

---

### No Data After Seeding

**Problem:** Database seeded but no recipes show up

**Solutions:**

1. **Run seed script again:**
   ```bash
   node server/seedData.js
   ```

2. **Check for errors in console**

3. **Verify data in MongoDB:**
   ```bash
   mongosh
   use pocket-chef
   db.recipes.find()
   db.fixtips.find()
   ```

4. **Clear and re-seed:**
   ```bash
   # The seed script automatically clears old data
   node server/seedData.js
   ```

---

## 🌐 PORT CONFLICTS

### Port 5000 Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**

1. **Kill process on port 5000:**
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # Mac/Linux
   lsof -ti:5000 | xargs kill -9
   
   # Using npx (all platforms)
   npx kill-port 5000
   ```

2. **Or change port in .env:**
   ```env
   PORT=5001
   ```

---

### Port 3000 Already in Use

**Problem:** React dev server can't start

**Solutions:**

1. **Kill process:**
   ```bash
   npx kill-port 3000
   ```

2. **Use different port:**
   ```bash
   # React will prompt and ask to use 3001
   # Press 'Y' to accept
   ```

3. **Set permanent port:**
   ```bash
   # Create .env in client/ folder
   PORT=3001
   ```

---

## 📦 DEPENDENCY ISSUES

### Module Not Found

**Error:**
```
Error: Cannot find module 'express'
Error: Cannot find module 'react'
```

**Solutions:**

1. **Install backend dependencies:**
   ```bash
   npm install
   ```

2. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Install all at once:**
   ```bash
   npm run install-all
   ```

4. **Clear cache and reinstall:**
   ```bash
   # Backend
   rm -rf node_modules package-lock.json
   npm install
   
   # Frontend
   cd client
   rm -rf node_modules package-lock.json
   npm install
   ```

---

### Peer Dependency Warnings

**Warning:** WARN peer dependency XYZ

**Solution:**
```bash
# Usually safe to ignore
# Or force install:
npm install --legacy-peer-deps
```

---

## 🔌 API CONNECTION ISSUES

### Cannot Connect to Backend

**Error in Browser Console:**
```
GET http://localhost:5000/api/recipes net::ERR_CONNECTION_REFUSED
```

**Solutions:**

1. **Verify backend is running:**
   ```bash
   # Check terminal - should see:
   🚀 Server running on port 5000
   ✅ MongoDB Connected
   ```

2. **Start backend:**
   ```bash
   npm run server
   # or
   npm run dev
   ```

3. **Check proxy in client/package.json:**
   ```json
   {
     "proxy": "http://localhost:5000"
   }
   ```

4. **Verify backend URL in axios calls**

---

### CORS Errors

**Error:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solutions:**

1. **Verify CORS middleware in server.js:**
   ```javascript
   const cors = require('cors');
   app.use(cors());
   ```

2. **Specific origin if needed:**
   ```javascript
   app.use(cors({
     origin: 'http://localhost:3000'
   }));
   ```

---

## 🎨 FRONTEND ISSUES

### Blank White Screen

**Problem:** React app shows blank page

**Solutions:**

1. **Check browser console for errors**

2. **Verify all imports:**
   - Check file paths
   - Check component exports

3. **Check for JavaScript errors**

4. **Restart dev server:**
   ```bash
   # Press Ctrl+C to stop
   npm start
   ```

5. **Clear browser cache:**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

---

### Routing Not Working

**Problem:** Direct URLs return 404

**Solutions:**

1. **Development:** Should work automatically

2. **Production build:**
   - Configure server to handle client-side routing
   - Or use HashRouter instead of BrowserRouter

---

### CSS Not Loading

**Problem:** Styles not applied

**Solutions:**

1. **Check import statements:**
   ```javascript
   import './Component.css';
   ```

2. **Verify file paths** (case-sensitive on Linux)

3. **Clear cache and restart:**
   ```bash
   # Stop server (Ctrl+C)
   # Delete cache
   rm -rf node_modules/.cache
   # Restart
   npm start
   ```

---

## 🐛 REACT SPECIFIC ISSUES

### Hooks Error

**Error:**
```
Invalid hook call. Hooks can only be called inside function components
```

**Solutions:**

1. **Multiple React copies:**
   ```bash
   cd client
   npm ls react
   # Should show only one version
   ```

2. **Fix if multiple versions:**
   ```bash
   cd client
   rm -rf node_modules package-lock.json
   npm install
   ```

---

### Too Many Re-renders

**Error:**
```
Too many re-renders. React limits the number of renders
```

**Solutions:**

1. **Check useState calls:**
   ```javascript
   // Wrong ❌
   onClick={setState(value)}
   
   // Correct ✅
   onClick={() => setState(value)}
   ```

2. **Check useEffect dependencies**

---

## 🔍 SEARCH/FILTER ISSUES

### No Results Found

**Problem:** Search returns empty array

**Solutions:**

1. **Verify database has data:**
   ```bash
   node server/seedData.js
   ```

2. **Check search criteria:**
   - Ingredient names should match database
   - Example: use "rice" not "rices"

3. **Check API response:**
   - Open browser DevTools → Network tab
   - Check API response data

---

### Incorrect Match Percentage

**Problem:** Match % seems wrong

**Solution:**
- Algorithm compares ingredients
- At least 60% match required
- Try more specific ingredient names

---

## 🍳 COOK MODE ISSUES

### Timer Not Working

**Problem:** Timer doesn't start/stop

**Solutions:**

1. **Check browser console** for errors

2. **Verify state management:**
   - isTimerRunning state
   - timeLeft state

3. **Check useEffect cleanup**

---

### Steps Not Advancing

**Problem:** Next button doesn't work

**Solutions:**

1. **Check recipe data:**
   - Ensure steps array exists
   - Check currentStep state

2. **Verify button handler**

---

## 🧪 TESTING ISSUES

### API Returns 400/500 Errors

**400 Bad Request:**
- Check request body format
- Verify required fields
- Check data types

**500 Server Error:**
- Check server console logs
- Verify database connection
- Check route handlers

**Solutions:**

1. **Test with curl:**
   ```bash
   curl -X POST http://localhost:5000/api/cook-now \
     -H "Content-Type: application/json" \
     -d '{"ingredients": ["rice"]}'
   ```

2. **Check server logs** for detailed errors

3. **Add console.log** in route handlers

---

## 💾 BUILD ISSUES

### Build Fails

**Error during `npm run build`**

**Solutions:**

1. **Check for warnings/errors:**
   ```bash
   cd client
   npm run build
   ```

2. **Fix all ESLint warnings**

3. **Check for unused variables**

4. **Ignore build warnings if needed:**
   ```bash
   CI=false npm run build
   ```

---

## 🔑 ENVIRONMENT VARIABLE ISSUES

### .env Not Working

**Problem:** Environment variables not loaded

**Solutions:**

1. **Verify .env location:**
   - Should be in project root (not client/)

2. **Check .env format:**
   ```env
   # No spaces around =
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/pocket-chef
   ```

3. **Restart server** after .env changes

4. **Check dotenv import:**
   ```javascript
   require('dotenv').config();
   ```

---

## 📱 MOBILE ISSUES

### Layout Broken on Mobile

**Solutions:**

1. **Check viewport meta tag** in index.html:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1" />
   ```

2. **Test responsive CSS:**
   - Use browser DevTools mobile view
   - Check media queries

3. **Verify touch events** work properly

---

## 🆘 GENERAL DEBUGGING TIPS

### Enable Detailed Logging

**Backend:**
```javascript
// Add to server.js
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
```

**Frontend:**
```javascript
// Add to API calls
console.log('Request:', data);
console.log('Response:', response.data);
```

### Check Versions

```bash
node --version    # Should be v14+
npm --version     # Should be v6+
mongod --version  # Should be v4+
```

### Fresh Start

When all else fails:

```bash
# Stop all servers (Ctrl+C)

# Backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd client
rm -rf node_modules package-lock.json
npm install
cd ..

# Clear database and reseed
node server/seedData.js

# Restart
npm run dev
```

---

## 📞 STILL HAVING ISSUES?

1. **Check error message carefully**
2. **Search error on Google/Stack Overflow**
3. **Check if issue is known** on GitHub
4. **Review recent code changes**
5. **Ask for help** with:
   - Error message
   - Steps to reproduce
   - Your environment (OS, Node version, etc.)

---

**Need more help? Check the README.md for detailed setup instructions!**
