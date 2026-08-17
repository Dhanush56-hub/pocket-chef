# 🚀 DEPLOYMENT GUIDE

Step-by-step guide to deploy Pocket Chef to production.

---

## 📋 PRE-DEPLOYMENT CHECKLIST

- [ ] All features tested locally
- [ ] Database seeded with data
- [ ] Environment variables configured
- [ ] Build completes without errors
- [ ] No console errors in browser
- [ ] API endpoints tested
- [ ] Mobile responsiveness verified

---

## 🗄️ OPTION 1: MONGODB ATLAS (Cloud Database)

### Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new cluster (Free tier available)

### Step 2: Configure Database

1. **Create Database User:**
   - Security → Database Access
   - Add New User
   - Username: `pocketchef-admin`
   - Password: (Generate strong password)
   - Built-in Role: `Read and write to any database`

2. **Whitelist IP Addresses:**
   - Security → Network Access
   - Add IP Address
   - Allow Access from Anywhere: `0.0.0.0/0` (for development)
   - Or specific IPs for production

3. **Get Connection String:**
   - Databases → Connect → Connect your application
   - Copy connection string:
   ```
   mongodb+srv://pocketchef-admin:<password>@cluster0.xxxxx.mongodb.net/pocket-chef?retryWrites=true&w=majority
   ```

### Step 3: Update Environment Variables

```env
MONGODB_URI=mongodb+srv://pocketchef-admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/pocket-chef
```

### Step 4: Seed Atlas Database

```bash
# Update .env with Atlas URI
node server/seedData.js
```

---

## 🖥️ OPTION 2: BACKEND DEPLOYMENT

### A. Railway.app (Recommended - Free Tier)

1. **Sign Up:**
   - Go to [Railway.app](https://railway.app)
   - Sign up with GitHub

2. **Create New Project:**
   - New Project → Deploy from GitHub repo
   - Or: New Project → Empty Project → New Service

3. **Configure Environment Variables:**
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://...
   NODE_ENV=production
   ```

4. **Configure Start Command:**
   - Settings → Build & Deploy
   - Start Command: `node server/server.js`

5. **Deploy:**
   - Push code to GitHub
   - Railway auto-deploys on push

6. **Get Backend URL:**
   - Copy Railway URL: `https://pocketchef-production.up.railway.app`

---

### B. Render.com (Alternative)

1. **Sign Up:** [Render.com](https://render.com)

2. **Create Web Service:**
   - New → Web Service
   - Connect GitHub repository

3. **Configure:**
   - Name: `pocket-chef`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `node server/server.js`
   - Instance Type: `Free`

4. **Environment Variables:**
   ```
   MONGODB_URI=mongodb+srv://...
   NODE_ENV=production
   ```

5. **Deploy** (automatic)

---

### C. Heroku (Classic Option)

1. **Install Heroku CLI:**
   ```bash
   npm install -g heroku
   ```

2. **Login:**
   ```bash
   heroku login
   ```

3. **Create App:**
   ```bash
   heroku create pocket-chef-api
   ```

4. **Set Environment Variables:**
   ```bash
   heroku config:set MONGODB_URI=mongodb+srv://...
   heroku config:set NODE_ENV=production
   ```

5. **Deploy:**
   ```bash
   git push heroku main
   ```

6. **Open:**
   ```bash
   heroku open
   ```

---

## 🌐 OPTION 3: FRONTEND DEPLOYMENT

### A. Vercel (Recommended for React)

1. **Sign Up:** [Vercel.com](https://vercel.com)

2. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

3. **Build Frontend:**
   ```bash
   cd client
   npm run build
   ```

4. **Deploy:**
   ```bash
   vercel --prod
   ```

5. **Configure:**
   - Project Name: `pocket-chef`
   - Framework: `Create React App`
   - Root Directory: `client`

6. **Environment Variables:**
   ```
   REACT_APP_API_URL=https://your-backend-url.railway.app
   ```

7. **Update API Calls:**
   ```javascript
   // client/src/App.js or create config file
   const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
   
   // In axios calls:
   axios.post(`${API_URL}/api/cook-now`, data);
   ```

---

### B. Netlify (Alternative)

1. **Sign Up:** [Netlify.com](https://www.netlify.com)

2. **Build:**
   ```bash
   cd client
   npm run build
   ```

3. **Deploy via CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=client/build
   ```

4. **Or Deploy via UI:**
   - Drag & drop `client/build` folder
   - Or connect GitHub repo

5. **Configure:**
   - Build command: `cd client && npm run build`
   - Publish directory: `client/build`

6. **Environment Variables:**
   - Site settings → Environment variables
   - Add `REACT_APP_API_URL`

7. **Redirects (for React Router):**
   Create `client/public/_redirects`:
   ```
   /* /index.html 200
   ```

---

### C. GitHub Pages (Static Only)

1. **Install gh-pages:**
   ```bash
   cd client
   npm install --save-dev gh-pages
   ```

2. **Update package.json:**
   ```json
   {
     "homepage": "https://yourusername.github.io/pocket-chef",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages:**
   - Repository Settings → Pages
   - Source: `gh-pages` branch

---

## 🔐 PRODUCTION CONFIGURATION

### Update CORS

```javascript
// server/server.js
const cors = require('cors');

const allowedOrigins = [
  'https://pocket-chef.vercel.app',
  'https://pocketchef.netlify.app',
  'http://localhost:3000' // for local testing
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
```

### Environment-Specific Config

```javascript
// server/server.js
const isDevelopment = process.env.NODE_ENV === 'development';

if (isDevelopment) {
  app.use(cors()); // Allow all in development
} else {
  app.use(cors({ origin: allowedOrigins })); // Restrict in production
}
```

### Security Headers

```bash
npm install helmet
```

```javascript
// server/server.js
const helmet = require('helmet');
app.use(helmet());
```

### Rate Limiting

```bash
npm install express-rate-limit
```

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## 📊 MONITORING & LOGGING

### Add Logging

```bash
npm install morgan
```

```javascript
// server/server.js
const morgan = require('morgan');
app.use(morgan('combined'));
```

### Error Tracking

Consider services like:
- [Sentry](https://sentry.io) - Error monitoring
- [LogRocket](https://logrocket.com) - Session replay
- [New Relic](https://newrelic.com) - Performance monitoring

---

## ✅ POST-DEPLOYMENT CHECKLIST

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Database connected and populated
- [ ] Environment variables set
- [ ] CORS configured correctly
- [ ] All API endpoints working
- [ ] Frontend can connect to backend
- [ ] All features tested on live site
- [ ] Mobile responsiveness verified
- [ ] SSL certificate active (https)
- [ ] Error monitoring configured
- [ ] Domain name configured (optional)

---

## 🌍 CUSTOM DOMAIN (Optional)

### For Vercel:

1. **Buy Domain** (Namecheap, GoDaddy, etc.)

2. **Add to Vercel:**
   - Project Settings → Domains
   - Add your domain

3. **Configure DNS:**
   - Add A record pointing to Vercel IP
   - Or CNAME record to Vercel

### For Backend (Railway/Render):

1. **Custom Domain:**
   - Add domain in service settings
   - Update DNS records

---

## 🔄 CONTINUOUS DEPLOYMENT

### GitHub Actions (Auto-deploy on push)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    
    - name: Install dependencies
      run: |
        npm install
        cd client && npm install
    
    - name: Build
      run: cd client && npm run build
    
    - name: Deploy to Vercel
      run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

---

## 💰 COST ESTIMATE

### Free Tier (Perfect for portfolios):
- **MongoDB Atlas:** Free (512MB storage)
- **Railway/Render:** Free tier available
- **Vercel/Netlify:** Free for personal projects

### Paid (if scaling):
- **MongoDB Atlas:** $9-57/month
- **Railway:** $5+/month
- **Vercel Pro:** $20/month
- **Domain:** $10-15/year

---

## 🎯 DEPLOYMENT STRATEGY

### Recommended Approach:

1. **Phase 1: Free Tier**
   - MongoDB Atlas (Free)
   - Railway (Backend)
   - Vercel (Frontend)
   - Test with real users

2. **Phase 2: Scale if needed**
   - Upgrade database
   - Add caching (Redis)
   - CDN for assets
   - Auto-scaling

---

## 🐛 COMMON DEPLOYMENT ISSUES

### Build Fails

**Solution:**
```bash
# Test build locally first
cd client
npm run build

# Check for errors
# Fix warnings
```

### Environment Variables Not Working

**Solution:**
- Restart service after adding variables
- Check variable names (no typos)
- Don't commit .env to git

### CORS Errors in Production

**Solution:**
- Add frontend URL to CORS whitelist
- Include both www and non-www versions
- Check https vs http

### Database Connection Timeout

**Solution:**
- Check IP whitelist in MongoDB Atlas
- Verify connection string
- Check database user permissions

---

## 📈 PERFORMANCE OPTIMIZATION

### Frontend:

```javascript
// Code splitting
import React, { lazy, Suspense } from 'react';

const CookNow = lazy(() => import('./pages/CookNow'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CookNow />
    </Suspense>
  );
}
```

### Backend:

```javascript
// Compression
const compression = require('compression');
app.use(compression());

// Caching
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=300');
  next();
});
```

---

## 🎉 YOU'RE LIVE!

After deployment:

1. **Test everything** on live site
2. **Share your project:**
   - Add to portfolio
   - Share on LinkedIn
   - Post on Twitter
   - GitHub README with live links

3. **Monitor usage:**
   - Check error logs
   - Monitor performance
   - Gather user feedback

---

**Happy Deploying! 🚀**

Your Pocket Chef is now available to the world! 🌍🍳
