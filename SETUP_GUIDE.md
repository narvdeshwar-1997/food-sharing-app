# 🚀 Setup Guide - Neighborhood Food Sharing App

This guide will walk you through setting up the complete application from scratch.

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] Node.js v16 or higher installed
- [ ] MongoDB v5 or higher installed and running
- [ ] npm or yarn package manager
- [ ] Git installed
- [ ] Code editor (VS Code recommended)
- [ ] Cloudinary account (free tier works)
- [ ] Google Maps API key

---

## 📦 Step 1: Install Node.js and MongoDB

### Install Node.js
1. Download from [nodejs.org](https://nodejs.org/)
2. Install LTS version
3. Verify installation:
```bash
node --version
npm --version
```

### Install MongoDB
**Windows:**
1. Download from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run installer
3. Start MongoDB:
```bash
mongod
```

**macOS (Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

Verify MongoDB:
```bash
mongosh
# or
mongo
```

---

## 🔑 Step 2: Get API Keys

### Cloudinary Setup
1. Go to [cloudinary.com](https://cloudinary.com/)
2. Sign up for free account
3. Go to Dashboard
4. Copy:
   - Cloud Name
   - API Key
   - API Secret

### Google Maps API Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable these APIs:
   - Maps JavaScript API
   - Geocoding API
   - Places API
4. Create credentials → API Key
5. Restrict API key to your domains (optional)

---

## 💻 Step 3: Backend Setup

### Navigate to backend
```bash
cd backend
```

### Install dependencies
```bash
npm install
```

### Create .env file
```bash
cp .env.example .env
```

### Edit .env with your values
```env
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/food-sharing-app

# JWT Secret (generate a random string)
JWT_SECRET=your_random_secret_key_min_32_characters_long

# Cloudinary (from Step 2)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Google Maps (from Step 2)
GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### Seed the database (optional but recommended)
```bash
npm run seed
```

This creates:
- **Admin account:** admin@foodshare.com / admin123
- **Test users:** john@example.com / password123
- **Sample food posts**

### Start backend server
```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
☁️  Cloudinary configured
🚀 Server running on port 5000
```

Test the API:
```bash
curl http://localhost:5000
```

Expected response:
```json
{
  "success": true,
  "message": "🍕 Neighborhood Food Sharing API is running!",
  "version": "1.0.0"
}
```

---

## 🎨 Step 4: Frontend Setup

### Open new terminal and navigate to frontend
```bash
cd frontend
```

### Install dependencies
```bash
npm install
```

### Create .env file
```bash
cp .env.example .env
```

### Edit .env with your values
```env
# API Configuration
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000

# Google Maps API Key (same as backend)
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# App Configuration
VITE_APP_NAME=Neighborhood Food Sharing
VITE_DEFAULT_SEARCH_RADIUS=10
```

### Start frontend development server
```bash
npm run dev
```

You should see:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## ✅ Step 5: Verify Installation

### Test Backend
1. Open http://localhost:5000
2. Should show API welcome message

### Test Frontend
1. Open http://localhost:5173
2. You should see the login page
3. Try logging in with demo credentials:
   - Email: john@example.com
   - Password: password123

### Test Full Flow
1. **Login** with demo account
2. **View Dashboard** - See food posts
3. **Create Post** - Click "Donate Food"
4. **Upload Images** - Test file upload
5. **Select Location** - Test map picker
6. **Submit Post** - Verify post appears
7. **Request Food** - Click on a post and request it
8. **Check Notifications** - Real-time updates should appear

---

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
```bash
# Check if MongoDB is running
mongosh
# or
mongo

# Start MongoDB if not running
# Windows: Run MongoDB service
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongodb
```

**Port Already in Use**
```bash
# Kill process on port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:5000 | xargs kill -9
```

**JWT Secret Error**
- Make sure JWT_SECRET is at least 32 characters long
- Use a random string generator

### Frontend Issues

**Cannot Connect to API**
- Verify backend is running on port 5000
- Check VITE_API_URL in .env
- Check browser console for CORS errors

**Google Maps Not Loading**
- Verify VITE_GOOGLE_MAPS_API_KEY is correct
- Check API key has required APIs enabled
- Check browser console for API errors

**Images Not Uploading**
- Verify Cloudinary credentials in backend .env
- Check file size (max 5MB)
- Check file format (jpg, png, webp)

---

## 📝 Development Workflow

### Running Both Servers
You need **TWO terminal windows**:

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

### Making Changes

**Backend Changes:**
- Server auto-restarts with nodemon
- Check terminal for errors

**Frontend Changes:**
- Hot reload enabled with Vite
- Changes reflect immediately

---

## 🏗️ Building for Production

### Build Frontend
```bash
cd frontend
npm run build
```

Builds to `frontend/dist/`

### Deploy Backend
1. Set NODE_ENV=production in .env
2. Use process manager like PM2
3. Set up reverse proxy (Nginx)

### Deploy Frontend
1. Upload `dist/` folder to hosting
2. Configure environment variables
3. Set up CDN (optional)

---

## 🔒 Security Checklist for Production

- [ ] Change JWT_SECRET to strong random string
- [ ] Use strong MongoDB credentials
- [ ] Enable MongoDB authentication
- [ ] Restrict API keys by domain
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Sanitize user inputs
- [ ] Set secure CORS policy
- [ ] Use environment variables for secrets
- [ ] Regular security updates
- [ ] Implement logging and monitoring

---

## 📚 Additional Resources

### Documentation
- [Backend API Documentation](./API_DOCUMENTATION.md)
- [Main README](./README.md)

### Tutorials
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Manual](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Community
- Report issues on GitHub
- Join discussions
- Contribute to project

---

## 🎯 Next Steps

Once everything is working:

1. **Customize the app** - Add your branding
2. **Add more features** - Check Future Improvements in README
3. **Deploy to production** - Use Heroku, Vercel, AWS, etc.
4. **Get user feedback** - Test with real users
5. **Iterate and improve** - Keep enhancing the app

---

## 💡 Tips for Success

1. **Keep logs clean** - Monitor console output
2. **Test thoroughly** - Try all features
3. **Use version control** - Commit changes regularly
4. **Document changes** - Update README
5. **Follow best practices** - Write clean code
6. **Stay updated** - Keep dependencies current

---

## 🆘 Getting Help

If you encounter issues:

1. Check this setup guide
2. Review troubleshooting section
3. Check browser/server console logs
4. Search GitHub issues
5. Create new issue with details
6. Ask in community forums

---

**Congratulations! 🎉**

Your Neighborhood Food Sharing App is now ready to use!

Happy coding and food sharing! 🍕🌍
