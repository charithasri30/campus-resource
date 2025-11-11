# Campus Resource Management System

A full-stack web application for managing and sharing resources within a campus community. Users can register, add resources, and request to borrow items from other users.

## Features

### 🔐 Authentication

- User registration and login
- JWT-based authentication
- Protected routes

### 📦 Resource Management

- Add new resources with title and description
- View all available resources
- Update resource status (Available, Borrowed, Unavailable)
- Owner-specific resource management

### 🤝 Borrowing System

- Request to borrow resources
- Approve/reject borrow requests
- Track borrow request status
- View borrowing history

### 🎨 Modern UI

- Responsive design
- Clean and intuitive interface
- Real-time status updates
- Mobile-friendly

## Technology Stack

### Backend (Server)

- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **CORS** enabled for cross-origin requests

### Frontend (Client)

- **React 19** with functional components and hooks
- **React Router** for navigation
- **Axios** for API calls
- **Context API** for state management
- **Modern CSS** with responsive design

## Project Structure

```
campus-resource/
├── server/
│   ├── models/          # MongoDB schemas
│   │   ├── User.js
│   │   ├── Resource.js
│   │   └── Borrow.js
│   ├── routes/          # API routes
│   │   ├── userRoutes.js
│   │   ├── resourceRoutes.js
│   │   └── borrowRoutes.js
│   ├── db.js           # Database connection
│   └── server.js       # Main server file
└── client/
    ├── src/
    │   ├── components/
    │   │   ├── auth/    # Authentication components
    │   │   └── dashboard/ # Dashboard components
    │   ├── context/     # React Context
    │   ├── services/    # API service layer
    │   └── App.jsx      # Main app component
    └── package.json
```

## Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Git

### Backend Setup

1. Navigate to the server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Update the MongoDB connection string in `db.js` with your database credentials.

4. Start the server:

```bash
npm start
# or for development
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The client will run on `http://localhost:5173`

## API Endpoints

### Authentication

- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - User login

### Resources

- `GET /api/resources/all` - Get all resources
- `POST /api/resources/add` - Add a new resource
- `PUT /api/resources/update-status/:id` - Update resource status

### Borrowing

- `GET /api/borrows/all` - Get all borrow requests
- `POST /api/borrows/request` - Request to borrow a resource
- `PUT /api/borrows/update/:id` - Update borrow request status

## Usage

1. **Registration**: Create a new account with username, email, and password
2. **Login**: Sign in with your credentials
3. **Add Resources**: Click "Add Resource" to share items with the community
4. **Browse Resources**: View all available resources in the dashboard
5. **Request to Borrow**: Click "Request to Borrow" on any available resource
6. **Manage Requests**: Approve or reject borrow requests if you're the owner
7. **Track Status**: Monitor the status of your borrow requests

## Features Overview

### Dashboard

- **Resources Tab**: View all available resources with filtering options
- **Add Resource Tab**: Add new resources with title and description
- **Borrow Requests Tab**: Manage incoming and outgoing borrow requests

### Resource Cards

- Display resource title, description, and owner
- Show current status (Available, Borrowed, Unavailable)
- Action buttons for borrowing (if available) or status management (if owner)

### Borrow Request Management

- View all borrow requests related to your resources
- Approve or reject pending requests
- Track the status of your own borrow requests

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes
- Input validation and sanitization
- CORS configuration for secure cross-origin requests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please create an issue in the repository or contact the development team.

---

**Note**: Make sure to update the MongoDB connection string in `server/db.js` with your actual database credentials before running the application.
