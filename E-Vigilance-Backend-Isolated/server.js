const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

// Import database connection
const connectDB = require('./src/config/database');

const authRoutes = require('./src/routes/authRoutes');
const reportRoutes = require('./src/routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'E-Vigilance Backend API',
    version: '1.0.0',
    database: 'MongoDB Atlas',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login'
      },
      reports: {
        create: 'POST /api/reports',
        getAll: 'GET /api/reports',
        getOne: 'GET /api/reports/:id',
        stats: 'GET /api/reports/stats'
      }
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════╗
║   🚀 E-Vigilance Backend Running            ║
║   📡 Port: ${PORT}                               ║
║   🌐 URL: http://localhost:${PORT}              ║
║   💾 Database: MongoDB Atlas                 ║
╚═══════════════════════════════════════════════╝
  `);
});