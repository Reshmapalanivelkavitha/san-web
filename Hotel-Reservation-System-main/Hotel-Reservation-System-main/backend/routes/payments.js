// Payments Routes
// ================
// API endpoints for payment processing

const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Mock payments database
let payments = [];

// POST process payment
// @route   POST /api/payments/process
// @access  Public
router.post('/process', (req, res) => {
  try {
    const {
      bookingId,
      amount,
      currency,
      paymentMethod,
      cardDetails,
      upiId,
      guestEmail,
      guestName
    } = req.body;

    // Validation
    if (!bookingId || !amount || !currency || !paymentMethod) {
      return res.status(400).json({
        status: 'error',
        message: 'Required fields: bookingId, amount, currency, paymentMethod'
      });
    }

    // Method-specific validation
    if (paymentMethod === 'card' && !cardDetails) {
      return res.status(400).json({
        status: 'error',
        message: 'Card details required for card payment'
      });
    }

    if (paymentMethod === 'upi' && !upiId) {
      return res.status(400).json({
        status: 'error',
        message: 'UPI ID required for UPI payment'
      });
    }

    // Create payment record
    const payment = {
      id: uuidv4(),
      transactionId: `TXN-${Date.now()}`,
      bookingId,
      amount,
      currency,
      paymentMethod,
      guestEmail: guestEmail || '',
      guestName: guestName || '',
      status: 'completed', // pending, completed, failed, refunded
      processedAt: new Date().toISOString(),
      receiptUrl: `https://hotelease.com/receipt/${uuidv4()}`,
      refundDetails: null
    };

    // Sanitize card details before storing
    if (cardDetails) {
      payment.cardLast4 = cardDetails.cardNumber.slice(-4);
      payment.cardBrand = cardDetails.cardBrand;
    }

    payments.push(payment);

    res.status(201).json({
      status: 'success',
      message: 'Payment processed successfully',
      data: {
        transactionId: payment.transactionId,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
        receiptUrl: payment.receiptUrl,
        timestamp: payment.processedAt
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET payment details
// @route   GET /api/payments/:transactionId
// @access  Public
router.get('/:transactionId', (req, res) => {
  try {
    const payment = payments.find(p => p.transactionId === req.params.transactionId);

    if (!payment) {
      return res.status(404).json({
        status: 'error',
        message: 'Payment not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Payment details retrieved',
      data: payment
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET all payments
// @route   GET /api/payments
// @access  Private
router.get('/', (req, res) => {
  try {
    const { status, email } = req.query;
    let filtered = payments;

    if (status) {
      filtered = filtered.filter(p => p.status === status);
    }
    if (email) {
      filtered = filtered.filter(p => p.guestEmail.toLowerCase() === email.toLowerCase());
    }

    res.status(200).json({
      status: 'success',
      message: 'Payments retrieved',
      count: filtered.length,
      data: filtered
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// POST refund payment
// @route   POST /api/payments/:transactionId/refund
// @access  Private
router.post('/:transactionId/refund', (req, res) => {
  try {
    const payment = payments.find(p => p.transactionId === req.params.transactionId);

    if (!payment) {
      return res.status(404).json({
        status: 'error',
        message: 'Payment not found'
      });
    }

    if (payment.status !== 'completed') {
      return res.status(400).json({
        status: 'error',
        message: 'Only completed payments can be refunded'
      });
    }

    const { refundAmount, refundReason } = req.body;

    payment.status = 'refunded';
    payment.refundDetails = {
      refundAmount: refundAmount || payment.amount,
      refundReason: refundReason || '',
      refundProcessedAt: new Date().toISOString(),
      refundId: `REF-${Date.now()}`
    };

    res.status(200).json({
      status: 'success',
      message: 'Refund processed successfully',
      data: {
        transactionId: payment.transactionId,
        refundAmount: payment.refundDetails.refundAmount,
        refundId: payment.refundDetails.refundId,
        status: payment.status
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// POST validate payment (check if payment method is valid)
// @route   POST /api/payments/validate
// @access  Public
router.post('/validate', (req, res) => {
  try {
    const { paymentMethod, amount, currency } = req.body;

    if (!paymentMethod || !amount || !currency) {
      return res.status(400).json({
        status: 'error',
        message: 'Required fields: paymentMethod, amount, currency'
      });
    }

    // Validate amount
    if (amount <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Amount must be greater than 0'
      });
    }

    // Validate payment method
    const validMethods = ['card', 'upi', 'netbanking', 'wallet', 'cash'];
    if (!validMethods.includes(paymentMethod.toLowerCase())) {
      return res.status(400).json({
        status: 'error',
        message: `Invalid payment method. Valid methods: ${validMethods.join(', ')}`
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Payment details validated',
      data: {
        isValid: true,
        paymentMethod,
        amount,
        currency,
        processingFee: (amount * 0.02).toFixed(2), // 2% processing fee
        totalAmount: (amount * 1.02).toFixed(2)
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET payment statistics
// @route   GET /api/payments/stats
// @access  Private
router.get('/stats', (req, res) => {
  try {
    const stats = {
      totalPayments: payments.length,
      completedPayments: payments.filter(p => p.status === 'completed').length,
      refundedPayments: payments.filter(p => p.status === 'refunded').length,
      totalRevenue: payments
        .filter(p => p.status === 'completed')
        .reduce((acc, p) => acc + p.amount, 0),
      totalRefunded: payments
        .filter(p => p.status === 'refunded')
        .reduce((acc, p) => acc + (p.refundDetails?.refundAmount || 0), 0),
      paymentMethods: getPaymentMethodBreakdown()
    };

    res.status(200).json({
      status: 'success',
      message: 'Payment statistics retrieved',
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// Helper function
function getPaymentMethodBreakdown() {
  const breakdown = {};
  payments.forEach(p => {
    breakdown[p.paymentMethod] = (breakdown[p.paymentMethod] || 0) + 1;
  });
  return breakdown;
}

module.exports = router;
