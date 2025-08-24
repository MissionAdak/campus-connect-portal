# Campus Connect Portal - Complete Setup Instructions

This document provides step-by-step instructions to set up and run both the frontend and backend of the Campus Connect Portal.

## 🎯 Quick Start

### Option 1: Frontend Only (Development)
```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Option 2: Full Stack (Frontend + Backend)
```bash
npm install
npm run build
npm run server
# Open http://localhost:5000
```

## 🚀 Detailed Setup

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

### Step 1: Install Dependencies
```bash
npm install
```

This installs both frontend and backend dependencies:
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion
- **Backend**: Express, Mongoose, CORS, dotenv

### Step 2: Environment Configuration

Create a `.env` file in the root directory:
```env
MONGO_URI=mongodb://localhost:27017/campus-connect-portal
PORT=5000
NODE_ENV=development
```

**For MongoDB Atlas users:**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/campus-connect-portal
PORT=5000
NODE_ENV=development
```

### Step 3: Database Setup

#### Local MongoDB Installation
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install and start MongoDB service
3. MongoDB will run on `mongodb://localhost:27017`

#### MongoDB Atlas (Cloud)
1. Create account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string and update `.env` file

### Step 4: Seed Database (Optional)
```bash
npm run seed
```

This creates sample data:
- 4 sample events
- 4 sample committees  
- 4 sample posts

### Step 5: Choose Your Setup

#### Frontend Development Only
```bash
npm run dev
```
- Runs on `http://localhost:3000`
- Hot reload enabled
- Uses mock data
- Perfect for UI development

#### Full Stack Development
```bash
# Terminal 1: Start backend
npm run dev:server

# Terminal 2: Start frontend
npm run dev
```
- Backend: `http://localhost:5000/api`
- Frontend: `http://localhost:3000`
- Real database integration
- API endpoints available

#### Production Build
```bash
# Build frontend
npm run build

# Start production server
npm run server
```
- Serves both frontend and API from `http://localhost:5000`
- Optimized for production
- Single server instance

## 🔌 API Endpoints

Once the backend is running, these endpoints are available:

### Events
- `GET /api/events` - List all events
- `POST /api/events` - Create new event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Committees
- `GET /api/committees` - List all committees
- `POST /api/committees` - Create new committee
- `PUT /api/committees/:id` - Update committee
- `DELETE /api/committees/:id` - Deactivate committee

### Posts
- `GET /api/posts` - List all posts
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Deactivate post
- `POST /api/posts/:id/like` - Like/unlike post
- `POST /api/posts/:id/comment` - Add comment

## 🛠️ Available Scripts

### Frontend
- `npm run dev` - Development server with hot reload
- `npm run build` - Production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm run server` - Start production server
- `npm run dev:server` - Development server with nodemon
- `npm run seed` - Seed database with sample data

## 🧪 Testing the Setup

### Test Frontend
1. Open `http://localhost:3000` (dev mode) or `http://localhost:5000` (production)
2. Navigate between pages
3. Test calendar functionality
4. Verify responsive design

### Test Backend
```bash
# Health check
curl http://localhost:5000/api/health

# Get all events
curl http://localhost:5000/api/events

# Get all committees
curl http://localhost:5000/api/committees

# Get all posts
curl http://localhost:5000/api/posts
```

### Test Database
```bash
# Seed database
npm run seed

# Check seeded data
curl http://localhost:5000/api/events
curl http://localhost:5000/api/committees
curl http://localhost:5000/api/posts
```

## 🚨 Troubleshooting

### Common Issues

#### MongoDB Connection Error
```
Error connecting to MongoDB: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB service or check connection string

#### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change PORT in `.env` or kill existing process

#### Module Not Found
```
Error: Cannot find module './models/Event'
```
**Solution**: Ensure all files are in correct directories

#### CORS Issues
**Solution**: Backend has CORS enabled, check frontend API calls

### Debug Mode
```bash
# Start backend with debug logging
DEBUG=* npm run dev:server

# Check MongoDB connection
mongo campus-connect-portal --eval "db.stats()"
```

## 📱 Development Workflow

### Frontend Development
1. `npm run dev` - Start development server
2. Edit React components in `src/`
3. Changes auto-reload in browser
4. Test on different screen sizes

### Backend Development
1. `npm run dev:server` - Start with nodemon
2. Edit routes in `routes/` directory
3. Edit models in `models/` directory
4. Server auto-restarts on changes

### Full Stack Development
1. Start backend: `npm run dev:server`
2. Start frontend: `npm run dev`
3. Update API calls in frontend to use real endpoints
4. Test complete user flows

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm run server
```

### Environment Variables for Production
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/campus-connect-portal
PORT=5000
NODE_ENV=production
```

### Docker (Optional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "run", "server"]
```

## 📚 Additional Resources

- **Backend Documentation**: See `README-BACKEND.md`
- **Frontend Components**: Check `src/components/`
- **API Models**: Review `models/` directory
- **Route Handlers**: Examine `routes/` directory

## 🆘 Getting Help

1. Check the console for error messages
2. Verify MongoDB connection
3. Ensure all dependencies are installed
4. Check file paths and imports
5. Review environment variables

---

**Happy Coding! 🎉**

Your Campus Connect Portal is now ready with a complete full-stack setup!
