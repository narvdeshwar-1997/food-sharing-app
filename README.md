# 🍕 Neighborhood Food Sharing App

A full-stack MERN application that helps reduce food waste by allowing users to donate extra food to nearby people safely.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.2.0-blue.svg)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Security](#security)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### User Features
- ✅ User authentication (JWT-based)
- ✅ Create and manage food donation posts
- ✅ Search and browse nearby available food
- ✅ Request food from donors
- ✅ Accept/reject food requests
- ✅ Pickup confirmation system
- ✅ Rating and review system
- ✅ Real-time notifications (Socket.io)
- ✅ Google Maps integration for location
- ✅ Image upload with Cloudinary
- ✅ User profiles with statistics
- ✅ Dark mode support

### Admin Features
- ✅ Admin dashboard with statistics
- ✅ User management (ban/unban)
- ✅ Post moderation (remove unsafe posts)
- ✅ View all users and posts
- ✅ Handle reported content

### Safety Features
- ✅ Hygiene checklist for food posts
- ✅ Allergen information
- ✅ Expiry time tracking
- ✅ Public meeting place recommendations
- ✅ User rating system

## 🛠 Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **File Upload:** Multer + Cloudinary
- **Real-time:** Socket.io
- **Validation:** Express-validator
- **Security:** bcryptjs for password hashing

### Frontend
- **Framework:** React 18 with Vite
- **Routing:** React Router v6
- **State Management:** Zustand
- **Styling:** Tailwind CSS
- **Maps:** Google Maps API (@react-google-maps/api)
- **Notifications:** React Hot Toast
- **Icons:** React Icons
- **HTTP Client:** Axios
- **Date Handling:** date-fns

## 📁 Project Structure

```
food-sharing-app/
├── backend/
│   ├── config/
│   │   ├── cloudinary.js       # Cloudinary configuration
│   │   ├── db.js               # MongoDB connection
│   │   └── seed.js             # Database seeder
│   ├── controllers/
│   │   ├── adminController.js   # Admin operations
│   │   ├── authController.js    # Authentication logic
│   │   ├── postController.js    # Food post operations
│   │   ├── requestController.js # Request handling
│   │   ├── reviewController.js  # Review system
│   │   └── userController.js    # User operations
│   ├── middleware/
│   │   ├── authMiddleware.js    # JWT authentication
│   │   ├── errorHandler.js      # Error handling
│   │   ├── upload.js            # File upload handling
│   │   └── validation.js        # Input validation
│   ├── models/
│   │   ├── FoodPost.js          # Food post schema
│   │   ├── Request.js           # Request schema
│   │   ├── Review.js            # Review schema
│   │   └── User.js              # User schema
│   ├── routes/
│   │   ├── adminRoutes.js       # Admin routes
│   │   ├── authRoutes.js        # Auth routes
│   │   ├── postRoutes.js        # Post routes
│   │   ├── requestRoutes.js     # Request routes
│   │   ├── reviewRoutes.js      # Review routes
│   │   └── userRoutes.js        # User routes
│   ├── utils/
│   │   ├── cloudinaryUtils.js   # Cloudinary helpers
│   │   └── tokenUtils.js        # JWT helpers
│   ├── .env.example             # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── server.js                # Entry point
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FoodCard.jsx     # Food post card
│   │   │   ├── Loader.jsx       # Loading spinner
│   │   │   ├── MapPicker.jsx    # Map components
│   │   │   ├── Navbar.jsx       # Navigation bar
│   │   │   ├── PrivateRoute.jsx # Route protection
│   │   │   └── RequestModal.jsx # Request modal
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Dashboard
│   │   │   ├── Login.jsx        # Login page
│   │   │   ├── Register.jsx     # Registration page
│   │   │   └── UploadFood.jsx   # Food upload page
│   │   ├── store/
│   │   │   ├── authStore.js     # Auth state
│   │   │   └── uiStore.js       # UI state
│   │   ├── utils/
│   │   │   ├── api.js           # Axios instance
│   │   │   ├── dateUtils.js     # Date helpers
│   │   │   ├── locationUtils.js # Location helpers
│   │   │   ├── socket.js        # Socket.io client
│   │   │   └── validation.js    # Form validation
│   │   ├── App.jsx              # Main app component
│   │   ├── index.css            # Global styles
│   │   └── main.jsx             # Entry point
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn
- Cloudinary account (for image uploads)
- Google Maps API key (for maps)

### Clone Repository
```bash
git clone <repository-url>
cd food-sharing-app
```

### Backend Setup
```bash
cd backend
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
```

### Frontend Setup
```bash
cd frontend
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
```

## ⚙️ Configuration

### Backend (.env)
```env
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/food-sharing-app

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Google Maps
GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```env
# API Configuration
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000

# Google Maps API Key
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# App Configuration
VITE_APP_NAME=Neighborhood Food Sharing
VITE_DEFAULT_SEARCH_RADIUS=10
```

## 🏃 Running the Application

### Start MongoDB
```bash
# Make sure MongoDB is running
mongod
```

### Seed Database (Optional)
```bash
cd backend
npm run seed
```

This will create:
- Admin user: `admin@foodshare.com` / `admin123`
- Demo users: `john@example.com` / `password123`
- Sample food posts

### Start Backend
```bash
cd backend
npm run dev
```
Backend will run on http://localhost:5000

### Start Frontend
```bash
cd frontend
npm run dev
```
Frontend will run on http://localhost:5173

### Access Application
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api
- **API Health Check:** http://localhost:5000

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Food Post Endpoints

#### Create Food Post
```http
POST /api/posts
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "title": "Fresh Pizza",
  "description": "2 large pizzas",
  "foodType": "Cooked Meal",
  "quantity": "2 pizzas",
  "expiryTime": "2024-01-31T20:00:00",
  "pickupLocation": {
    "type": "Point",
    "coordinates": [-73.935242, 40.730610]
  },
  "images": [file1, file2]
}
```

#### Get All Posts
```http
GET /api/posts?longitude=-73.935242&latitude=40.730610&radius=10
```

#### Get Post by ID
```http
GET /api/posts/:id
```

### Request Endpoints

#### Create Request
```http
POST /api/requests/:postId
Authorization: Bearer <token>
Content-Type: application/json

{
  "message": "I would like to pick up this food",
  "pickupTime": "2024-01-31T18:00:00"
}
```

#### Accept Request
```http
PUT /api/requests/:id/accept
Authorization: Bearer <token>
Content-Type: application/json

{
  "responseMessage": "Please come at 6 PM"
}
```

#### Confirm Pickup
```http
PUT /api/requests/:id/confirm
Authorization: Bearer <token>
```

### Review Endpoints

#### Create Review
```http
POST /api/reviews/:requestId
Authorization: Bearer <token>
Content-Type: application/json

{
  "rating": 5,
  "comment": "Great food and friendly donor!"
}
```

## 🗄️ Database Schema

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  avatar: String,
  bio: String,
  location: {
    type: "Point",
    coordinates: [Number, Number]
  },
  role: String (user/admin),
  foodDonated: Number,
  foodReceived: Number,
  rating: Number,
  totalReviews: Number,
  timestamps: true
}
```

### FoodPost Schema
```javascript
{
  donor: ObjectId (ref: User),
  title: String,
  description: String,
  foodType: String,
  quantity: String,
  expiryTime: Date,
  images: [{ url: String, publicId: String }],
  pickupLocation: {
    type: "Point",
    coordinates: [Number, Number]
  },
  hygieneChecklist: Object,
  status: String,
  receiver: ObjectId (ref: User),
  timestamps: true
}
```

### Request Schema
```javascript
{
  post: ObjectId (ref: FoodPost),
  requester: ObjectId (ref: User),
  donor: ObjectId (ref: User),
  message: String,
  status: String,
  pickupConfirmed: Boolean,
  timestamps: true
}
```

### Review Schema
```javascript
{
  post: ObjectId (ref: FoodPost),
  request: ObjectId (ref: Request),
  reviewer: ObjectId (ref: User),
  reviewee: ObjectId (ref: User),
  rating: Number (1-5),
  comment: String,
  type: String (donor/receiver),
  timestamps: true
}
```

## 🔒 Security

- Passwords hashed with bcryptjs
- JWT tokens for authentication
- Input validation with express-validator
- XSS protection
- CORS configuration
- File upload restrictions
- Rate limiting (recommended for production)

## 🌟 Future Improvements

- [ ] Email verification
- [ ] SMS notifications
- [ ] Advanced search filters
- [ ] Food categories and tags
- [ ] Chat system between users
- [ ] Mobile app (React Native)
- [ ] Payment gateway for donations
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] PWA support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ by [Your Name]

## 🙏 Acknowledgments

- All contributors and testers
- Open source community
- Food waste reduction initiatives

---

**Note:** This is a production-ready application with clean code, best practices, and comprehensive features. For any questions or issues, please open an issue on GitHub.
