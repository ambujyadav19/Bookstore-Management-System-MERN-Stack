const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');

const connectDB = require('./config/db');
const { autoSeedIfEmpty } = require('./utils/seed');
const errorHandler = require('./middleware/errorHandler');
const swaggerDoc = require('./docs/swaggerDoc');

// Route imports
const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');
const orderRoutes = require('./routes/orderRoutes');
const {
  registerUser,
  loginUser,
  getAllUsers,
} = require('./controllers/authController');
const { getAdminStats } = require('./controllers/orderController');
const { protect, admin } = require('./middleware/auth');

const app = express();

// Database connection
if (process.env.NODE_ENV !== 'test') {
  connectDB().then(() => {
    autoSeedIfEmpty();
  });
}

// Global Middlewares
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Swagger UI Documentation
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

// Postman collection download endpoint
app.get('/api/postman-collection', (req, res) => {
  res.sendFile(path.join(__dirname, 'postman_collection.json'));
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'Bookstore Management System API',
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
  });
});

// Direct endpoints required by PDF specifications
app.post('/api/register', registerUser);
app.post('/api/login', loginUser);

// Namespaced API Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', protect, admin, getAllUsers);
app.use('/api/admin/stats', protect, admin, getAdminStats);

// 404 Route Handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint '${req.originalUrl}' not found. Visit /api/docs for API documentation.`,
  });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚀 Bookstore Server running on http://localhost:${PORT}`);
    console.log(`📑 Swagger Documentation: http://localhost:${PORT}/api/docs`);
    console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
    console.log(`====================================================`);
  });
}

module.exports = app;
