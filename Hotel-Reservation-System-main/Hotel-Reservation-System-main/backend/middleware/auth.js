// Authentication Middleware
// =========================
// JWT verification and user authentication

const jwt = require('jsonwebtoken');

// Verify JWT Token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      status: 'error',
      message: 'No token provided'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
    req.userId = decoded.userId;
    req.userEmail = decoded.email;
    next();
  } catch (error) {
    return res.status(401).json({
      status: 'error',
      message: 'Invalid token'
    });
  }
};

// Optional Token (doesn't fail if no token)
const optionalToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
      req.userId = decoded.userId;
      req.userEmail = decoded.email;
    } catch (error) {
      console.log('Invalid token (optional)', error.message);
    }
  }
  next();
};

module.exports = {
  verifyToken,
  optionalToken
};
