# Campus Connect Portal

A modern, animated React web application for university campus connectivity, featuring events, committees, discussion boards, and more.

## 🚀 Features

- **Home Page**: Welcome banner with quick links and statistics
- **Events**: Interactive calendar view with multiple events per date + list view
- **Committees**: Comprehensive list of campus clubs and organizations
- **Discussion Board**: Q&A, announcements, and community discussions
- **About/Contact**: Platform information and contact forms
- **Responsive Design**: Mobile-first approach with beautiful animations
- **Google Calendar-like UI**: Advanced calendar component for event management

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Date Handling**: date-fns

### Backend
- **Runtime**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Middleware**: CORS, dotenv
- **Architecture**: RESTful API with MVC pattern

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd campus-connect-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Frontend Development
3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Backend Development
3. **Set up MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Create a `.env` file with your connection string (see `env.example`)

4. **Seed the database (optional)**
   ```bash
   npm run seed
   ```

5. **Start the backend server**
   ```bash
   npm run server
   ```
   API will be available at `http://localhost:5000/api`

## 🎯 Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm run server` - Start production server
- `npm run dev:server` - Start development server with nodemon
- `npm run seed` - Seed database with sample data

## 🏗️ Project Structure

### Frontend
```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation component
│   ├── Footer.tsx      # Footer component
│   ├── Calendar.tsx    # Google Calendar-like component
│   ├── EventCard.tsx   # Event display card
│   ├── CommitteeCard.tsx # Committee display card
│   └── PostCard.tsx    # Discussion post card
├── pages/              # Page components
│   ├── Home.tsx        # Home page
│   ├── Events.tsx      # Events page with calendar
│   ├── Committees.tsx  # Committees page
│   ├── DiscussionBoard.tsx # Discussion board
│   └── About.tsx       # About/Contact page
├── App.tsx             # Main app component with routing
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

### Backend
```
├── models/              # MongoDB schemas and models
│   ├── Event.js        # Event model
│   ├── Committee.js    # Committee model
│   └── Post.js         # Post model
├── routes/              # API route handlers
│   ├── events.js       # Event endpoints
│   ├── committees.js   # Committee endpoints
│   └── posts.js        # Post endpoints
├── server.js            # Main server file
├── seeder.js            # Database seeder
├── env.example          # Environment variables template
└── package.json         # Dependencies and scripts
```

## 🌟 Key Components

### Calendar Component
- **Google Calendar-like interface** with month navigation
- **Multiple events per date** display with color coding
- **Event categories** with visual indicators
- **Interactive date selection** for detailed event views
- **Responsive grid layout** for all screen sizes

### Event Management
- **Dual view modes**: Calendar and List
- **Category filtering** and search functionality
- **Event details** with attendee tracking
- **Color-coded categories** for easy identification

### Committee System
- **Comprehensive club listings** with detailed information
- **Category-based organization** (Technical, Cultural, Sports, etc.)
- **Achievement tracking** and member statistics
- **Direct website links** and contact information

### Discussion Board
- **Multiple post types**: Questions, Announcements, Discussions, Events
- **Advanced filtering** and sorting options
- **Engagement metrics** (likes, comments, shares)
- **Tag system** for easy content discovery

## 🎨 Design Features

- **Smooth Animations**: Framer Motion powered transitions
- **Responsive Grid Layouts**: Mobile-first design approach
- **Modern UI Components**: Clean, accessible interface
- **Color-coded Categories**: Visual organization system
- **Interactive Elements**: Hover effects and micro-interactions

## 🔌 API Integration

The application is designed to work with backend APIs:

- **Events**: `/api/events` - Fetch and manage campus events
- **Committees**: `/api/committees` - Get committee information
- **Posts**: `/api/posts` - Discussion board content

### Backend API Features
- **RESTful endpoints** with consistent response format
- **Comprehensive CRUD operations** for all resources
- **Advanced filtering and sorting** options
- **Input validation** and error handling
- **MongoDB integration** with Mongoose ODM

Currently uses mock data for demonstration. To connect to the backend:

1. Start the backend server: `npm run server`
2. Update API base URLs in components to point to `http://localhost:5000/api`
3. The backend will serve both the API and the built frontend

## 📱 Responsive Design

- **Mobile-first approach** with progressive enhancement
- **Breakpoint system** for tablets and desktops
- **Touch-friendly interactions** for mobile devices
- **Optimized layouts** for all screen sizes

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

3. **Deploy to your preferred hosting service**
   - Vercel, Netlify, or any static hosting
   - The `dist` folder contains the production build

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions:
- Email: info@campusconnect.edu
- Create an issue in the repository
- Check the documentation

---

**Built with ❤️ for the campus community**
