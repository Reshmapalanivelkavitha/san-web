// Hotels Routes
// ==============
// API endpoints for hotel operations

const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Mock hotel database (replace with MongoDB later)
let hotels = [
  {
    id: uuidv4(),
    name: 'The Grand Palace',
    location: 'Mumbai, India',
    rating: 4.8,
    price: 18000,
    currency: '₹',
    description: 'Luxury 5-star hotel in the heart of Mumbai',
    rooms: 150,
    amenities: ['WiFi', 'Pool', 'Gym', 'Spa', 'Restaurant'],
    image: 'hotel1.jpg'
  },
  {
    id: uuidv4(),
    name: 'Lakeside Retreat',
    location: 'Bangalore, India',
    rating: 4.5,
    price: 12000,
    currency: '₹',
    description: 'Beautiful lakeside resort with modern amenities',
    rooms: 120,
    amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Lake View'],
    image: 'hotel2.jpg'
  },
  {
    id: uuidv4(),
    name: 'Beach Paradise',
    location: 'Goa, India',
    rating: 4.7,
    price: 15000,
    currency: '₹',
    description: 'Beachfront resort with water sports',
    rooms: 100,
    amenities: ['WiFi', 'Pool', 'Beach Access', 'Gym', 'Water Sports'],
    image: 'hotel3.jpg'
  }
];

// GET all hotels
// @route   GET /api/hotels
// @access  Public
router.get('/', (req, res) => {
  try {
    res.status(200).json({
      status: 'success',
      message: 'Hotels retrieved successfully',
      count: hotels.length,
      data: hotels
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET single hotel
// @route   GET /api/hotels/:id
// @access  Public
router.get('/:id', (req, res) => {
  try {
    const hotel = hotels.find(h => h.id === req.params.id);
    
    if (!hotel) {
      return res.status(404).json({
        status: 'error',
        message: 'Hotel not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Hotel details retrieved',
      data: hotel
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET hotels by location
// @route   GET /api/hotels/search?location=Mumbai
// @access  Public
router.get('/search/location', (req, res) => {
  try {
    const { location } = req.query;
    
    if (!location) {
      return res.status(400).json({
        status: 'error',
        message: 'Location parameter is required'
      });
    }

    const filtered = hotels.filter(h => 
      h.location.toLowerCase().includes(location.toLowerCase())
    );

    res.status(200).json({
      status: 'success',
      message: 'Hotels found by location',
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

// GET hotels by price range
// @route   GET /api/hotels/search/price?min=5000&max=15000
// @access  Public
router.get('/search/price', (req, res) => {
  try {
    const { min, max } = req.query;

    const filtered = hotels.filter(h => {
      const price = h.price;
      const minPrice = min ? parseInt(min) : 0;
      const maxPrice = max ? parseInt(max) : Infinity;
      return price >= minPrice && price <= maxPrice;
    });

    res.status(200).json({
      status: 'success',
      message: 'Hotels found by price range',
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

// POST add new hotel (Admin only)
// @route   POST /api/hotels
// @access  Private
router.post('/', (req, res) => {
  try {
    const { name, location, price, description, rooms, amenities } = req.body;

    if (!name || !location || !price) {
      return res.status(400).json({
        status: 'error',
        message: 'Name, location, and price are required'
      });
    }

    const newHotel = {
      id: uuidv4(),
      name,
      location,
      price,
      description: description || '',
      rooms: rooms || 0,
      amenities: amenities || [],
      rating: 4.0,
      currency: '₹'
    };

    hotels.push(newHotel);

    res.status(201).json({
      status: 'success',
      message: 'Hotel added successfully',
      data: newHotel
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// PUT update hotel
// @route   PUT /api/hotels/:id
// @access  Private
router.put('/:id', (req, res) => {
  try {
    const hotel = hotels.find(h => h.id === req.params.id);

    if (!hotel) {
      return res.status(404).json({
        status: 'error',
        message: 'Hotel not found'
      });
    }

    const { name, location, price, description, rooms, amenities } = req.body;

    if (name) hotel.name = name;
    if (location) hotel.location = location;
    if (price) hotel.price = price;
    if (description) hotel.description = description;
    if (rooms) hotel.rooms = rooms;
    if (amenities) hotel.amenities = amenities;

    res.status(200).json({
      status: 'success',
      message: 'Hotel updated successfully',
      data: hotel
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// DELETE hotel
// @route   DELETE /api/hotels/:id
// @access  Private
router.delete('/:id', (req, res) => {
  try {
    const index = hotels.findIndex(h => h.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        status: 'error',
        message: 'Hotel not found'
      });
    }

    const deleted = hotels.splice(index, 1);

    res.status(200).json({
      status: 'success',
      message: 'Hotel deleted successfully',
      data: deleted[0]
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

module.exports = router;
