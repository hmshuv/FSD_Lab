# Blog Post Management System

A full-stack web application for managing blog posts with a React frontend and Express.js backend, using MongoDB for data persistence.

## Features

- ✅ **Create** new blog posts with title, content, author, and tags
- ✅ **View** all blog posts in a responsive grid layout
- ✅ **Edit** existing blog posts
- ✅ **Delete** blog posts with confirmation
- ✅ **View** individual post details
- ✅ **Responsive design** that works on desktop and mobile
- ✅ **RESTful API** with proper error handling
- ✅ **MongoDB** for persistent data storage
- ✅ **Real-time updates** in the UI

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- CSS3 with responsive design
- Modern ES6+ JavaScript

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled
- Body parser middleware

## Project Structure

```
ass5_fsd/
├── backend/
│   ├── models/
│   │   └── Post.js          # MongoDB schema
│   ├── routes/
│   │   └── posts.js         # API routes
│   ├── config.js            # Configuration
│   ├── package.json
│   └── server.js            # Express server
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── PostList.js
│   │   │   ├── PostCard.js
│   │   │   ├── PostForm.js
│   │   │   ├── PostDetail.js
│   │   │   ├── LoadingSpinner.js
│   │   │   └── ConfirmationModal.js
│   │   ├── services/
│   │   │   └── api.js       # API service
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)
- **MongoDB** (running locally or MongoDB Atlas connection)

## Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd ass5_fsd
```

### 2. Install dependencies
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Set up MongoDB

#### Option A: Local MongoDB
1. Install MongoDB on your system
2. Start MongoDB service:
   ```bash
   # On macOS with Homebrew
   brew services start mongodb-community
   
   # On Ubuntu/Debian
   sudo systemctl start mongod
   
   # On Windows
   net start MongoDB
   ```

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in `backend/config.js`

### 4. Configure the application

The application is configured to use:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`
- MongoDB: `mongodb://localhost:27017/blog-management-system`

You can modify these settings in:
- Backend: `backend/config.js`
- Frontend: `frontend/src/services/api.js`

## Running the Application

### Option 1: Run both frontend and backend simultaneously
```bash
# From the root directory
npm run dev
```

### Option 2: Run frontend and backend separately

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm start
```

## API Endpoints

The backend provides the following RESTful API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Get all blog posts |
| GET | `/api/posts/:id` | Get a specific blog post by ID |
| POST | `/api/posts` | Create a new blog post |
| PUT | `/api/posts/:id` | Update an existing blog post |
| DELETE | `/api/posts/:id` | Delete a blog post |
| GET | `/api/health` | Health check endpoint |

### Example API Usage

#### Create a new post
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Blog Post",
    "content": "This is the content of my blog post.",
    "author": "John Doe",
    "tags": ["technology", "programming"]
  }'
```

#### Get all posts
```bash
curl http://localhost:5000/api/posts
```

## Usage

1. **View All Posts**: The homepage displays all blog posts in a responsive grid
2. **Create New Post**: Click "New Post" to create a new blog post
3. **Edit Post**: Click "Edit" on any post card or the edit button on post detail page
4. **View Post Details**: Click "View" or the post title to see full post content
5. **Delete Post**: Click "Delete" and confirm to remove a post

## Features in Detail

### Responsive Design
- Mobile-first approach
- Grid layout that adapts to screen size
- Touch-friendly buttons and forms
- Optimized typography and spacing

### Form Validation
- Required field validation
- Character limits for title and author
- Client-side and server-side validation
- User-friendly error messages

### User Experience
- Loading states for all async operations
- Confirmation modals for destructive actions
- Success and error notifications
- Smooth transitions and hover effects

### Data Management
- Real-time UI updates after CRUD operations
- Optimistic updates for better UX
- Proper error handling and recovery
- Data persistence with MongoDB

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the connection string in `backend/config.js`
   - Verify MongoDB is accessible on the specified port

2. **Port Already in Use**
   - Backend runs on port 5000, frontend on port 3000
   - Kill existing processes or change ports in config files

3. **CORS Issues**
   - The backend has CORS enabled for localhost:3000
   - If using different ports, update CORS settings in `backend/server.js`

4. **API Connection Issues**
   - Check if backend is running on port 5000
   - Verify the API base URL in `frontend/src/services/api.js`

### Development Tips

- Use browser developer tools to debug API calls
- Check the browser console for JavaScript errors
- Monitor the terminal for backend logs
- Use MongoDB Compass to view database contents

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Author

Created as part of Full Stack Development Assignment 5.

---

**Note**: This application is designed for educational purposes and demonstrates full-stack development with React, Express.js, and MongoDB.
