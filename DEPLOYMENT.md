# 🚀 Deployment Guide - Campus Connect Portal

This guide will help you deploy your Campus Connect Portal to Render (backend) and Vercel (frontend).

## 📋 Prerequisites

- GitHub repository with your code
- MongoDB Atlas account (for production database)
- Render account (for backend)
- Vercel account (for frontend)

## 🔧 Backend Deployment to Render

### Step 1: Prepare MongoDB Atlas

1. **Create MongoDB Atlas Cluster**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a new cluster (free tier available)
   - Create a database user with read/write permissions
   - Get your connection string

2. **Update Connection String**
   - Replace `your-username`, `your-password`, and `your-cluster` in your connection string
   - Example: `mongodb+srv://username:password@cluster.mongodb.net/campus-connect-portal`

### Step 2: Deploy to Render

1. **Connect GitHub Repository**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

2. **Configure Service**
   - **Name**: `campus-connect-backend` (or your preferred name)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm run server:prod`
   - **Branch**: `main` (or your default branch)

3. **Environment Variables**
   - **NODE_ENV**: `production`
   - **MONGO_URI**: Your MongoDB Atlas connection string
   - **PORT**: `10000` (Render will set this automatically)

4. **Deploy**
   - Click "Create Web Service"
   - Wait for build and deployment to complete
   - Note your service URL (e.g., `https://your-service-name.onrender.com`)

### Step 3: Test Backend

1. **Health Check**: Visit `https://your-service-name.onrender.com/health`
2. **API Test**: Test one of your endpoints (e.g., `/api/events`)

## 🌐 Frontend Deployment to Vercel

### Step 1: Update Backend URL

1. **Update Vercel Configuration**
   - Edit `vercel.json`
   - Replace `your-backend-name.onrender.com` with your actual Render service URL
   - Example: `https://campus-connect-backend.onrender.com`

2. **Update API Configuration**
   - Edit `src/config/api.ts`
   - Replace the fallback URL with your Render service URL

### Step 2: Deploy to Vercel

1. **Connect GitHub Repository**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Project**
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (root of your project)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

3. **Environment Variables**
   - **VITE_API_BASE_URL**: Your Render backend URL
   - Example: `https://campus-connect-backend.onrender.com`

4. **Deploy**
   - Click "Deploy"
   - Wait for build and deployment to complete
   - Note your Vercel URL (e.g., `https://your-project.vercel.app`)

### Step 3: Test Frontend

1. **Visit your Vercel URL**
2. **Test API connectivity** by navigating to Events, Committees, or Discussion Board
3. **Check browser console** for any API errors

## 🔄 Continuous Deployment

Both Render and Vercel will automatically redeploy when you push changes to your GitHub repository.

### Render Auto-Deploy
- Enabled by default
- Deploys on every push to the connected branch

### Vercel Auto-Deploy
- Enabled by default
- Deploys on every push to the connected branch
- Creates preview deployments for pull requests

## 🧪 Testing Deployment

### Backend Testing
```bash
# Health check
curl https://your-backend-name.onrender.com/health

# Test API endpoints
curl https://your-backend-name.onrender.com/api/events
curl https://your-backend-name.onrender.com/api/committees
curl https://your-backend-name.onrender.com/api/posts
```

### Frontend Testing
1. **Load the page** and check for console errors
2. **Navigate between pages** to test routing
3. **Test API calls** by visiting data-heavy pages
4. **Check network tab** for successful API requests

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure your Render backend has the correct CORS origins
   - Check that your Vercel URL is included in the CORS configuration

2. **API Connection Issues**
   - Verify your backend URL is correct in Vercel environment variables
   - Check that your backend is running and accessible
   - Test the health endpoint directly

3. **Build Failures**
   - Check that all dependencies are in `package.json`
   - Ensure build commands are correct
   - Check for TypeScript compilation errors

4. **Database Connection Issues**
   - Verify MongoDB Atlas connection string
   - Check IP whitelist in MongoDB Atlas
   - Ensure database user has correct permissions

### Debug Steps

1. **Check Render Logs**
   - Go to your Render service dashboard
   - Click on "Logs" tab
   - Look for error messages

2. **Check Vercel Logs**
   - Go to your Vercel project dashboard
   - Click on "Functions" tab
   - Check for any function errors

3. **Browser Console**
   - Open browser developer tools
   - Check console for JavaScript errors
   - Check network tab for failed API calls

## 📱 Post-Deployment

### Update Documentation
- Update README.md with live URLs
- Document any environment-specific configurations
- Add deployment status badges

### Monitor Performance
- Set up monitoring for your backend (Render provides basic monitoring)
- Monitor frontend performance with Vercel Analytics
- Set up error tracking if needed

### Security Considerations
- Ensure environment variables are not exposed in client-side code
- Use HTTPS for all production URLs
- Consider setting up rate limiting for your API

## 🎉 Success!

Once deployed, your Campus Connect Portal will be accessible at:
- **Frontend**: `https://your-project.vercel.app`
- **Backend**: `https://your-backend-name.onrender.com`

Both services will automatically update when you push changes to GitHub!
