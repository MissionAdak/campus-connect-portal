# Campus Connect Portal - Backend API

A robust Node.js backend API for the Campus Connect Portal, built with Express, MongoDB, and Mongoose.

## 🚀 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Middleware**: CORS, dotenv
- **Architecture**: RESTful API with MVC pattern

## 📁 Project Structure

```
backend/
├── models/           # MongoDB schemas and models
│   ├── Event.js     # Event model
│   ├── Committee.js # Committee model
│   └── Post.js      # Post model
├── routes/           # API route handlers
│   ├── events.js    # Event endpoints
│   ├── committees.js # Committee endpoints
│   └── posts.js     # Post endpoints
├── server.js         # Main server file
├── seeder.js         # Database seeder
├── .env              # Environment variables
└── package.json      # Dependencies and scripts
```

## 🗄️ Database Models

### Event Model
```javascript
{
  title: String (required),
  description: String (required),
  date: Date (required),
  committee: String (required),
  location: String (required),
  time: String (default: 'TBD'),
  category: String (enum: academic, social, sports, cultural, technical),
  attendees: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Committee Model
```javascript
{
  name: String (required, unique),
  description: String (required),
  logo: String (default: '/default-logo.png'),
  contact: {
    email: String (required),
    phone: String,
    website: String
  },
  members: [{ name: String, role: String, email: String }],
  founded: Date,
  achievements: [{ title: String, description: String, date: Date }],
  category: String (enum: technical, cultural, sports, academic, social),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### Post Model
```javascript
{
  title: String (required),
  content: String (required),
  author: String (required),
  date: Date (default: now),
  category: String (enum: question, notice, discussion, announcement),
  tags: [String],
  likes: [String],
  comments: [{ author: String, content: String, date: Date }],
  shares: Number (default: 0),
  isPinned: Boolean (default: false),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 API Endpoints

### Events API (`/api/events`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events` | Get all events (with optional filters) |
| GET | `/api/events/:id` | Get single event by ID |
| POST | `/api/events` | Create new event |
| PUT | `/api/events/:id` | Update existing event |
| DELETE | `/api/events/:id` | Delete event |

**Query Parameters for GET `/api/events`:**
- `committee`: Filter by committee name
- `category`: Filter by event category
- `date`: Filter by specific date

**Example Request Body for POST/PUT:**
```json
{
  "title": "Tech Workshop",
  "description": "Learn React basics",
  "date": "2024-01-15T14:00:00Z",
  "committee": "CSI-PCE",
  "location": "Computer Lab 101",
  "time": "2:00 PM",
  "category": "technical"
}
```

### Committees API (`/api/committees`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/committees` | Get all committees (with optional filters) |
| GET | `/api/committees/:id` | Get single committee by ID |
| POST | `/api/committees` | Create new committee |
| PUT | `/api/committees/:id` | Update existing committee |
| DELETE | `/api/committees/:id` | Soft delete committee |

**Query Parameters for GET `/api/committees`:**
- `category`: Filter by committee category
- `isActive`: Filter by active status

**Example Request Body for POST/PUT:**
```json
{
  "name": "CSI-PCE",
  "description": "Computer Society of India chapter",
  "logo": "/logos/csi-pce.png",
  "contact": {
    "email": "csi-pce@campus.edu",
    "phone": "+91-98765-43210",
    "website": "https://csi-pce.campus.edu"
  },
  "category": "technical"
}
```

### Posts API (`/api/posts`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Get all posts (with optional filters) |
| GET | `/api/posts/:id` | Get single post by ID |
| POST | `/api/posts` | Create new post |
| PUT | `/api/posts/:id` | Update existing post |
| DELETE | `/api/posts/:id` | Soft delete post |
| POST | `/api/posts/:id/like` | Like/unlike a post |
| POST | `/api/posts/:id/comment` | Add comment to post |

**Query Parameters for GET `/api/posts`:**
- `category`: Filter by post category
- `author`: Filter by author name
- `isActive`: Filter by active status
- `sortBy`: Sort field (default: createdAt)
- `order`: Sort order (asc/desc, default: desc)

**Example Request Body for POST/PUT:**
```json
{
  "title": "Looking for team members",
  "content": "Need React developers for hackathon",
  "author": "TechEnthusiast",
  "category": "discussion",
  "tags": ["hackathon", "team", "react"]
}
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory:
```env
MONGO_URI=mongodb://localhost:27017/campus-connect-portal
PORT=5000
NODE_ENV=development
```

### 3. Database Setup
Make sure MongoDB is running on your system or update the `MONGO_URI` to point to your MongoDB instance.

### 4. Seed Database (Optional)
Populate the database with sample data:
```bash
npm run seed
```

## 🚀 Running the Server

### Development Mode
```bash
npm run dev:server
```
This uses nodemon for automatic server restart on file changes.

### Production Mode
```bash
npm run server
```

### Build Frontend and Serve
```bash
# Build the React frontend
npm run build

# Start the server (will serve the built frontend)
npm run server
```

## 🌐 Server Information

- **Port**: 5000 (configurable via PORT environment variable)
- **API Base URL**: `http://localhost:5000/api`
- **Health Check**: `http://localhost:5000/api/health`
- **Frontend**: `http://localhost:5000` (after building)

## 📊 API Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... },
  "count": 5
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

## 🔒 Security Features

- **CORS**: Enabled for frontend integration
- **Input Validation**: All inputs are validated and sanitized
- **Error Handling**: Comprehensive error handling with appropriate HTTP status codes
- **Soft Deletes**: Posts and committees use soft deletes for data integrity

## 🧪 Testing the API

### Using cURL

**Get all events:**
```bash
curl http://localhost:5000/api/events
```

**Create a new event:**
```bash
curl -X POST http://localhost:5000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Event",
    "description": "Test Description",
    "date": "2024-01-15T14:00:00Z",
    "committee": "CSI-PCE",
    "location": "Test Location"
  }'
```

**Get all committees:**
```bash
curl http://localhost:5000/api/committees
```

**Get all posts:**
```bash
curl http://localhost:5000/api/posts
```

### Using Postman or Insomnia
Import the endpoints and test the API with a GUI tool.

## 🚨 Error Handling

The API includes comprehensive error handling:

- **400 Bad Request**: Invalid input data
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server-side errors
- **Validation Errors**: Detailed field-level validation messages

## 📈 Performance Features

- **Database Indexing**: Optimized queries with strategic indexes
- **Efficient Filtering**: Query-based filtering for large datasets
- **Pagination Ready**: Structure supports pagination implementation
- **Response Optimization**: Minimal data transfer with selective field returns

## 🔄 Database Operations

### Indexes
- Events: `date`, `committee`, `createdAt`
- Committees: `name`, `category`, `isActive`
- Posts: `createdAt`, `category`, `author`

### Data Relationships
- Events reference committees by name
- Posts can be liked by multiple users
- Comments are embedded in posts for performance

## 🚀 Deployment

### Environment Variables for Production
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/campus-connect-portal
PORT=5000
NODE_ENV=production
```

### Build and Deploy
```bash
# Build frontend
npm run build

# Start production server
npm run server
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation
- Review the error logs

---

**Happy Coding! 🎉**
