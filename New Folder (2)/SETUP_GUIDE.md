# 🚀 Quick Setup Guide

Complete step-by-step guide to set up and run the Fullstack Authentication & Dashboard application.

## Prerequisites Check

Before starting, ensure you have:

- ✅ **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- ✅ **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- ✅ **Git** (optional but recommended)
- ✅ **Code Editor** (VS Code recommended)

### Verify Installation

```bash
node --version   # Should show v18.x.x or higher
npm --version    # Should show 9.x.x or higher
mongod --version # Should show MongoDB version
```

---

## Step 1: Get the Code

### Option A: Download from GitHub
1. Download the ZIP file from the repository
2. Extract to your desired location
3. Open terminal/command prompt in the extracted folder

### Option B: Clone Repository
```bash
git clone <repository-url>
cd fullstack-auth-dashboard
```

---

## Step 2: Setup Backend

### 2.1 Navigate to Backend Folder
```bash
cd backend
```

### 2.2 Install Dependencies
```bash
npm install
```

This will install:
- express (Web framework)
- mongoose (MongoDB ODM)
- bcryptjs (Password hashing)
- jsonwebtoken (JWT authentication)
- cors (Cross-origin resource sharing)
- dotenv (Environment variables)
- express-validator (Input validation)

### 2.3 Create Environment File

The `.env` file is already created with default values. You can modify it if needed:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fullstack-dashboard
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_make_it_very_long_and_random
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important Notes:**
- `MONGODB_URI`: If using MongoDB Atlas, replace with your connection string
- `JWT_SECRET`: Change this to a random long string for production
- `PORT`: Change if 5000 is already in use

### 2.4 Start MongoDB

#### Option A: Local MongoDB
```bash
# Windows
mongod

# Mac/Linux
sudo mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env` file

Example Atlas connection string:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/fullstack-dashboard?retryWrites=true&w=majority
```

### 2.5 Start Backend Server
```bash
npm run dev
```

**Expected Output:**
```
🚀 Server running on port 5000
✅ MongoDB Connected
```

**Troubleshooting:**
- If port 5000 is in use: Change `PORT` in `.env`
- If MongoDB connection fails: Check if MongoDB is running
- If dependencies error: Delete `node_modules` and run `npm install` again

---

## Step 3: Setup Frontend

### 3.1 Open New Terminal
Keep the backend running and open a new terminal window/tab

### 3.2 Navigate to Frontend Folder
```bash
cd frontend
```

### 3.3 Install Dependencies
```bash
npm install
```

This will install:
- next (React framework)
- react & react-dom (UI library)
- typescript (Type safety)
- tailwindcss (Styling)
- axios (HTTP client)
- react-hook-form (Form handling)
- react-hot-toast (Notifications)
- lucide-react (Icons)

**Note:** This may take 2-5 minutes depending on your internet speed.

### 3.4 Environment Configuration

The `.env.local` file is already created with:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Change this if:**
- Backend runs on different port
- Backend is deployed to a different URL

### 3.5 Start Frontend Server
```bash
npm run dev
```

**Expected Output:**
```
  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
  - Network:      http://192.168.1.x:3000

 ✓ Ready in 3.2s
```

---

## Step 4: Access the Application

### 4.1 Open Browser
Navigate to: **http://localhost:3000**

### 4.2 Create Account
1. Click "Sign Up" button
2. Fill in the registration form:
   - **Name**: Your full name
   - **Email**: Valid email address
   - **Password**: Minimum 6 characters
3. Click "Create account"

### 4.3 Explore Dashboard
After successful registration, you'll be redirected to the dashboard where you can:
- View your profile
- Create tasks
- Edit tasks
- Delete tasks
- Search and filter tasks

---

## Step 5: Verify API

### 5.1 Test Health Endpoint
Open browser or use curl:
```bash
curl http://localhost:5000/api/health
```

**Expected Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

### 5.2 Import Postman Collection (Optional)
1. Open Postman
2. Click Import
3. Select `docs/POSTMAN.json`
4. Test all endpoints

---

## Common Issues & Solutions

### Issue 1: Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Find and kill the process using port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9

# Or change port in backend/.env
PORT=5001
```

### Issue 2: MongoDB Connection Error

**Error:** `MongoDB Connection Error: connect ECONNREFUSED`

**Solutions:**
1. Ensure MongoDB is running:
   ```bash
   mongod --version  # Check if installed
   mongod            # Start MongoDB
   ```

2. Check MongoDB URI in `.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/fullstack-dashboard
   ```

3. Use MongoDB Atlas (cloud):
   - Create free cluster
   - Update connection string in `.env`

### Issue 3: Module Not Found

**Error:** `Cannot find module 'express'`

**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Issue 4: CORS Error

**Error:** `Access to fetch blocked by CORS policy`

**Solutions:**
1. Ensure backend is running
2. Check `NEXT_PUBLIC_API_URL` in `frontend/.env.local`
3. Verify CORS is enabled in `backend/server.js`

### Issue 5: TypeScript Errors

**Error:** Various TypeScript errors in frontend

**Solution:**
These are expected until dependencies are installed. They will disappear after:
```bash
cd frontend
npm install
```

---

## Testing the Application

### Manual Testing Checklist

#### Authentication
- [ ] Sign up with new account
- [ ] Login with existing account
- [ ] Logout functionality
- [ ] Protected routes redirect to login

#### Profile Management
- [ ] View profile information
- [ ] Update name
- [ ] Update email
- [ ] Update bio
- [ ] Update avatar URL

#### Task Management
- [ ] Create new task
- [ ] View all tasks
- [ ] Edit existing task
- [ ] Delete task
- [ ] Filter by status
- [ ] Filter by priority
- [ ] Search tasks

#### UI/UX
- [ ] Responsive design on mobile
- [ ] Responsive design on tablet
- [ ] Toast notifications appear
- [ ] Loading states work
- [ ] Forms validate properly

---

## Development Workflow

### Backend Development
```bash
cd backend
npm run dev  # Auto-restart on file changes
```

**Key Files:**
- `server.js` - Main server file
- `routes/*.js` - API endpoints
- `models/*.js` - Database schemas
- `middleware/auth.js` - Authentication logic

### Frontend Development
```bash
cd frontend
npm run dev  # Hot reload enabled
```

**Key Files:**
- `app/**/*.tsx` - Pages and routes
- `components/*.tsx` - Reusable components
- `lib/*.ts` - Services and utilities
- `contexts/*.tsx` - Global state management

### Making Changes

1. **Update Backend API:**
   - Edit route files in `backend/routes/`
   - Server auto-restarts with nodemon

2. **Update Frontend:**
   - Edit files in `frontend/app/` or `frontend/components/`
   - Changes appear immediately (hot reload)

---

## Production Deployment

### Backend Deployment (Railway/Render)

1. Create account on [Railway](https://railway.app/) or [Render](https://render.com/)
2. Connect GitHub repository
3. Set environment variables:
   ```
   MONGODB_URI=<your-atlas-connection-string>
   JWT_SECRET=<long-random-string>
   NODE_ENV=production
   ```
4. Deploy automatically

### Frontend Deployment (Vercel)

1. Create account on [Vercel](https://vercel.com/)
2. Import Git repository
3. Set environment variable:
   ```
   NEXT_PUBLIC_API_URL=<your-backend-url>/api
   ```
4. Deploy automatically

---

## Database Management

### View Database Data

#### Option 1: MongoDB Compass (GUI)
1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to `mongodb://localhost:27017`
3. Browse collections: `users`, `tasks`

#### Option 2: MongoDB Shell
```bash
mongo
use fullstack-dashboard
db.users.find()
db.tasks.find()
```

### Clear All Data (Reset)
```bash
mongo
use fullstack-dashboard
db.users.deleteMany({})
db.tasks.deleteMany({})
```

---

## Project Structure Reference

```
fullstack-auth-dashboard/
├── backend/
│   ├── models/          # Database schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication, etc.
│   ├── server.js        # Main server file
│   └── package.json     # Dependencies
│
├── frontend/
│   ├── app/             # Next.js pages
│   ├── components/      # React components
│   ├── contexts/        # Global state
│   ├── lib/             # Services & utilities
│   └── package.json     # Dependencies
│
└── docs/
    ├── API.md           # API documentation
    ├── POSTMAN.json     # Postman collection
    └── SCALABILITY.md   # Scaling guide
```

---

## Next Steps

After successful setup:

1. ✅ Read [API Documentation](./docs/API.md)
2. ✅ Import [Postman Collection](./docs/POSTMAN.json)
3. ✅ Review [Scalability Notes](./docs/SCALABILITY.md)
4. ✅ Customize the application
5. ✅ Deploy to production

---

## Getting Help

### Resources
- **Main README**: Comprehensive overview
- **API Docs**: Complete API reference
- **Scalability Guide**: Production deployment strategies

### Common Commands Reference

```bash
# Backend
cd backend
npm install           # Install dependencies
npm run dev          # Start development server
npm start            # Start production server

# Frontend
cd frontend
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server

# MongoDB
mongod               # Start MongoDB
mongo                # MongoDB shell
```

---

## Success Indicators

You'll know everything is working when:

✅ Backend shows: "Server running on port 5000" and "MongoDB Connected"
✅ Frontend shows: "Ready in X.Xs" and opens at http://localhost:3000
✅ You can register a new user account
✅ Dashboard loads and displays your profile
✅ You can create, edit, and delete tasks
✅ Search and filters work properly

---

**Congratulations! 🎉** 

Your fullstack application is now running successfully. Happy coding!

For questions or issues, please refer to the troubleshooting section or main documentation.
