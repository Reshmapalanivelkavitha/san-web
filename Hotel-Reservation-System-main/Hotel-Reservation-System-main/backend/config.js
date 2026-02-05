// Backend Configuration File
// ===========================
// Central configuration for all backend services

module.exports = {
  // Server Configuration
  server: {
    port: process.env.PORT || 5000,
    environment: process.env.NODE_ENV || 'development',
    corsOrigin: process.env.FRONTEND_URL || 'http://localhost:8000'
  },

  // Database Configuration
  database: {
    url: process.env.DATABASE_URL || 'mongodb://localhost:27017/hotelease',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true
    }
  },

  // Authentication Configuration
  auth: {
    jwtSecret: process.env.JWT_SECRET || 'default_secret_change_in_production',
    jwtExpire: process.env.JWT_EXPIRE || '7d',
    passwordSalt: 10
  },

  // Email Configuration
  email: {
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    user: process.env.EMAIL_USER || '',
    password: process.env.EMAIL_PASSWORD || '',
    from: process.env.EMAIL_FROM || 'noreply@hotelease.com'
  },

  // Payment Configuration
  payment: {
    stripe: {
      secretKey: process.env.STRIPE_SECRET_KEY || '',
      publicKey: process.env.STRIPE_PUBLIC_KEY || ''
    }
  },

  // Hotel Configuration
  hotel: {
    defaultCurrency: '₹',
    defaultRating: 4.0,
    minPrice: 1000,
    maxPrice: 100000
  },

  // Booking Configuration
  booking: {
    checkInTime: '14:00',
    checkOutTime: '11:00',
    cancellationWindow: 48, // hours
    refundPercentage: {
      full: 100,
      partial: 50,
      none: 0
    }
  },

  // Support Configuration
  support: {
    ticketPriorities: ['low', 'medium', 'high', 'critical'],
    ticketStatuses: ['open', 'in-progress', 'resolved', 'closed'],
    averageResolutionTime: 4 // hours
  },

  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: 'json'
  },

  // Rate Limiting
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100 // requests per window
  },

  // Features
  features: {
    chatbotEnabled: true,
    paymentsEnabled: true,
    emailNotificationsEnabled: true,
    analyticsEnabled: true
  }
};
