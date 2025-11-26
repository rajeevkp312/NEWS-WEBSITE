# Anurag Mishra News Portal

A modern digital news website for Anurag Mishra built with MongoDB, Express.js, React, and Node.js. It has public news pages and an admin panel for managing posts, videos, and homepage content, with secure email OTP verification using SendGrid.

## Features

### 🔐 Authentication System
- **User Registration & Login** - Email + password sign up with OTP verification
- **Email OTP (SendGrid)** - 6-digit OTP for registration and password reset
- **Role-based Access Control** - Admin and User roles with different permissions
- **JWT Token Authentication** - Secure session management
- **Protected Routes** - Route-level authentication guards for admin pages

### 👤 User Portal
- **Dashboard** - Personal overview with stats and recent activity
- **Profile Management** - Update personal information (CRUD operations)
- **Write Reviews** - Submit product/service reviews with ratings
- **Submit Feedback** - Send feedback to administrators
- **Read Articles** - Browse published blog posts and news

### 👨‍💼 Admin Portal
- **Admin Dashboard** - Comprehensive overview with statistics
- **User Management** - Full CRUD operations on user accounts
- **Content Management** - Create, edit, and publish blog posts
- **Review Moderation** - Approve, reject, or delete user reviews
- **Feedback Management** - Respond to and manage user feedback
- **News Ticker** - Manage breaking news announcements
- **Video Management** - Manage featured YouTube videos (4 slots)
- **Category Management** - Organize content categories

### 🎯 Core Features
- **News Ticker** - Scrolling breaking news banner
- **Blog System** - Rich text blog posts with categories and tags
- **Comment System** - User comments with moderation
- **Search Functionality** - Search across posts and videos
- **Video Integration** - YouTube video embedding and management
- **Responsive Design** - Mobile-first responsive UI
- **Security** - Rate limiting, input sanitization, and CORS protection

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Helmet** - Security middleware
- **Rate Limiting** - API protection
- **HTML Sanitization** - XSS protection
- **SendGrid** - Email OTP verification

### Frontend
- **React 18** - UI library with hooks
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client
- **React Helmet** - SEO management

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the backend directory:
   ```env
   # Server
   PORT=5000

   # MongoDB
   MONGO_URI=mongodb://127.0.0.1:27017/anurag_blog

   # Auth
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRES_IN=7d

   # Admin Seed
   ADMIN_NAME=Admin User
   ADMIN_EMAIL=admin@example.com
   ADMIN_PASSWORD=ChangeMe123!

   # SendGrid
   SENDGRID_API_KEY=your-sendgrid-api-key-here

   # CORS
   CORS_ORIGIN=http://localhost:5173,http://localhost:3000
   ```

4. **Seed Admin User**
   ```bash
   npm run seed:admin
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the frontend directory:
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login

### Users
- `GET /api/v1/users` - List users (Admin)
- `GET /api/v1/users/profile` - Get current user profile
- `PUT /api/v1/users/profile` - Update current user profile
- `PUT /api/v1/users/:id` - Update user (Admin)
- `DELETE /api/v1/users/:id` - Delete user (Admin)

### Posts
- `GET /api/v1/posts` - List published posts
- `GET /api/v1/posts/:slug` - Get post by slug
- `POST /api/v1/posts` - Create post (Admin)
- `PUT /api/v1/posts/:id` - Update post (Admin)
- `DELETE /api/v1/posts/:id` - Delete post (Admin)

### Reviews
- `GET /api/v1/reviews` - List approved reviews
- `GET /api/v1/reviews/my` - Get user's reviews
- `POST /api/v1/reviews` - Create review
- `PUT /api/v1/reviews/:id` - Update review
- `DELETE /api/v1/reviews/:id` - Delete review
- `PUT /api/v1/reviews/:id/approve` - Approve review (Admin)
- `PUT /api/v1/reviews/:id/reject` - Reject review (Admin)

### Feedback
- `GET /api/v1/feedback/my` - Get user's feedback
- `POST /api/v1/feedback` - Submit feedback
- `PUT /api/v1/feedback/:id` - Update feedback
- `DELETE /api/v1/feedback/:id` - Delete feedback
- `PUT /api/v1/feedback/:id/respond` - Respond to feedback (Admin)

### News Ticker
- `GET /api/v1/newsticker` - Get active news items
- `POST /api/v1/newsticker` - Create news item (Admin)
- `PUT /api/v1/newsticker/:id` - Update news item (Admin)
- `DELETE /api/v1/newsticker/:id` - Delete news item (Admin)

## Admin Account

After running the admin seed script, an admin user is created using the credentials configured in `backend/.env`:

- **Email:** value of `ADMIN_EMAIL`
- **Password:** value of `ADMIN_PASSWORD`
- **Role:** Admin

For regular users, register through the public Sign up form and complete email OTP verification.

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── middleware/      # Custom middleware
│   │   ├── models/          # Mongoose models
│   │   ├── routes/          # API routes
│   │   ├── scripts/         # Utility scripts
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Helper functions
│   │   └── server.js        # Entry point
│   ├── .env                 # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── context/         # React context
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── types.ts         # TypeScript types
│   │   └── main.tsx         # Entry point
│   ├── .env                 # Environment variables
│   └── package.json
└── README.md
```

## Security Features

- **Rate Limiting** - Prevents brute force attacks
- **Helmet** - Sets security headers
- **Input Sanitization** - Prevents XSS attacks
- **Password Hashing** - Bcrypt with salt
- **JWT Authentication** - Secure token-based auth
- **CORS Protection** - Configurable origins
- **Role-based Access** - Admin/User permissions

## Development

### Running in Development Mode

1. **Start MongoDB** (if running locally)
2. **Start Backend:**
   ```bash
   cd backend && npm run dev
   ```
3. **Start Frontend:**
   ```bash
   cd frontend && npm run dev
   ```

### Building for Production

1. **Build Frontend:**
   ```bash
   cd frontend && npm run build
   ```

2. **Start Backend in Production:**
   ```bash
   cd backend && npm start
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the project maintainer.
