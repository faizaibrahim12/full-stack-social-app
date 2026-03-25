# 📤 Submission Guide - Round 1 Task

## ✅ Completed Features

Your social app now includes all required features:

### Core Features
- ✅ **Account Creation** - Signup/Login with email and password
- ✅ **Create Post** - Text, image URL, or both (either one is enough)
- ✅ **Public Feed** - All posts from all users visible
- ✅ **Like/Unlike** - Users can like posts with count display
- ✅ **Comments** - Users can comment on posts with username display
- ✅ **Usernames** - Displayed for posts and comments

### Bonus Features
- ✅ Clean and modern UI with gradient design
- ✅ Responsive layout for mobile devices
- ✅ Well-structured and reusable code
- ✅ Code comments and best practices
- ✅ Instant UI updates on like/comment

## 🚀 Deployment Steps

### Step 1: Push to GitHub

1. Create a new public repository on GitHub
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Social App"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

### Step 2: Deploy Frontend to Vercel

1. Go to [Vercel](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Add Environment Variable:
   - Name: `VITE_API_URL`
   - Value: `https://your-backend-url.onrender.com/api` (add after deploying backend)
6. Click "Deploy"

### Step 3: Deploy Backend to Render

1. Go to [Render](https://dashboard.render.com/)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name:** social-app-backend
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. Add Environment Variables:
   - `MONGO_URL`: Your MongoDB Atlas connection string
   - `PORT`: `5000`
   - `JWT_SECRET`: Any secret key (e.g., `mySecretKey123`)
   - `NODE_ENV`: `production`
   - `FRONTEND_URL`: Your Vercel app URL (e.g., `https://social-app.vercel.app`)
6. Click "Create Web Service"

### Step 4: Update Frontend with Backend URL

1. After backend is deployed, copy the Render URL
2. Go back to Vercel
3. Go to Settings → Environment Variables
4. Update `VITE_API_URL` with your Render backend URL
5. Redeploy the frontend

### Step 5: MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster if you haven't
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database user password
6. Use this string for `MONGO_URL` in Render

## 📋 Submission Checklist

Before submitting, ensure:

- [ ] GitHub repository is public
- [ ] Frontend is deployed on Vercel/Netlify
- [ ] Backend is deployed on Render
- [ ] Database is connected (MongoDB Atlas)
- [ ] Signup works
- [ ] Login works
- [ ] Creating posts works (text and/or image)
- [ ] Feed displays all posts
- [ ] Like functionality works
- [ ] Comment functionality works
- [ ] Usernames are displayed correctly
- [ ] UI is responsive on mobile

## 🔗 Submit Your Work

Fill out the Round 1 Task Submission Form with:

1. **GitHub Repository Link:** `https://github.com/yourusername/social-app`
2. **Frontend Live Link:** `https://your-app.vercel.app`
3. **Backend API Link:** `https://your-app.onrender.com`
4. **Any additional notes** (optional)

## 🎨 UI Highlights

Your app features:
- Modern gradient navbar (purple/blue theme)
- Clean authentication forms
- Card-based post layout
- User avatars with initials
- Real-time updates for likes and comments
- Mobile-responsive design

## 💡 Tips for Demo

When demonstrating your app:

1. Create two different user accounts in separate browsers/tabs
2. Post from one account
3. Like and comment from the other account
4. Show how usernames appear on posts and comments
5. Demonstrate the responsive design on mobile

## 📧 Contact

For any issues or questions: hr@triplewsols.com

**Good luck with your internship application! 🍀**
