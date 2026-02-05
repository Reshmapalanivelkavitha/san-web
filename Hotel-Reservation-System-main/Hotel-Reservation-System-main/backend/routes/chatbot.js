// Chatbot Routes
// ===============
// API endpoints for chatbot operations

const express = require('express');
const router = express.Router();

// Mock conversation history
let conversations = {};

// Issues database
const issuesDatabase = [
  {
    id: 1,
    issue: 'AC not working',
    solution: 'Technician will be sent immediately. Complimentary service call.',
    priority: 'High',
    resolutionTime: '1-2 hours',
    compensation: '20% discount on room charge',
    icon: '❄️'
  },
  {
    id: 2,
    issue: 'WiFi issue',
    solution: 'Our IT team will resolve connectivity issues. Restart router if needed.',
    priority: 'Medium',
    resolutionTime: '15-30 minutes',
    compensation: '10% discount on services',
    icon: '📡'
  },
  {
    id: 3,
    issue: 'Room cleaning',
    solution: 'Housekeeping will clean immediately.',
    priority: 'High',
    resolutionTime: '30 minutes',
    compensation: 'Complimentary beverages',
    icon: '🧹'
  },
  {
    id: 4,
    issue: 'Food delay',
    solution: 'Kitchen will prepare fresh meal. Complimentary meal + discount.',
    priority: 'High',
    resolutionTime: '20 minutes',
    compensation: '25% discount on food order',
    icon: '🍽️'
  },
  {
    id: 5,
    issue: 'Water leakage',
    solution: 'EMERGENCY: Call front desk immediately. Plumber on standby.',
    priority: 'Critical',
    resolutionTime: 'Immediate',
    compensation: '50% room discount + room change',
    icon: '💧'
  },
  {
    id: 6,
    issue: 'Medical help',
    solution: '24/7 Medical assistance available. Doctor can visit room.',
    priority: 'Critical',
    resolutionTime: 'Immediate',
    compensation: 'Complimentary medical consultation',
    icon: '🏥'
  }
];

// Hotels database
const hotelDatabase = [
  { id: 1, name: 'The Grand Palace', location: 'Mumbai', price: 18000, rating: 4.8 },
  { id: 2, name: 'Lakeside Retreat', location: 'Bangalore', price: 12000, rating: 4.5 },
  { id: 3, name: 'Beach Paradise', location: 'Goa', price: 15000, rating: 4.7 }
];

// Food preferences
const foodPreferences = [
  { type: 'Vegetarian', meals: ['Veg Thali', 'Paneer Tikka', 'Veg Biryani'] },
  { type: 'Non-Vegetarian', meals: ['Butter Chicken', 'Tandoori Chicken', 'Mutton Biryani'] },
  { type: 'Vegan', meals: ['Veggie Stir Fry', 'Tofu Curry', 'Vegan Biryani'] },
  { type: 'Seafood', meals: ['Grilled Fish', 'Prawn Curry', 'Fish Tandoori'] },
  { type: 'Continental', meals: ['Pasta', 'Steak', 'Pizza'] }
];

// POST send message to chatbot
// @route   POST /api/chatbot/message
// @access  Public
router.post('/message', (req, res) => {
  try {
    const { userId, message } = req.body;

    if (!userId || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'userId and message are required'
      });
    }

    // Get or create conversation
    if (!conversations[userId]) {
      conversations[userId] = [];
    }

    // Store user message
    conversations[userId].push({
      type: 'user',
      message,
      timestamp: new Date().toISOString()
    });

    // Generate bot response
    const botResponse = generateChatbotResponse(message);

    // Store bot message
    conversations[userId].push({
      type: 'bot',
      message: botResponse,
      timestamp: new Date().toISOString()
    });

    res.status(200).json({
      status: 'success',
      message: 'Message processed',
      data: {
        userMessage: message,
        botResponse: botResponse,
        conversationLength: conversations[userId].length
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// Function to generate chatbot response
function generateChatbotResponse(input) {
  const text = input.toLowerCase();

  // Room Issues - Specific answers only
  if (text.match(/ac.*not.*work|air.*condition.*not|cool|temperature/i)) {
    const issue = issuesDatabase[0];
    return `${issue.icon} AC Not Working:\n\nSolution: ${issue.solution}\n\nPriority: 🔴 ${issue.priority}\nResolution Time: ${issue.resolutionTime}\nCompensation: ${issue.compensation}\n\nCall Front Desk (Ext. 0) right away! 📞`;
  }

  if (text.match(/wifi|internet|connection|network|online/i)) {
    const issue = issuesDatabase[1];
    return `${issue.icon} WiFi Issue:\n\nSolution: ${issue.solution}\n\nPriority: 🟡 ${issue.priority}\nResolution Time: ${issue.resolutionTime}\nCompensation: ${issue.compensation}\n\nExtension 2 for IT Support 📞`;
  }

  if (text.match(/clean|cleaning|dirty|dust/i)) {
    const issue = issuesDatabase[2];
    return `${issue.icon} Room Cleaning:\n\nSolution: ${issue.solution}\n\nPriority: 🔴 ${issue.priority}\nResolution Time: ${issue.resolutionTime}\nCompensation: ${issue.compensation}\n\nCall Housekeeping (Ext. 3) 📞`;
  }

  if (text.match(/food.*delay|food.*late|meal.*late|wait.*food/i)) {
    const issue = issuesDatabase[3];
    return `${issue.icon} Food Delay:\n\nSolution: ${issue.solution}\n\nPriority: 🔴 ${issue.priority}\nResolution Time: ${issue.resolutionTime}\nCompensation: ${issue.compensation}\n\nCall Room Service (Ext. 4) 📞`;
  }

  if (text.match(/water.*leak|leak|flooding|water.*floor/i)) {
    const issue = issuesDatabase[4];
    return `${issue.icon} Water Leakage:\n\n⚠️ ${issue.solution}\n\nPriority: 🔴 CRITICAL\nResolution Time: ${issue.resolutionTime}\nCompensation: ${issue.compensation}\n\n🚨 CALL IMMEDIATELY (Ext. 0) 📞`;
  }

  if (text.match(/medical|doctor|health|emergency|ambulance|hospital|sick/i)) {
    const issue = issuesDatabase[5];
    return `${issue.icon} Medical Assistance:\n\nSolution: ${issue.solution}\n\nPriority: 🔴 CRITICAL\nResolution Time: ${issue.resolutionTime}\nCompensation: ${issue.compensation}\n\n24/7 Medical (Ext. 1) 📞`;
  }

  // Booking & Rooms
  if (text.match(/room.*type|type.*room|room.*option|available.*room/i)) {
    return '🛏️ Room Types Available:\n\n• Standard: ₹2,500/night\n• Deluxe: ₹5,000/night\n• Suite: ₹10,000/night\n• Penthouse: ₹18,000/night\n\nCall Ext. 5 to book now! 📞';
  }

  if (text.match(/how.*book|booking|reserve|book.*room/i)) {
    return '📋 How to Book:\n\n1. Click "Booking" on our website\n2. Select check-in & check-out dates\n3. Choose your room type\n4. Fill your details\n5. Make payment\n6. Receive confirmation\n\nNeed help? Call Ext. 5 📞';
  }

  if (text.match(/check.*in|check.*in.*time|arrival|time.*arrive/i)) {
    return '⏰ Check-In Information:\n\n✓ Check-in: 2:00 PM\n✓ Check-out: 11:00 AM\n✓ Early check-in: Available (subject to room availability)\n✓ Late check-out: 5:00 PM (₹500 extra)\n\nCall Ext. 0 to request early check-in 📞';
  }

  if (text.match(/payment|pay|card|cash|method/i)) {
    return '💳 Payment Methods:\n\n✓ Credit Card (Visa, MasterCard, Amex)\n✓ Debit Card\n✓ UPI (Google Pay, PhonePe, Paytm)\n✓ Net Banking\n✓ Wallet\n✓ Cash (at hotel)\n\nAll secure & encrypted 🔒';
  }

  // Hotels
  if (text.match(/hotel|property|location|where/i)) {
    return '🏨 Our Hotels:\n\n1. The Grand Palace - Mumbai (⭐ 4.8)\n   Price: ₹18,000/night\n\n2. Lakeside Retreat - Bangalore (⭐ 4.5)\n   Price: ₹12,000/night\n\n3. Beach Paradise - Goa (⭐ 4.7)\n   Price: ₹15,000/night\n\nCall Ext. 5 for more info 📞';
  }

  if (text.match(/amenities|facility|facilities|what.*have|pool|gym|restaurant/i)) {
    return '🎯 Amenities Available:\n\n✓ WiFi (24/7)\n✓ Swimming Pool\n✓ Fitness Center\n✓ Multi-cuisine Restaurant\n✓ Spa & Wellness\n✓ Business Center\n✓ Parking\n✓ Concierge\n\nMore? Call Ext. 0 📞';
  }

  // Food & Preferences
  if (text.match(/food|diet|veg|vegetarian|non.*veg|seafood|menu/i)) {
    return '🍽️ Food Preferences:\n\n1. Vegetarian\n2. Non-Vegetarian\n3. Vegan\n4. Seafood\n5. Continental\n\nTell us your preference for personalized menu! 🍲\nCall Room Service (Ext. 4) 📞';
  }

  // Support & Contact
  if (text.match(/contact|support|help|phone|call|reach|complaint/i)) {
    return '📞 Contact Us:\n\n🏨 Front Desk (Ext. 0)\n24/7 Medical (Ext. 1)\n📡 IT Support (Ext. 2)\n🧹 Housekeeping (Ext. 3)\n🍽️ Room Service (Ext. 4)\n📋 Reservations (Ext. 5)\n\nEmail: support@hotelease.com\n📱 +91 1800-123-4567';
  }

  // Cancellation & Policies
  if (text.match(/cancel|refund|policy|complaint/i)) {
    return '❌ Cancellation Policy:\n\n✓ Free cancellation up to 48 hours before check-in\n✓ 50% refund for 24-48 hours notice\n✓ No refund within 24 hours\n\nSpecial policies available for group bookings\n\nCall Ext. 5 for more details 📞';
  }

  // Discounts & Deals
  if (text.match(/discount|deal|offer|promo|coupon/i)) {
    return '💰 Special Offers:\n\n🎁 New Guest Discount: 15% off first booking\n👨‍👩‍👧‍👦 Family Package: 20% off for 3+ rooms\n📅 Extended Stay: 25% off for 7+ nights\n💼 Corporate Rate: 30% off bulk bookings\n\nCode: WELCOME15 (valid for 24 hours)\n\nCall Ext. 5 to apply coupon 📞';
  }

  // About Hotel
  if (text.match(/about|company|who.*are|history|mission|vision/i)) {
    return '🏢 About HotelEase:\n\n✓ Established: 2010\n✓ Properties: 15+ across India\n✓ Awards: Best Hotel Chain 2024\n✓ Guests Served: 100,000+\n✓ Rating: 4.6/5.0\n\nOur mission: Provide world-class hospitality at affordable prices!\n\n🌟 Join our loyalty program today!';
  }

  // Fallback responses
  const fallbacks = [
    '😊 I\'m here to help! You can ask me about:\n✓ Room bookings\n✓ Hotel amenities\n✓ Room issues\n✓ Food & dining\n✓ Contact info\n✓ Policies\n\nWhat can I help you with? 🤔',
    '💬 I didn\'t quite understand. Could you please be more specific? 🤔\n\nFor example:\n• "Book a room"\n• "AC not working"\n• "WiFi issue"\n• "Food options"\n\nHow can I assist? 📞',
    '🤖 Sorry, I\'m still learning! 😊\n\nTry asking about:\n✓ Hotels & rooms\n✓ Bookings\n✓ Room issues\n✓ Food\n✓ Contact info\n\nCall our team for complex queries (Ext. 0) 📞'
  ];

  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

// GET conversation history
// @route   GET /api/chatbot/history/:userId
// @access  Public
router.get('/history/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const history = conversations[userId] || [];

    res.status(200).json({
      status: 'success',
      message: 'Conversation history retrieved',
      data: history
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET issues database
// @route   GET /api/chatbot/issues
// @access  Public
router.get('/issues', (req, res) => {
  try {
    res.status(200).json({
      status: 'success',
      message: 'Issues database retrieved',
      data: issuesDatabase
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

module.exports = router;
