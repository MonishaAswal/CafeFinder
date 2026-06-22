const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/error');
const Cafe = require('./models/Cafe');
const seedData = require('./utils/seedData');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Check database and seed if empty
const checkAndSeedDB = async () => {
  try {
    const count = await Cafe.countDocuments();
    if (count === 0) {
      console.log('No cafes found in database. Seeding default cafe data...');
      await seedData();
    }
  } catch (error) {
    console.error('Error checking database status:', error);
  }
};
checkAndSeedDB();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/cafes', require('./routes/cafeRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/favorites', require('./routes/favoriteRoutes'));

// Root endpoint for API status check
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Cafe Finder API. Use /api/cafes to get started.' });
});

// Centralized Error Handler Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'production'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
