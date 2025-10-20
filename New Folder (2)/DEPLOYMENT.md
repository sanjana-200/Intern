# 🚀 Deployment Guide

Step-by-step guide to deploy your Fullstack Authentication & Dashboard application to production.

---

## 🎯 Deployment Options

### Recommended Stack (Easiest & Free)
- **Frontend**: Vercel (Automatic, Free)
- **Backend**: Railway or Render (Free tier available)
- **Database**: MongoDB Atlas (Free tier available)

### Alternative Options
- **All-in-one**: AWS (EC2 + RDS)
- **Serverless**: AWS Lambda + API Gateway
- **Container**: Docker + DigitalOcean/Heroku

---

## 📊 Quick Comparison

| Service | Frontend | Backend | Database | Cost | Difficulty |
|---------|----------|---------|----------|------|------------|
| Vercel + Railway + Atlas | ✅ | ✅ | ✅ | Free | Easy ⭐ |
| Netlify + Render + Atlas | ✅ | ✅ | ✅ | Free | Easy ⭐ |
| AWS (Full Stack) | ✅ | ✅ | ✅ | ~$10/mo | Medium ⭐⭐ |
| DigitalOcean Droplet | ✅ | ✅ | ✅ | $6/mo | Medium ⭐⭐ |

---

## Part 1: Deploy Database (MongoDB Atlas)

### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free"
3. Sign up with email or Google

### Step 2: Create Cluster
1. Click "Build a Database"
2. Choose **FREE** tier (M0)
3. Select cloud provider: **AWS**
4. Choose region: **Closest to you**
5. Cluster Name: `fullstack-dashboard`
6. Click "Create"

⏱️ Wait 3-5 minutes for cluster creation

### Step 3: Setup Database Access
1. Click "Database Access" in left sidebar
2. Click "Add New Database User"
3. Username: `dbuser`
4. Password: Click "Autogenerate Secure Password" → **SAVE THIS!**
5. Database User Privileges: "Read and write to any database"
6. Click "Add User"

### Step 4: Setup Network Access
1. Click "Network Access" in left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

**Note**: For production, restrict to specific IPs

### Step 5: Get Connection String
1. Click "Databases" in left sidebar
2. Click "Connect" on your cluster
3. Click "Connect your application"
4. Copy the connection string:
```
mongodb+srv://dbuser:<password>@fullstack-dashboard.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

5. Replace `<password>` with your actual password
6. Add database name before the `?`:
```
mongodb+srv://dbuser:yourpassword@fullstack-dashboard.xxxxx.mongodb.net/fullstack-dashboard?retryWrites=true&w=majority
```

**Save this connection string!** You'll need it for backend deployment.

---

## Part 2: Deploy Backend (Railway)

### Option A: Railway (Recommended)

#### Step 1: Create Railway Account
1. Go to [Railway.app](https://railway.app/)
2. Click "Login" → "Login with GitHub"
3. Authorize Railway

#### Step 2: Create New Project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. If first time: Click "Configure GitHub App"
4. Select your repository
5. Select the repository again from the list

#### Step 3: Configure Backend
1. Railway will detect your project
2. Click "Add variables" or go to "Variables" tab
3. Add environment variables:

```env
PORT=5000
MONGODB_URI=mongodb+srv://dbuser:yourpassword@fullstack-dashboard.xxxxx.mongodb.net/fullstack-dashboard?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_production_jwt_key_make_this_very_long_and_random_123456789
JWT_EXPIRE=7d
NODE_ENV=production
```

#### Step 4: Configure Root Directory
1. Go to "Settings" tab
2. Find "Root Directory"
3. Set to: `backend`
4. Save

#### Step 5: Deploy
1. Go to "Deployments" tab
2. Click "Deploy"
3. Wait for deployment (2-3 minutes)
4. Once complete, click "View Logs" to verify

#### Step 6: Get Backend URL
1. Go to "Settings" tab
2. Click "Generate Domain"
3. You'll get a URL like: `https://your-app.up.railway.app`
4. **Save this URL!** You'll need it for frontend.

#### Step 7: Test Backend
Visit: `https://your-app.up.railway.app/api/health`

Should see:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

---

### Option B: Render

#### Step 1: Create Render Account
1. Go to [Render.com](https://render.com/)
2. Click "Get Started for Free"
3. Sign up with GitHub

#### Step 2: Create Web Service
1. Click "New +"
2. Select "Web Service"
3. Connect your GitHub repository
4. Click "Connect" next to your repo

#### Step 3: Configure Service
```
Name: fullstack-dashboard-api
Region: Oregon (US West)
Branch: main
Root Directory: backend
Runtime: Node
Build Command: npm install
Start Command: npm start
```

#### Step 4: Add Environment Variables
Click "Advanced" and add:
```env
MONGODB_URI=mongodb+srv://dbuser:yourpassword@fullstack-dashboard.xxxxx.mongodb.net/fullstack-dashboard?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_production_jwt_key_make_this_very_long_and_random_123456789
JWT_EXPIRE=7d
NODE_ENV=production
```

#### Step 5: Select Plan
- Choose "Free" plan
- Click "Create Web Service"
- Wait for deployment (3-5 minutes)

#### Step 6: Get Backend URL
You'll get a URL like: `https://your-app.onrender.com`

**Note**: Free tier sleeps after 15 mins of inactivity (first request will be slow)

---

## Part 3: Deploy Frontend (Vercel)

### Step 1: Create Vercel Account
1. Go to [Vercel.com](https://vercel.com/)
2. Click "Sign Up"
3. Sign up with GitHub

### Step 2: Import Project
1. Click "Add New..." → "Project"
2. Import your GitHub repository
3. Vercel will auto-detect Next.js

### Step 3: Configure Project
```
Framework Preset: Next.js
Root Directory: frontend
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

### Step 4: Add Environment Variable
1. Click "Environment Variables"
2. Add variable:
   - **Key**: `NEXT_PUBLIC_API_URL`
   - **Value**: `https://your-backend-url.railway.app/api`
     (Use your Railway/Render backend URL from Part 2)

### Step 5: Deploy
1. Click "Deploy"
2. Wait 2-3 minutes
3. Once complete, you'll get a URL like: `https://your-app.vercel.app`

### Step 6: Test Deployment
1. Visit your Vercel URL
2. Click "Sign Up"
3. Create an account
4. Verify you can:
   - Login
   - View dashboard
   - Create tasks
   - Edit tasks
   - Delete tasks

---

## 🔧 Post-Deployment Configuration

### Update CORS (Backend)

If you get CORS errors, update `backend/server.js`:

```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'https://your-app.vercel.app',
    'http://localhost:3000' // for local development
  ],
  credentials: true
}));
```

Redeploy backend after this change.

### Custom Domain (Optional)

#### For Vercel (Frontend):
1. Go to Project Settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS setup instructions

#### For Railway (Backend):
1. Go to Settings
2. Under "Domains"
3. Add custom domain
4. Update DNS records

---

## 📊 Monitoring & Logs

### View Backend Logs

**Railway:**
1. Go to your project
2. Click "Deployments"
3. Click "View Logs"

**Render:**
1. Go to your service
2. Click "Logs" tab

### View Frontend Logs

**Vercel:**
1. Go to your project
2. Click "Deployments"
3. Click on latest deployment
4. Click "Logs"

---

## 🐛 Troubleshooting

### Issue: Backend won't deploy

**Check:**
- Correct root directory set to `backend`
- All environment variables added
- MongoDB URI is correct
- package.json has start script

**Solution:**
```json
// backend/package.json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### Issue: Frontend can't connect to backend

**Check:**
- `NEXT_PUBLIC_API_URL` is set correctly
- Backend URL is accessible
- CORS is configured properly

**Test:**
```bash
# Test backend health
curl https://your-backend.railway.app/api/health

# Should return:
# {"status":"OK","message":"Server is running"}
```

### Issue: Database connection failed

**Check:**
- MongoDB Atlas cluster is running
- Connection string has correct password
- Database name is in the URL
- IP whitelist includes 0.0.0.0/0

### Issue: Environment variables not working

**Solution:**
- Redeploy after adding env variables
- Check for typos in variable names
- Ensure `NEXT_PUBLIC_` prefix for frontend vars

### Issue: Build fails on Vercel

**Check:**
- Correct root directory (`frontend`)
- No TypeScript errors
- Dependencies are in package.json
- Node version compatible (18+)

---

## 💰 Cost Breakdown

### Free Tier (Recommended for Demo)

| Service | Free Tier Limits | Enough For |
|---------|-----------------|------------|
| MongoDB Atlas | 512MB storage | 1000+ users |
| Railway | 500 hours/month | Demo/Testing |
| Vercel | 100GB bandwidth | 10000+ visits |
| **Total** | **$0/month** | **Perfect for demo** |

### Paid Tier (Production)

| Service | Cost | When to Upgrade |
|---------|------|----------------|
| MongoDB Atlas | $9/month | > 1000 users |
| Railway | $5/month | 24/7 uptime needed |
| Vercel Pro | $20/month | Team features |
| **Total** | **~$35/month** | **Growing startup** |

---

## 🚀 Quick Deploy Commands

### Update Backend Code
```bash
# Railway auto-deploys on git push
git add .
git commit -m "Update backend"
git push origin main
```

### Update Frontend Code
```bash
# Vercel auto-deploys on git push
git add .
git commit -m "Update frontend"
git push origin main
```

### Manual Redeploy

**Railway:**
1. Go to Deployments
2. Click "Deploy"

**Vercel:**
1. Go to Deployments
2. Click "Redeploy"

---

## 🎯 Deployment Checklist

### Pre-Deployment
- [ ] Code tested locally
- [ ] Environment variables documented
- [ ] Database schema finalized
- [ ] API endpoints tested
- [ ] Frontend build successful

### MongoDB Atlas
- [ ] Cluster created
- [ ] Database user created
- [ ] IP whitelist configured
- [ ] Connection string obtained
- [ ] Connection tested

### Backend (Railway/Render)
- [ ] Repository connected
- [ ] Root directory set
- [ ] Environment variables added
- [ ] Deployment successful
- [ ] Health endpoint accessible
- [ ] Logs checked for errors

### Frontend (Vercel)
- [ ] Repository connected
- [ ] Root directory set
- [ ] API URL configured
- [ ] Deployment successful
- [ ] Site accessible
- [ ] Auth flow tested
- [ ] CRUD operations tested

### Post-Deployment
- [ ] Full user journey tested
- [ ] Error logging configured
- [ ] Performance checked
- [ ] CORS configured
- [ ] SSL/HTTPS working
- [ ] Custom domain (optional)

---

## 📝 Save Your URLs

After deployment, save these for your submission:

```
Frontend URL: https://your-app.vercel.app
Backend URL: https://your-app.railway.app
API Health: https://your-app.railway.app/api/health

MongoDB Connection: mongodb+srv://...
```

---

## 🎉 Congratulations!

Your application is now live and accessible worldwide!

### Share Your Work
- Add URLs to your resume
- Update your portfolio
- Share on LinkedIn
- Include in GitHub README

### Next Steps
1. Monitor application performance
2. Check error logs regularly
3. Gather user feedback
4. Plan feature additions
5. Consider scaling options

---

## 📧 For Submission

Include in your email:

```
Live Demo:
- Frontend: https://your-app.vercel.app
- Backend API: https://your-app.railway.app/api
- Health Check: https://your-app.railway.app/api/health

Test Account (optional):
- Email: demo@example.com
- Password: demo123

Note: The application is deployed and fully functional.
```

---

**Need Help?**

- Railway Docs: https://docs.railway.app/
- Vercel Docs: https://vercel.com/docs
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com/

**Deployment successful!** 🎊
