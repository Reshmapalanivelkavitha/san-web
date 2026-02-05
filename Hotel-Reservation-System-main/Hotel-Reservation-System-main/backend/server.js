// HotelEase Backend - Main Server File
// =====================================
// Express server with API endpoints for hotel reservation system

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ==================== ROUTES ====================

// 1. HEALTH CHECK
app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'HotelEase Backend is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// 2. HOTELS API
const hotelRoutes = require('./routes/hotels');
app.use('/api/hotels', hotelRoutes);

// 3. BOOKINGS API
const bookingRoutes = require('./routes/bookings');
app.use('/api/bookings', bookingRoutes);

// 4. CHATBOT API
const chatbotRoutes = require('./routes/chatbot');
app.use('/api/chatbot', chatbotRoutes);

// 5. USERS API
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

// 6. SUPPORT API
const supportRoutes = require('./routes/support');
app.use('/api/support', supportRoutes);

// 7. PAYMENTS API
const paymentRoutes = require('./routes/payments');
app.use('/api/payments', paymentRoutes);

// ==================== ERROR HANDLING ====================

// 404 - Not Found
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
    path: req.path
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// ==================== SERVER STARTUP ====================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('\n🏨 HotelEase Backend Server Started');
  console.log('====================================');
  console.log(`📍 Port: ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`⏰ Time: ${new Date().toISOString()}`);
  console.log('====================================\n');
  
  console.log('Available Endpoints:');
  console.log('✅ GET  /api/health                 - Server health check');
  console.log('✅ GET  /api/hotels                 - List all hotels');
  console.log('✅ GET  /api/hotels/:id             - Get hotel details');
  console.log('✅ POST /api/bookings               - Create booking');
  console.log('✅ GET  /api/bookings/:id           - Get booking details');
  console.log('✅ POST /api/chatbot/message        - Send chat message');
  console.log('✅ POST /api/users/register         - Register user');
  console.log('✅ POST /api/users/login            - Login user');
  console.log('✅ POST /api/support/tickets        - Create support ticket');
  console.log('✅ POST /api/payments/process       - Process payment\n');
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n👋 Shutting down gracefully...');
  process.exit(0);
});

module.exports = app;
