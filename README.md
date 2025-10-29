# MERN Stack Blog Application

A full-stack blog application built with MongoDB, Express.js, React, and Node.js. Features include user authentication, post management, categories, comments, search, and pagination.

## 🚀 Features

### Backend
- RESTful API with Express.js
- MongoDB database with Mongoose ODM
- User authentication with JWT tokens
- Password hashing with bcryptjs
- Input validation middleware
- Error handling middleware
- Pagination and search functionality
- CORS enabled for cross-origin requests

### Frontend
- React 18 with Vite
- Tailwind CSS v4 for styling
- React Router for navigation
- Custom hooks for API calls and authentication
- Responsive design
- Loading and error states
- Form validation

### Core Functionality
- **User Authentication**: Register, login, and JWT-based auth
- **Blog Posts**: Create, read, update, and delete posts
- **Categories**: Organize posts by categories
- **Comments**: Add comments to posts
- **Search & Filter**: Search posts and filter by category
- **Pagination**: Navigate through posts efficiently

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local installation or MongoDB Atlas account)

## 🛠️ Installation

### 1. Clone or Download the Project

Download the project ZIP file and extract it, or clone the repository.

### 2. Install Backend Dependencies

\`\`\`bash
cd server
npm install
\`\`\`

### 3. Install Frontend Dependencies

\`\`\`bash
cd client
npm install
\`\`\`

### 4. Configure Environment Variables

#### Backend Environment Variables

Create a `.env` file in the `server` directory:

\`\`\`bash
cd server
cp .env.example .env
\`\`\`

Edit the `.env` file with your configuration:

\`\`\`env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-blog
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
\`\`\`

#### Frontend Environment Variables

Create a `.env` file in the `client` directory:

\`\`\`bash
cd client
cp .env.example .env
\`\`\`

Edit the `.env` file:

\`\`\`env
VITE_API_URL=http://localhost:5000/api
\`\`\`

### 5. Set Up MongoDB

**Option A: Local MongoDB**
- Ensure MongoDB is running on your machine
- The default connection string is `mongodb://localhost:27017/mern-blog`

**Option B: MongoDB Atlas**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a new cluster
- Get your connection string
- Update `MONGODB_URI` in `server/.env` with your Atlas connection string

## 🚀 Running the Application

### Start the Backend Server

\`\`\`bash
cd server
npm run dev
\`\`\`

The backend will run on `http://localhost:5000`

### Start the Frontend Development Server

Open a new terminal window:

\`\`\`bash
cd client
npm run dev
\`\`\`

The frontend will run on `http://localhost:5173`

### Access the Application

Open your browser and navigate to:
\`\`\`
http://localhost:5173
\`\`\`

## 📁 Project Structure

\`\`\`
week-4-project/
├── server/                 # Backend application
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── middleware/
│   │   ├── auth.js        # JWT authentication middleware
│   │   ├── errorHandler.js
│   │   └── validation.js  # Input validation
│   ├── models/
│   │   ├── User.js        # User model
│   │   ├── Post.js        # Post model
│   │   ├── Category.js    # Category model
│   │   └── Comment.js     # Comment model
│   ├── routes/
│   │   ├── auth.js        # Authentication routes
│   │   ├── posts.js       # Post CRUD routes
│   │   ├── categories.js  # Category routes
│   │   └── comments.js    # Comment routes
│   ├── server.js          # Express app entry point
│   ├── package.json
│   └── .env.example
│
└── client/                # Frontend application
    ├── src/
    │   ├── components/
    │   │   ├── Navigation.jsx
    │   │   ├── Footer.jsx
    │   │   ├── PostCard.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   └── ErrorMessage.jsx
    │   ├── hooks/
    │   │   ├── useApi.js      # Custom API hook
    │   │   └── useAuth.js     # Authentication hook
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── PostDetailPage.jsx
    │   │   ├── CreatePostPage.jsx
    │   │   ├── EditPostPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   └── RegisterPage.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── .env.example
\`\`\`

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Posts
- `GET /api/posts` - Get all posts (with pagination, search, filter)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post (protected)
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (protected)
- `PUT /api/categories/:id` - Update category (protected)
- `DELETE /api/categories/:id` - Delete category (protected)

### Comments
- `GET /api/comments/post/:postId` - Get comments for a post
- `POST /api/comments` - Create comment (protected)
- `DELETE /api/comments/:id` - Delete comment (protected)

## 🧪 Testing the Application

### 1. Register a New User
- Navigate to the Register page
- Fill in username, email, and password
- Submit the form

### 2. Login
- Navigate to the Login page
- Enter your credentials
- You'll be redirected to the home page

### 3. Create a Post
- Click "Create Post" in the navigation
- Fill in title, content, and select a category
- Submit the form

### 4. View and Comment
- Click on any post to view details
- Add comments to the post
- Edit or delete your own posts

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected routes requiring authentication
- Input validation on all endpoints
- CORS configuration
- Environment variables for sensitive data

## 🛠️ Built With

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Tailwind CSS v4** - Styling
- **Lucide React** - Icons

## 📝 Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` or check MongoDB Atlas connection
- Verify `MONGODB_URI` in `server/.env`
- Check firewall settings for MongoDB port (27017)

### CORS Errors
- Verify `VITE_API_URL` in `client/.env` matches your backend URL
- Check CORS configuration in `server/server.js`

### Authentication Issues
- Clear browser localStorage and cookies
- Verify `JWT_SECRET` is set in `server/.env`
- Check token expiration (default: 30 days)

### Port Already in Use
- Change `PORT` in `server/.env`
- Update `VITE_API_URL` in `client/.env` accordingly

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📧 Support

For issues or questions, please create an issue in the project repository.

---

**Happy Coding! 🚀**
