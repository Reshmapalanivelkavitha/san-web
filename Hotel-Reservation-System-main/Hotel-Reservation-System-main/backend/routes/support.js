// Support Routes
// ===============
// API endpoints for customer support tickets

const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Mock support tickets database
let supportTickets = [];

// POST create support ticket
// @route   POST /api/support/tickets
// @access  Public
router.post('/tickets', (req, res) => {
  try {
    const { guestEmail, guestName, issueType, description, priority, roomNumber } = req.body;

    if (!guestEmail || !guestName || !issueType || !description) {
      return res.status(400).json({
        status: 'error',
        message: 'Required fields: guestEmail, guestName, issueType, description'
      });
    }

    const newTicket = {
      id: uuidv4(),
      ticketNumber: `SUP-${Date.now()}`,
      guestEmail,
      guestName,
      issueType,
      description,
      priority: priority || 'medium',
      roomNumber: roomNumber || '',
      status: 'open', // open, in-progress, resolved, closed
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      notes: [],
      resolvedAt: null
    };

    supportTickets.push(newTicket);

    res.status(201).json({
      status: 'success',
      message: 'Support ticket created successfully',
      data: newTicket
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET all support tickets
// @route   GET /api/support/tickets
// @access  Private
router.get('/tickets', (req, res) => {
  try {
    const { status, priority } = req.query;
    let filtered = supportTickets;

    if (status) {
      filtered = filtered.filter(t => t.status === status);
    }
    if (priority) {
      filtered = filtered.filter(t => t.priority === priority);
    }

    res.status(200).json({
      status: 'success',
      message: 'Support tickets retrieved',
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

// GET single support ticket
// @route   GET /api/support/tickets/:id
// @access  Public
router.get('/tickets/:id', (req, res) => {
  try {
    const ticket = supportTickets.find(t => t.id === req.params.id);

    if (!ticket) {
      return res.status(404).json({
        status: 'error',
        message: 'Support ticket not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Support ticket retrieved',
      data: ticket
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// PUT update support ticket
// @route   PUT /api/support/tickets/:id
// @access  Private
router.put('/tickets/:id', (req, res) => {
  try {
    const ticket = supportTickets.find(t => t.id === req.params.id);

    if (!ticket) {
      return res.status(404).json({
        status: 'error',
        message: 'Support ticket not found'
      });
    }

    const { status, priority, note } = req.body;

    if (status && ['open', 'in-progress', 'resolved', 'closed'].includes(status)) {
      ticket.status = status;
      if (status === 'resolved') {
        ticket.resolvedAt = new Date().toISOString();
      }
    }
    if (priority) ticket.priority = priority;
    if (note) {
      ticket.notes.push({
        text: note,
        timestamp: new Date().toISOString()
      });
    }

    ticket.updatedAt = new Date().toISOString();

    res.status(200).json({
      status: 'success',
      message: 'Support ticket updated',
      data: ticket
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET tickets by email
// @route   GET /api/support/tickets/search/email?email=user@example.com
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

    const userTickets = supportTickets.filter(t => 
      t.guestEmail.toLowerCase() === email.toLowerCase()
    );

    res.status(200).json({
      status: 'success',
      message: 'Support tickets found',
      count: userTickets.length,
      data: userTickets
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET support statistics
// @route   GET /api/support/stats
// @access  Private
router.get('/stats', (req, res) => {
  try {
    const stats = {
      totalTickets: supportTickets.length,
      openTickets: supportTickets.filter(t => t.status === 'open').length,
      inProgressTickets: supportTickets.filter(t => t.status === 'in-progress').length,
      resolvedTickets: supportTickets.filter(t => t.status === 'resolved').length,
      closedTickets: supportTickets.filter(t => t.status === 'closed').length,
      criticalTickets: supportTickets.filter(t => t.priority === 'critical').length,
      averageResolutionTime: calculateAverageResolutionTime()
    };

    res.status(200).json({
      status: 'success',
      message: 'Support statistics retrieved',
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
function calculateAverageResolutionTime() {
  const resolved = supportTickets.filter(t => t.resolvedAt);
  if (resolved.length === 0) return 0;

  const totalTime = resolved.reduce((acc, ticket) => {
    const createdTime = new Date(ticket.createdAt).getTime();
    const resolvedTime = new Date(ticket.resolvedAt).getTime();
    return acc + (resolvedTime - createdTime);
  }, 0);

  const averageMs = totalTime / resolved.length;
  const averageHours = (averageMs / (1000 * 60 * 60)).toFixed(2);
  return averageHours;
}

module.exports = router;
