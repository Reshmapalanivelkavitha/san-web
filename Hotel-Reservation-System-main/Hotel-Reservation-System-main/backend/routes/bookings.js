// Bookings Routes
// ===============
// API endpoints for hotel bookings

const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Mock booking database
let bookings = [];

// GET all bookings
// @route   GET /api/bookings
// @access  Private
router.get('/', (req, res) => {
  try {
    res.status(200).json({
      status: 'success',
      message: 'Bookings retrieved successfully',
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET single booking
// @route   GET /api/bookings/:id
// @access  Private
router.get('/:id', (req, res) => {
  try {
    const booking = bookings.find(b => b.id === req.params.id);

    if (!booking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Booking details retrieved',
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// POST create new booking
// @route   POST /api/bookings
// @access  Public
router.post('/', (req, res) => {
  try {
    const {
      hotelId,
      guestName,
      guestEmail,
      guestPhone,
      checkInDate,
      checkOutDate,
      roomType,
      numberOfGuests,
      totalPrice,
      specialRequests,
      paymentMethod
    } = req.body;

    // Validation
    if (!hotelId || !guestName || !guestEmail || !checkInDate || !checkOutDate) {
      return res.status(400).json({
        status: 'error',
        message: 'Required fields missing',
        required: ['hotelId', 'guestName', 'guestEmail', 'checkInDate', 'checkOutDate']
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(guestEmail)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid email format'
      });
    }

    const newBooking = {
      id: uuidv4(),
      hotelId,
      guestName,
      guestEmail,
      guestPhone: guestPhone || '',
      checkInDate,
      checkOutDate,
      roomType: roomType || 'Standard',
      numberOfGuests: numberOfGuests || 1,
      totalPrice: totalPrice || 0,
      specialRequests: specialRequests || '',
      paymentMethod: paymentMethod || 'card',
      status: 'pending', // pending, confirmed, cancelled, completed
      bookingDate: new Date().toISOString(),
      confirmationNumber: `HES-${Date.now()}`
    };

    bookings.push(newBooking);

    res.status(201).json({
      status: 'success',
      message: 'Booking created successfully',
      data: newBooking
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// PUT update booking
// @route   PUT /api/bookings/:id
// @access  Private
router.put('/:id', (req, res) => {
  try {
    const booking = bookings.find(b => b.id === req.params.id);

    if (!booking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found'
      });
    }

    const {
      checkInDate,
      checkOutDate,
      numberOfGuests,
      specialRequests,
      status
    } = req.body;

    if (checkInDate) booking.checkInDate = checkInDate;
    if (checkOutDate) booking.checkOutDate = checkOutDate;
    if (numberOfGuests) booking.numberOfGuests = numberOfGuests;
    if (specialRequests) booking.specialRequests = specialRequests;
    if (status && ['pending', 'confirmed', 'cancelled', 'completed'].includes(status)) {
      booking.status = status;
    }

    res.status(200).json({
      status: 'success',
      message: 'Booking updated successfully',
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// DELETE cancel booking
// @route   DELETE /api/bookings/:id
// @access  Private
router.delete('/:id', (req, res) => {
  try {
    const booking = bookings.find(b => b.id === req.params.id);

    if (!booking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found'
      });
    }

    booking.status = 'cancelled';

    res.status(200).json({
      status: 'success',
      message: 'Booking cancelled successfully',
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET bookings by email
// @route   GET /api/bookings/search/email?email=user@example.com
// @access  Public
router.get('/search/email', (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({
        status: 'error',
        message: 'Email parameter is required'
      });
    }

    const userBookings = bookings.filter(b => 
      b.guestEmail.toLowerCase() === email.toLowerCase()
    );

    res.status(200).json({
      status: 'success',
      message: 'Bookings found by email',
      count: userBookings.length,
      data: userBookings
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

module.exports = router;
