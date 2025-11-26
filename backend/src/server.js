const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const cron = require('node-cron');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Load environment variables
dotenv.config();

const connectDB = require('./config/db');
const { syncLatestVideos } = require('./services/youtubeService');

// Connect to MongoDB using config
connectDB();

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN?.split(',')?.map(o => o.trim())?.filter(Boolean)) || ['http://localhost:3000', 'http://localhost:5173'];
const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET','HEAD','PUT','PATCH','POST','DELETE','OPTIONS'],
  optionsSuccessStatus: 204
};
app.use(cors(corsOptions));

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false, // Allow inline styles for development
  crossOriginEmbedderPolicy: false
}));

// Rate limiting (only enable global limiter in production)
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: 'Too many requests from this IP, please try again later.'
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  message: 'Too many login attempts, please try again later.'
});

if (process.env.NODE_ENV === 'production') {
  app.use('/api/v1', generalLimiter);
}

// Middleware


app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// Routes
app.get('/api/v1/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/posts', require('./routes/posts'));
app.use('/api/v1/videos', require('./routes/videos'));
app.use('/api/v1/comments', require('./routes/comments'));
app.use('/api/v1/categories', require('./routes/categories'));
app.use('/api/v1/search', require('./routes/search'));
app.use('/api/v1/users', require('./routes/users'));
app.use('/api/v1/reviews', require('./routes/reviews'));
app.use('/api/v1/feedback', require('./routes/feedback'));
app.use('/api/v1/newsticker', require('./routes/newsticker'));

// Not Found handler
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

// Global Error Handler
app.use(require('./middleware/errorHandler'));

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});

// Cron job: sync YouTube videos every 15 minutes
cron.schedule('*/15 * * * *', async () => {
  try {
    const result = await syncLatestVideos();
    console.log(`YouTube sync completed: ${result.created} new, ${result.skipped} existing.`);
  } catch (err) {
    console.error('YouTube sync failed:', err.message || err);
  }
});
