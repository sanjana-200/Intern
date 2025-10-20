# 🚀 Scalable Web App with Authentication & Dashboard

A modern, full-stack web application built with Next.js and Express, featuring secure authentication, task management, and a beautiful responsive UI.

![Tech Stack](https://img.shields.io/badge/Next.js-14-black)
![Tech Stack](https://img.shields.io/badge/React-18-blue)
![Tech Stack](https://img.shields.io/badge/Node.js-Express-green)
![Tech Stack](https://img.shields.io/badge/MongoDB-Database-brightgreen)
![Tech Stack](https://img.shields.io/badge/TailwindCSS-Styling-cyan)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Security Features](#security-features)
- [Scalability Notes](#scalability-notes)
- [Screenshots](#screenshots)

## 📚 Quick Links

- **[⚡ Quick Start](./QUICK_START.md)** - 5-minute evaluator guide
- **[📖 Setup Guide](./SETUP_GUIDE.md)** - Detailed installation instructions
- **[🚀 Deployment](./DEPLOYMENT.md)** - Production deployment guide
- **[📋 API Docs](./docs/API.md)** - Complete API reference
- **[📊 Scalability](./docs/SCALABILITY.md)** - Scaling strategies
- **[📝 Project Summary](./PROJECT_SUMMARY.md)** - Complete overview
- **[✅ Submission Checklist](./SUBMISSION_CHECKLIST.md)** - Requirements verification
- **[📁 File Structure](./FILE_STRUCTURE.md)** - Complete project structure

## ✨ Features

### Authentication
- ✅ User registration with email validation
- ✅ Secure login with JWT tokens
- ✅ Password hashing using bcrypt
- ✅ Protected routes and middleware
- ✅ Automatic token refresh
- ✅ Session management

### Dashboard
- ✅ User profile display and editing
- ✅ Task CRUD operations (Create, Read, Update, Delete)
- ✅ Real-time search functionality
- ✅ Advanced filtering (status, priority)
- ✅ Responsive design for all devices
- ✅ Beautiful UI with TailwindCSS

### Task Management
- ✅ Create tasks with title, description, priority, and due date
- ✅ Update task status (Pending, In Progress, Completed)
- ✅ Priority levels (Low, Medium, High)
- ✅ Search tasks by title or description
- ✅ Filter by status and priority
- ✅ Delete tasks with confirmation

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Styling**: TailwindCSS
- **State Management**: React Context API
- **Form Handling**: React Hook Form
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Language**: TypeScript

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Security**: CORS enabled

## 📁 Project Structure

```
fullstack-auth-dashboard/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema with password hashing
│   │   └── Task.js          # Task schema
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── user.js          # User profile routes
│   │   └── tasks.js         # Task CRUD routes
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── server.js            # Express server setup
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx         # Landing page
│   │   ├── login/           # Login page
│   │   ├── signup/          # Signup page
│   │   ├── dashboard/       # Protected dashboard
│   │   ├── layout.tsx       # Root layout with providers
│   │   └── globals.css      # Global styles
│   ├── components/
│   │   ├── ProtectedRoute.tsx   # Route protection
│   │   ├── TaskModal.tsx        # Task create/edit modal
│   │   └── ProfileModal.tsx     # Profile edit modal
│   ├── contexts/
│   │   └── AuthContext.tsx      # Authentication context
│   ├── lib/
│   │   ├── api.ts           # Axios instance with interceptors
│   │   ├── auth.ts          # Auth service functions
│   │   ├── tasks.ts         # Task service functions
│   │   └── user.ts          # User service functions
│   ├── package.json
│   └── .env.local.example
│
├── docs/
│   ├── API.md               # API documentation
│   ├── POSTMAN.json         # Postman collection
│   └── SCALABILITY.md       # Scalability notes
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd fullstack-auth-dashboard
```

2. **Setup Backend**
```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/fullstack-dashboard
# JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
# JWT_EXPIRE=7d
# NODE_ENV=development
```

3. **Setup Frontend**
```bash
cd ../frontend
npm install

# Create .env.local file
cp .env.local.example .env.local

# Edit .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. **Start MongoDB** (if running locally)
```bash
mongod
```

5. **Run the Application**

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

6. **Access the Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

### First Steps

1. Visit http://localhost:3000
2. Click "Sign Up" to create an account
3. Fill in your details (name, email, password)
4. You'll be automatically logged in and redirected to the dashboard
5. Start creating tasks!

## 📚 API Documentation

See [API.md](./docs/API.md) for complete API documentation.

### Quick Reference

#### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

#### User Profile
- `GET /api/user/profile` - Get user profile (Protected)
- `PUT /api/user/profile` - Update profile (Protected)

#### Tasks
- `GET /api/tasks` - Get all user tasks (Protected)
- `GET /api/tasks/:id` - Get single task (Protected)
- `POST /api/tasks` - Create task (Protected)
- `PUT /api/tasks/:id` - Update task (Protected)
- `DELETE /api/tasks/:id` - Delete task (Protected)

## 🔒 Security Features

### Backend Security
1. **Password Hashing**: All passwords are hashed using bcrypt with salt rounds
2. **JWT Authentication**: Secure token-based authentication
3. **Input Validation**: Server-side validation using express-validator
4. **CORS**: Configured to prevent unauthorized access
5. **Error Handling**: Secure error messages without exposing system details
6. **MongoDB Injection Prevention**: Mongoose sanitization

### Frontend Security
1. **Client-Side Validation**: Form validation before API calls
2. **Protected Routes**: Automatic redirection for unauthenticated users
3. **Token Management**: Secure storage and automatic token refresh
4. **XSS Prevention**: React's built-in XSS protection
5. **HTTPS Ready**: Configured for production deployment

## 📈 Scalability Notes

See [SCALABILITY.md](./docs/SCALABILITY.md) for detailed scalability strategies.

### Key Points

#### Backend Scalability
- **Horizontal Scaling**: Stateless API design allows multiple server instances
- **Database Indexing**: Indexes on user emails and task queries
- **Caching Strategy**: Redis can be added for session and data caching
- **Load Balancing**: Ready for nginx or AWS ELB
- **Microservices**: Modular structure allows easy service separation

#### Frontend Scalability
- **Code Splitting**: Next.js automatic code splitting
- **Image Optimization**: Next.js Image component
- **CDN Ready**: Static assets can be served from CDN
- **SSR/SSG**: Server-side rendering for better performance
- **API Route Optimization**: Efficient data fetching strategies

## 📸 Screenshots

### Landing Page
Beautiful hero section with feature highlights

### Login/Signup
Clean authentication forms with validation

### Dashboard
- Overview statistics
- Task list with search and filters
- Create/Edit task modal
- Profile management

## 🧪 Testing

### Backend Testing
```bash
cd backend
# Test health endpoint
curl http://localhost:5000/api/health
```

### Frontend Testing
```bash
cd frontend
npm run build
npm start
```

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fullstack-dashboard
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 📦 Deployment

### Backend Deployment (Railway/Render/Heroku)
1. Set environment variables
2. Deploy from GitHub
3. Ensure MongoDB connection string is correct

### Frontend Deployment (Vercel)
1. Connect GitHub repository
2. Set `NEXT_PUBLIC_API_URL` environment variable
3. Deploy automatically

## 🤝 Contributing

This is a demonstration project for a Frontend Developer Intern assignment.

## 📄 License

MIT License - feel free to use this project for learning purposes.

## 👨‍💻 Author

Built with ❤️ for the Frontend Developer Intern position at Bajarangs

## 📧 Contact

For questions or feedback, please reach out to the submission emails provided in the assignment.

---

**Note**: This project demonstrates modern web development practices including:
- Clean code architecture
- Separation of concerns
- Security best practices
- Scalable design patterns
- Professional documentation
- Production-ready code
