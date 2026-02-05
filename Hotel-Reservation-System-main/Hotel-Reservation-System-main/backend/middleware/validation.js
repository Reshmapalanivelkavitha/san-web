// Validation Middleware
// =====================
// Input validation and sanitization

const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const validatePhone = (phone) => {
  const regex = /^[+]?[(]?[0-9]{3}[)]?[-\s]?[0-9]{3}[-\s]?[0-9]{4,6}$/;
  return regex.test(phone);
};

const validateDate = (date) => {
  return !isNaN(new Date(date).getTime());
};

const validateBookingData = (req, res, next) => {
  const { guestEmail, checkInDate, checkOutDate } = req.body;

  const errors = [];

  if (guestEmail && !validateEmail(guestEmail)) {
    errors.push('Invalid email format');
  }

  if (checkInDate && !validateDate(checkInDate)) {
    errors.push('Invalid check-in date');
  }

  if (checkOutDate && !validateDate(checkOutDate)) {
    errors.push('Invalid check-out date');
  }

  if (checkInDate && checkOutDate) {
    const inDate = new Date(checkInDate);
    const outDate = new Date(checkOutDate);
    if (inDate >= outDate) {
      errors.push('Check-out date must be after check-in date');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors
    });
  }

  next();
};

const validateUserData = (req, res, next) => {
  const { email, password, firstName, lastName } = req.body;

  const errors = [];

  if (email && !validateEmail(email)) {
    errors.push('Invalid email format');
  }

  if (password && password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  if (firstName && firstName.length < 2) {
    errors.push('First name must be at least 2 characters');
  }

  if (lastName && lastName.length < 2) {
    errors.push('Last name must be at least 2 characters');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors
    });
  }

  next();
};

const validatePaymentData = (req, res, next) => {
  const { amount, currency, paymentMethod } = req.body;

  const errors = [];

  if (!amount || amount <= 0) {
    errors.push('Amount must be greater than 0');
  }

  if (!currency) {
    errors.push('Currency is required');
  }

  if (!paymentMethod) {
    errors.push('Payment method is required');
  }

  const validMethods = ['card', 'upi', 'netbanking', 'wallet', 'cash'];
  if (paymentMethod && !validMethods.includes(paymentMethod)) {
    errors.push(`Payment method must be one of: ${validMethods.join(', ')}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors
    });
  }

  next();
};

module.exports = {
  validateEmail,
  validatePhone,
  validateDate,
  validateBookingData,
  validateUserData,
  validatePaymentData
};
