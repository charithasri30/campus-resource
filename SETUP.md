# Campus Resource Management System - Setup Guide

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)
```bash
# Run the automated startup script
start-dev.bat
```

### Option 2: Manual Setup

#### 1. Start the Server
```bash
cd server
npm start
```

#### 2. Start the Client (in a new terminal)
```bash
cd client
npm run dev
```

## 🔧 Debugging

### Server Debug
```bash
cd server
node debug-server.js
```

### Check Server Health
- Visit: http://localhost:5000/health
- API Base: http://localhost:5000/api

### Check Client
- Visit: http://localhost:5173

## 📊 Application URLs

- **Client (Frontend)**: http://localhost:5173
- **Server (Backend)**: http://localhost:5000
- **API Base URL**: http://localhost:5000/api

## 🗄️ Database

- **Database Name**: campus-resource
- **Collections**: users, resources, borrows
- **Connection**: MongoDB Atlas (configured)

## 🔍 API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login

### Resources
- `GET /api/resources/all` - Get all resources
- `POST /api/resources/add` - Add new resource
- `PUT /api/resources/update-status/:id` - Update resource status

### Borrow Requests
- `GET /api/borrows/all` - Get all borrow requests
- `POST /api/borrows/request` - Create borrow request
- `PUT /api/borrows/update/:id` - Update borrow status

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Server: Change PORT in server.js
   - Client: Change port in vite.config.js

2. **Database Connection Failed**
   - Check MongoDB Atlas connection string
   - Verify network connectivity
   - Run: `node debug-server.js`

3. **CORS Errors**
   - Verify client URL in server CORS config
   - Check API_BASE_URL in client/src/services/api.js

4. **Dependencies Missing**
   ```bash
   # Server
   cd server && npm install
   
   # Client  
   cd client && npm install
   ```

## 📝 Development Notes

### Server Features
- ✅ MongoDB connection with debugging
- ✅ Comprehensive error handling
- ✅ Request/response logging
- ✅ CORS configuration
- ✅ Input validation
- ✅ Health check endpoint

### Client Features
- ✅ React 19 with modern hooks
- ✅ React Router for navigation
- ✅ Axios with interceptors
- ✅ Context API for state management
- ✅ Comprehensive error handling
- ✅ Request/response logging

### Security Features
- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes
- ✅ Input validation
- ✅ CORS protection

## 🎯 Usage Flow

1. **Register**: Create account at /register
2. **Login**: Sign in at /login
3. **Dashboard**: Access main interface at /dashboard
4. **Add Resources**: Share items with community
5. **Browse Resources**: View available items
6. **Request to Borrow**: Send borrow requests
7. **Manage Requests**: Approve/reject as owner

## 🔄 Development Workflow

1. Make changes to code
2. Server auto-restarts (if using nodemon)
3. Client hot-reloads automatically
4. Check browser console for debugging info
5. Check terminal for server logs

## 📞 Support

If you encounter issues:
1. Check browser console for client errors
2. Check terminal for server errors  
3. Run debug script: `node debug-server.js`
4. Verify all dependencies are installed
5. Check database connection