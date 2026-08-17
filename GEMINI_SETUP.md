# 🤖 Google Gemini AI Setup Guide

## Quick Setup (2 minutes)

### Step 1: Get Your FREE API Key

1. **Visit Google AI Studio**: https://aistudio.google.com/app/apikey
2. **Sign in** with your Google account
3. Click **"Get API Key"** or **"Create API Key"**
4. Click **"Create API key in new project"**
5. **Copy** the generated API key (looks like: `AIzaSyB...`)

### Step 2: Add API Key to Your Project

1. Open the `.env` file in your project root
2. Replace `your_api_key_here` with your actual key:

```env
GEMINI_API_KEY=AIzaSyB_your_actual_key_here_xxxxxxxxxxxxx
```

3. **Save the file**

### Step 3: Restart the Server

- Stop the current server (Ctrl+C in terminal)
- Run: `npm run dev`

---

## ✅ Verify It's Working

1. Open http://localhost:3000
2. Go to **"What Can I Cook Right Now?"**
3. Enter any ingredients: `eggs, chilli, onion`
4. Click **"Find Recipes"**
5. Check your terminal - you should see:
   - `🤖 Using Google Gemini AI...`
   - `✅ Gemini generated X recipes`

If you see that - **CONGRATULATIONS!** You're using real AI! 🎉

---

## 🔄 Fallback System

If Gemini fails or quota exceeded:
- System automatically falls back to rule-based recipes
- You'll see: `📋 Using rule-based recipe generation`
- No errors, always works!

---

## 📊 Free Tier Limits

- **Requests/minute**: 15
- **Requests/day**: 1,500
- **Requests/month**: 1,000,000
- **Cost**: 100% FREE ✅

More than enough for your project!

---

## 🔒 Security Note

**NEVER commit your API key to GitHub!**

The `.env` file is already in `.gitignore`, so your key stays private.

---

## ❓ Troubleshooting

### "API key not valid"
- Double-check you copied the entire key
- Make sure there are no spaces before/after the key
- Key should start with `AIzaSy...`

### "403 Forbidden"
- Your API key might not be activated yet
- Wait 2-3 minutes and try again
- Check Google AI Studio console for restrictions

### Still using rule-based?
- Check terminal output for error messages
- Verify `.env` file has the correct key
- Restart the server after adding key

---

## 🎯 What Changes?

### Before (Rule-based):
- Fixed recipes for common combinations
- Same recipes every time
- Limited variety

### After (Gemini AI):
- Creative, unique recipes
- Natural cooking instructions
- Handles ANY ingredient combination
- Never repeats the same recipe
- Professional chef-quality suggestions

---

Enjoy your AI-powered cooking assistant! 👨‍🍳🤖
