# 🚀 Deployment Guide - Full-Stack Portfolio

Complete step-by-step instructions to deploy your portfolio to production.

## 📋 Prerequisites

1. GitHub account (free)
2. Vercel account (free)
3. Railway or Render account (free)
4. Git installed on your machine

---

## **STEP 1: Initialize Git Repository**

Navigate to your portfolio folder and initialize Git:

```bash
cd /Users/prudhvinadh/Desktop/my-portfolio

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial portfolio commit"
```

## **STEP 2: Create GitHub Repository**

1. Go to **https://github.com/new**
2. Create a repository named `my-portfolio`
3. Don't initialize with README (we already have one)
4. Click "Create repository"

Copy the commands shown and run them:

```bash
git remote add origin https://github.com/YOUR_USERNAME/my-portfolio.git
git branch -M main
git push -u origin main
```

✅ Your code is now on GitHub!

---

## **STEP 3: Deploy Frontend to Vercel**

### Option A: Frontend Only (Recommended for beginners)

1. Go to **https://vercel.com**
2. Click "Sign up" → "Continue with GitHub"
3. Authorize Vercel with GitHub
4. Click "Add New..." → "Project"
5. Select your `my-portfolio` repository
6. **In Build & Output Settings:**
   - **Build Command**: Leave empty (static site)
   - **Output Directory**: `.` (root directory)
7. Click "Deploy"

✅ Frontend is live! You'll get a URL like: `https://my-portfolio-xyz.vercel.app`

### Update Frontend to Point to Live Backend

After backend is deployed, update your `script.js`:

```javascript
// Change this:
const API_BASE_URL = 'http://localhost:5000/api';

// To your live backend URL:
const API_BASE_URL = 'https://your-backend-url.com/api';
```

---

## **STEP 4: Deploy Backend to Railway (Easiest)**

### Setup Railway Deployment

1. Go to **https://railway.app**
2. Click "Start Project"
3. Select "GitHub Repo"
4. Authorize Railway with GitHub
5. Select `my-portfolio` repository
6. Select `/backend` as the root directory
7. Add environment variables:
   ```
   PORT=5000
   NODE_ENV=production
   ```
8. Click "Deploy"

✅ Backend is live! Railway gives you a URL like: `https://my-portfolio-prod-xyz.railway.app`

### Configure CORS for Production

Update your `backend/server.js`:

```javascript
// Replace the CORS line:
app.use(cors());

// With this to allow your Vercel URL:
app.use(cors({
    origin: ['https://your-vercel-url.vercel.app', 'http://localhost:3000'],
    credentials: true
}));
```

---

## **Alternative: Deploy Both on Single Platform (Heroku)**

If you prefer everything in one place:

### Create Heroku App

1. Go to **https://heroku.com**
2. Sign up (free tier available)
3. Create new app: `my-portfolio`
4. Go to "Deploy" tab
5. Connect to GitHub
6. Select your repository
7. Click "Deploy Branch"

### Serve Frontend from Backend

Create a `public` folder in backend to serve frontend:

```
backend/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── script.js
└── server.js
```

In `server.js`, add:

```javascript
app.use(express.static(path.join(__dirname, 'public')));

// Serve index.html for all non-API routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
```

---

## **STEP 5: Update Frontend API URL**

### For Vercel + Railway Setup

Edit `script.js` and change:

```javascript
const API_BASE_URL = 'https://your-railway-backend-url.railway.app/api';
```

### Commit and Push

```bash
git add script.js
git commit -m "Update API URL for production"
git push origin main
```

Vercel automatically redeploys! ✅

---

## **STEP 6: Test Your Deployment**

### Test Frontend
1. Visit your Vercel URL: `https://your-portfolio-xyz.vercel.app`
2. Check all pages load correctly
3. Verify dark theme displays properly

### Test Backend
```bash
curl https://your-railway-backend-url.railway.app/api/health
```

Should return:
```json
{"status":"Backend is running!"}
```

### Test Contact Form
1. Fill out contact form on live site
2. Submit
3. Check backend logs for success message
4. Verify message in `backend/data/contacts.json`

---

## **STEP 7: Custom Domain (Optional)**

### Add Custom Domain to Vercel

1. Go to Vercel project settings
2. Click "Domains"
3. Add your domain (e.g., prudhvinama.dev)
4. Update DNS records as instructed by Vercel

### Add Custom Domain to Railway

1. Go to Railway project settings
2. Add custom domain
3. Configure DNS

---

## **Troubleshooting**

### Contact Form Not Working
**Problem**: Form submission fails  
**Solution**: 
- Check backend is running: `curl your-backend-url/api/health`
- Verify CORS is configured correctly
- Check browser console for errors

### Images Not Loading
**Problem**: Profile picture not showing  
**Solution**:
- Convert `.heic` to `.jpg`
- Ensure `profile.jpg` is in `assets/images/`
- Use relative path: `assets/images/profile.jpg`

### Backend Crashes After Deployment
**Problem**: 404 or 500 errors  
**Solution**:
- Check Railway/Render logs
- Verify `package.json` has all dependencies
- Ensure `npm install` ran during build

### Deployment Fails
**Problem**: Build error  
**Solution**:
```bash
# Test locally first
cd backend
npm install
npm start

# Then commit and push
git add .
git commit -m "Fix deployment"
git push origin main
```

---

## **Deployment Comparison**

| Platform | Frontend | Backend | Free Tier | Notes |
|----------|----------|---------|-----------|-------|
| **Vercel** | ✅ Excellent | ❌ Limited | ✅ Yes | Best for static sites |
| **Railway** | ⚠️ Limited | ✅ Great | ✅ Yes | Perfect for Node.js |
| **Heroku** | ✅ Ok | ✅ Good | ⚠️ Paid now | All-in-one option |
| **AWS** | ✅ Best | ✅ Best | ✅ Free tier | Complex setup |
| **DigitalOcean** | ✅ Very Good | ✅ Very Good | ❌ No | $5+/month |

---

## **Next Steps After Deployment**

- ✅ Share your portfolio URL with others
- ✅ Update GitHub profile with portfolio link
- ✅ Add more projects as you build them
- ✅ Monitor backend logs for contact submissions
- ✅ Set up email notifications (Phase 2)
- ✅ Add analytics tracking (Phase 2)

---

## **Environment Variables Checklist**

### Frontend
- ✅ Update API_BASE_URL in script.js
- ✅ Ensure deployed URL is production-ready

### Backend
```
PORT=5000 (or auto-assigned by platform)
NODE_ENV=production
CORS_ORIGIN=https://your-vercel-url.vercel.app
```

---

## **Quick Commands Reference**

```bash
# Git commands
git status              # Check changes
git add .              # Stage all files
git commit -m "msg"    # Commit changes
git push origin main   # Push to GitHub

# Backend testing
npm start              # Run locally
curl localhost:5000/api/health  # Test API

# Fix deployment issues
npm install            # Reinstall dependencies
git pull origin main   # Get latest
```

---

## **Support & Resources**

- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app
- Express.js Guide: https://expressjs.com
- CORS Documentation: https://www.npmjs.com/package/cors

---

## **Deployment Checklist**

- [ ] Git repository created locally
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Vercel account created and connected
- [ ] Frontend deployed to Vercel
- [ ] Railway/Render account created
- [ ] Backend deployed
- [ ] CORS configured in backend
- [ ] API URL updated in frontend script.js
- [ ] Frontend redeployed after URL update
- [ ] All sections load correctly
- [ ] Contact form works end-to-end
- [ ] Projects display correctly
- [ ] No console errors in browser

---

**Your portfolio is now production-ready! 🎉**

Once you complete these steps, share your live URL and celebrate! 🚀
