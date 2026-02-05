// HotelEase - Hotel Reservation System
const hotels = [
  {name: "Hotel Ashoka Residency", price: 2500, rating: 4.1, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500", amenities: ["Free WiFi", "Complimentary Breakfast", "Free Parking"], location: "Connaught Place, New Delhi", description: "Budget-friendly hotel in the heart of Delhi with clean rooms and friendly staff."},
  {name: "The Grand Maharaja", price: 4500, rating: 4.5, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500", amenities: ["Swimming Pool", "Gym", "Multi-Cuisine Restaurant", "Free WiFi"], location: "MG Road, Bangalore", description: "Modern hotel with excellent amenities in Bangalore's commercial hub."},
  {name: "Taj Heritage Palace", price: 8500, rating: 4.8, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500", amenities: ["Spa & Wellness", "Rooftop Pool", "Fine Dining", "24/7 Concierge"], location: "Marine Drive, Mumbai", description: "Luxury hotel with stunning sea views and world-class hospitality."},
  {name: "Royal Rajputana Resort", price: 12000, rating: 4.9, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500", amenities: ["Butler Service", "Private Pool", "Rajasthani Cuisine", "Heritage Tours"], location: "City Palace Area, Jaipur", description: "Experience royal Rajasthani hospitality in this magnificent heritage property."},
  {name: "Goa Beach Paradise", price: 6500, rating: 4.6, image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500", amenities: ["Beach Access", "Water Sports", "Seafood Restaurant", "Bar & Lounge"], location: "Calangute Beach, Goa", description: "Beachfront resort offering water sports and stunning sunset views."},
  {name: "Business Hub Inn", price: 3800, rating: 4.4, image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=500", amenities: ["Conference Rooms", "High-Speed WiFi", "Business Center", "Airport Shuttle"], location: "Cyber City, Gurugram", description: "Ideal for business travelers with modern meeting facilities and connectivity."},
  {name: "Hill Station Retreat", price: 5500, rating: 4.7, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500", amenities: ["Mountain View", "Bonfire", "Trekking Guide", "Organic Restaurant"], location: "Mall Road, Shimla", description: "Serene mountain resort with breathtaking Himalayan views and adventure activities."},
  {name: "Imperial Leela Palace", price: 18000, rating: 5.0, image: "https://images.unsplash.com/photo-1549294413-26f195200c16?w=500", amenities: ["Presidential Suite", "Private Butler", "Michelin Star Restaurant", "Helipad"], location: "Diplomatic Enclave, New Delhi", description: "Ultra-luxury five-star hotel offering unparalleled opulence and service."},
  {name: "Kerala Backwater Resort", price: 7500, rating: 4.8, image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500", amenities: ["Houseboat Experience", "Ayurvedic Spa", "Kerala Cuisine", "Yoga Classes"], location: "Alleppey Backwaters, Kerala", description: "Experience tranquil backwaters with traditional Kerala hospitality and cuisine."},
  {name: "Hyderabad Grand Heritage", price: 5200, rating: 4.5, image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=500", amenities: ["Biryani Restaurant", "Rooftop Cafe", "Cultural Shows", "Free WiFi"], location: "Banjara Hills, Hyderabad", description: "Modern hotel celebrating Hyderabadi culture with authentic cuisine and hospitality."},
  {name: "Lotus Garden Hotel", price: 3200, rating: 4.2, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500", amenities: ["Garden Restaurant", "Yoga Center", "Ayurvedic Treatments", "Free Parking"], location: "Koramangala, Bangalore", description: "Peaceful hotel with lush gardens perfect for relaxation and rejuvenation."},
  {name: "Varanasi Temple View", price: 4200, rating: 4.4, image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=500", amenities: ["Ganges View", "Temple Tours", "Vegetarian Restaurant", "Cultural Events"], location: "Assi Ghat, Varanasi", description: "Spiritual retreat with stunning views of the holy Ganges river and temples."},
  {name: "Agra Fort Heritage Hotel", price: 5800, rating: 4.6, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500", amenities: ["Taj Mahal View", "Mughlai Restaurant", "Heritage Walk", "Rooftop Dining"], location: "Taj Ganj, Agra", description: "Historic hotel offering magnificent views of the Taj Mahal and Mughal architecture."},
  {name: "Pondicherry French Villa", price: 6200, rating: 4.7, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500", amenities: ["French Cuisine", "Beach View", "Spa", "Bicycle Rental"], location: "White Town, Pondicherry", description: "Charming boutique hotel blending French colonial elegance with Indian warmth."},
  {name: "Udaipur Lake Palace View", price: 9500, rating: 4.9, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500", amenities: ["Lake View", "Royal Dining", "Boat Rides", "Cultural Programs"], location: "Lake Pichola, Udaipur", description: "Romantic lakeside hotel with stunning palace views and royal Rajasthani ambiance."}
];

const createHotelCard = h => `
  <div class="hotel-card">
    <div class="hotel-image">
      <img src="${h.image}" alt="${h.name}">
      <div class="hotel-rating"><i class="fas fa-star"></i> ${h.rating}</div>
    </div>
    <div class="hotel-content">
      <h4>${h.name}</h4>
      <p class="hotel-location"><i class="fas fa-map-marker-alt"></i> ${h.location}</p>
      <p class="hotel-description">${h.description}</p>
      <div class="hotel-amenities">${h.amenities.map(a => `<span class="amenity-tag"><i class="fas fa-check"></i> ${a}</span>`).join('')}</div>
      <div class="hotel-footer">
        <div class="hotel-price">
          <span class="price-label">Per Night</span>
          <span class="price-value">₹${h.price.toLocaleString('en-IN')}</span>
        </div>
        <button class="btn btn-primary btn-book" onclick="alert('🎉 Booking ${h.name}!\\n\\nPrice: ₹${h.price.toLocaleString('en-IN')} per night\\n\\nYou will be redirected to the secure payment page.')">
          <i class="fas fa-calendar-check"></i> Book Now
        </button>
      </div>
    </div>
  </div>
`;

const handleFormSubmit = (formId, message, delay = 1500) => {
  const form = document.getElementById(formId);
  if (!form) return;
  
  form.addEventListener("submit", e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;
    
    setTimeout(() => {
      if (formId === "bookingForm") {
        const container = document.getElementById("hotelCards");
        const section = document.getElementById("hotelSuggestions");
        if (container && section) {
          container.innerHTML = hotels.map(createHotelCard).join('');
          section.style.display = 'block';
          setTimeout(() => section.scrollIntoView({behavior: 'smooth'}), 100);
        }
      } else {
        alert(message);
        form.reset();
      }
      btn.innerHTML = '<i class="fas fa-check"></i> Done!';
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
      }, 1000);
    }, delay);
  });
};

handleFormSubmit("bookingForm", "✅ Hotels found!");
handleFormSubmit("contactForm", "✅ Thank you! We'll get back to you within 24 hours.");

// Set minimum date to today
document.querySelectorAll('input[type="date"]').forEach(i => i.setAttribute('min', new Date().toISOString().split('T')[0]));

// Smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const target = document.querySelector(a.getAttribute('href'));
  if (target) target.scrollIntoView({behavior: 'smooth'});
}));

// Set active navigation link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});

// Animate elements on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, {threshold: 0.1, rootMargin: '0px 0px -50px 0px'});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card, .info-card, .stat-item, .mv-card, .achievement-item').forEach(el => {
    el.style.cssText = 'opacity:0; transform:translateY(20px); transition:opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});

console.log('%c🏨 HotelEase ', 'background: linear-gradient(135deg, #00adb5, #08d9d6); color: white; padding: 10px 20px; font-size: 20px; font-weight: bold; border-radius: 5px;');
console.log('%cDeveloped by Code Alchemists Team', 'color: #08d9d6; font-size: 14px; font-style: italic;');

// ============================================
// CHATBOT SYSTEM - Rule-Based AI Assistant
// ============================================

class HotelChatbot {
  constructor() {
    this.isOpen = false;
    this.messageHistory = [];
    this.init();
  }

  init() {
    // Get DOM elements
    this.toggle = document.getElementById('chatbot-toggle');
    this.container = document.getElementById('chatbot-container');
    this.closeBtn = document.getElementById('chatbot-close');
    this.messagesDiv = document.getElementById('chatbot-messages');
    this.input = document.getElementById('chatbot-input');
    this.sendBtn = document.getElementById('chatbot-send');

    // Bind events
    this.toggle.addEventListener('click', () => this.toggleChat());
    this.closeBtn.addEventListener('click', () => this.closeChat());
    this.sendBtn.addEventListener('click', () => this.sendMessage());
    this.input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.sendMessage();
    });

    // Show greeting on first load
    setTimeout(() => this.showGreeting(), 500);
  }

  toggleChat() {
    this.isOpen ? this.closeChat() : this.openChat();
  }

  openChat() {
    this.isOpen = true;
    this.container.classList.add('active');
    this.toggle.classList.add('active');
    this.input.focus();
  }

  closeChat() {
    this.isOpen = false;
    this.container.classList.remove('active');
    this.toggle.classList.remove('active');
  }

  showGreeting() {
    const hour = new Date().getHours();
    let greeting = 'Hello! 👋 Welcome to HotelEase';

    if (hour < 12) greeting = 'Good Morning! ☀️ Welcome to HotelEase';
    else if (hour < 18) greeting = 'Good Afternoon! 🌤️ Welcome to HotelEase';
    else greeting = 'Good Evening! 🌙 Welcome to HotelEase';

    this.addMessage(greeting + '\n\nHow can I help you today?', 'bot');
  }

  sendMessage() {
    const text = this.input.value.trim();
    if (!text) return;

    // Add user message
    this.addMessage(text, 'user');
    this.input.value = '';

    // Show typing indicator
    this.showTypingIndicator();

    // Get bot response
    setTimeout(() => {
      this.messagesDiv.lastChild?.remove(); // Remove typing indicator
      const response = this.generateResponse(text);
      this.addMessage(response, 'bot');
    }, 800);
  }

  addMessage(text, sender) {
    const messageEl = document.createElement('div');
    messageEl.className = `chatbot-message ${sender}`;

    const contentEl = document.createElement('div');
    contentEl.className = 'chatbot-message-content';
    contentEl.textContent = text;

    messageEl.appendChild(contentEl);
    this.messagesDiv.appendChild(messageEl);

    // Auto-scroll to bottom
    this.messagesDiv.scrollTop = this.messagesDiv.scrollHeight;

    this.messageHistory.push({ text, sender, timestamp: new Date() });
  }

  showTypingIndicator() {
    const messageEl = document.createElement('div');
    messageEl.className = 'chatbot-message bot';

    const indicatorEl = document.createElement('div');
    indicatorEl.className = 'typing-indicator';
    indicatorEl.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';

    messageEl.appendChild(indicatorEl);
    this.messagesDiv.appendChild(messageEl);
    this.messagesDiv.scrollTop = this.messagesDiv.scrollHeight;
  }

  generateResponse(userInput) {
    const input = userInput.toLowerCase().trim();

    // ========== ROOM ISSUES - SINGLE SPECIFIC ANSWER ==========
    
    if (input.match(/ac.*not.*work|air.*condition.*not/i)) {
      return '❄️ AC Not Working:\n\nSolution: Technician will be sent immediately. Complimentary service call.\n\nPriority: 🔴 High\nResolution Time: 1-2 hours\nCompensation: 20% discount on room charge\n\nCall Front Desk (Ext. 0) right away! 📞';
    }

    if (input.match(/wifi.*issue|internet.*not.*work|connection.*problem/i)) {
      return '📡 WiFi Issue:\n\nSolution: Our IT team will resolve the connection. Temporary mobile hotspot provided.\n\nPriority: 🟡 Medium\nResolution Time: ~30 minutes\nCompensation: Free premium WiFi for stay\n\nCall IT Support (Ext. 5) immediately! 📞';
    }

    if (input.match(/room.*clean|clean.*room|housekeep/i)) {
      return '🧹 Room Cleaning Request:\n\nSolution: Housekeeping team will attend within 15 minutes.\n\nPriority: 🟡 Medium\nResponse Time: 15 minutes\nCompensation: 15% discount if delayed\n\nCall Housekeeping (Ext. 8) or use room service bell! 📞';
    }

    if (input.match(/tv.*not.*work|television.*broken/i)) {
      return '📺 TV Not Working:\n\nSolution: Technical support will troubleshoot or provide alternative room.\n\nPriority: 🟢 Low\nResolution Time: 30-45 minutes\nNo compensation (non-critical issue)\n\nCall Front Desk (Ext. 0) for assistance! 📞';
    }

    if (input.match(/water.*leak|leakage|water.*problem/i)) {
      return '💧 Water Leakage:\n\nSolution: Emergency maintenance team dispatched immediately.\n\nPriority: 🔴 High\nResponse Time: URGENT (5-10 mins)\nCompensation: 25% discount + room upgrade if needed\n\n⚠️ CALL FRONT DESK (Ext. 0) IMMEDIATELY! 📞';
    }

    if (input.match(/medical|doctor|sick|health|emergency/i)) {
      return '🏥 Medical Help:\n\nSolution: 24/7 medical assistance available. Doctor can visit room.\n\nPriority: 🔴 High\nResponse Time: 15-30 minutes\nCompensation: 30% discount + complimentary meals during recovery\n\n📍 Pharmacy: Ground Floor\n☎️ EMERGENCY: Ext. 1 (24/7)';
    }

    if (input.match(/food.*delay|delayed.*meal|food.*late/i)) {
      return '🍽️ Food Delay:\n\nSolution: Complimentary meal + 25% discount on food bill.\n\nPriority: 🔴 High\nCompensation: FREE meal + 25% discount\n\nCall Room Service (Ext. 7) to report! 📞\n\n✅ Compensation applied automatically to your bill.';
    }

    if (input.match(/noise|noise.*complaint|loud|sound|disturb/i)) {
      return '🔊 Noise Complaint:\n\nSolution: Room relocation offered or noise reduction measures applied.\n\nPriority: 🟡 Medium\nCompensation: 15-20% discount or room upgrade\n\nCall Front Desk (Ext. 0) for immediate assistance! 📞';
    }

    if (input.match(/issue|problem|complaint|broken|damage|not.*work|malfunction/i)) {
      return '⚠️ Room Issue Reported:\n\nWhat\'s the problem? Please be specific:\n• AC issues\n• WiFi problems\n• TV not working\n• Water leakage\n• Room cleaning\n• Noise complaint\n• Other issues\n\nTell me more and I\'ll help! 🛠️';
    }

    // ========== ROOM TYPES & PRICING ==========

    if (input.match(/room.*type|types.*room|what.*room|room.*price|pricing/i)) {
      return '🏨 Room Types & Pricing:\n\n• Standard: ₹2,500/night\n• Deluxe: ₹4,000/night\n• Family: ₹5,000/night\n• Executive Suite: ₹6,500/night\n• Presidential: ₹12,000/night\n\nWhich room interests you? 🛏️';
    }

    // Booking Process
    if (input.match(/how to book|booking step|book a room|reservation process|how do i book/i)) {
      return '📋 Booking Steps:\n\n' +
        '1️⃣ Go to "Book" page\n' +
        '2️⃣ Enter guest details (name, email, phone)\n' +
        '3️⃣ Select check-in & check-out dates\n' +
        '4️⃣ Choose room type & preferences\n' +
        '5️⃣ Add special services (WiFi, parking, etc.)\n' +
        '6️⃣ Select payment method\n' +
        '7️⃣ Confirm & pay\n\n' +
        'Ready to book? Visit our booking page! 🎫';
    }

    // Check-in/Check-out
    if (input.match(/check.?in|check.?out|timing|time/i)) {
      return '⏰ Check-in & Check-out:\n\n' +
        'Standard timing:\n' +
        '• Check-in: 2:00 PM\n' +
        '• Check-out: 11:00 AM\n\n' +
        'Early check-in & late check-out available (charges apply)\n\n' +
        'Estimated arrival time can be specified during booking.';
    }

    // Payment Methods
    if (input.match(/payment|pay|credit card|debit card|upi|wallet|method/i)) {
      return '💳 Payment Methods:\n\n' +
        'We accept:\n' +
        '✓ Credit Cards (Visa, Mastercard, Amex)\n' +
        '✓ Debit Cards\n' +
        '✓ UPI (PhonePe, Google Pay, Paytm)\n' +
        '✓ Net Banking\n' +
        '✓ Digital Wallets\n' +
        '✓ Pay at Hotel\n\n' +
        'All payments are 100% secure & encrypted! 🔒';
    }

    // ========== CUSTOMER SUPPORT QUERIES ==========

    // AC/Cooling Issues - SPECIFIC (must check first, before generic issue)
    if (input.match(/ac|air condition|cooling|cold|temperature|heat/i)) {
      return '❄️ AC & Cooling Issues:\n\n' +
        'If AC not working:\n' +
        '✓ Call front desk (Extension 0)\n' +
        '✓ Technician will visit within 15 mins\n' +
        '✓ Free service call + complimentary room upgrade if needed\n' +
        '✓ Estimated resolution: 1-2 hours\n\n' +
        '💰 Compensation: 20% discount on room charge';
    }

    // WiFi Issues
    if (input.match(/wifi|internet|connection|network|broadband/i)) {
      return '📡 WiFi & Internet Support:\n\n' +
        'If WiFi not working:\n' +
        '✓ Call IT Support (Ext. 5)\n' +
        '✓ Remote troubleshooting available\n' +
        '✓ Temporary mobile hotspot provided\n' +
        '✓ Resolution time: ~30 mins\n\n' +
        '💰 Compensation: Free premium WiFi for stay';
    }

    // TV Issues - SPECIFIC
    if (input.match(/tv|television|screen|display/i)) {
      return '📺 TV & Entertainment Support:\n\n' +
        'If TV not working:\n' +
        '✓ Call front desk (Extension 0)\n' +
        '✓ Technical support will troubleshoot\n' +
        '✓ Alternative room offered if needed\n' +
        '✓ Resolution time: ~30-45 mins\n\n' +
        '💰 Compensation: 10% discount';
    }

    // Water Leakage - SPECIFIC (check before generic problem)
    if (input.match(/water|leak|leakage|flood|dripping|wet/i)) {
      return '💧 Water & Leakage Emergency:\n\n' +
        'If water leaking:\n' +
        '✓ Emergency maintenance dispatched IMMEDIATELY\n' +
        '✓ Call front desk (Ext. 0) - Priority!\n' +
        '✓ Room relocation offered\n' +
        '✓ Response time: < 5 mins\n\n' +
        '💰 Compensation: Full refund + 40% discount on future stay\n' +
        '🚨 This is URGENT - we handle immediately!';
    }

    // Noise/Sound Complaint - SPECIFIC
    if (input.match(/noise|sound|loud|quiet|disturb|disturbance/i)) {
      return '🔊 Noise & Sound Complaints:\n\n' +
        'If too much noise:\n' +
        '✓ Call front desk (Extension 0)\n' +
        '✓ Room relocation offered immediately\n' +
        '✓ Noise reduction measures applied\n' +
        '✓ Resolution time: ~15-30 mins\n\n' +
        '💰 Compensation: 15% discount + room upgrade';
    }

    // Food & Nutrition Queries
    if (input.match(/food|menu|eat|meal|dish|cuisine|vegetarian|spicy|diet/i)) {
      const preferences = Object.keys(foodMenuDatabase);
      let response = '🍽️ Food & Nutrition Services:\n\n';
      response += 'Available preferences:\n';
      preferences.forEach(pref => {
        response += `• ${pref}: ${foodMenuDatabase[pref].slice(0, 3).join(', ')}...\n`;
      });
      response += '\n24-hour room service available!\n' +
        '💳 Pricing: ₹100-₹300 per meal\n' +
        '📞 Call room service (Ext. 7)';
      return response;
    }

    // Medical Issues
    if (input.match(/medical|doctor|health|sick|medicine|emergency|ambulance/i)) {
      return '🏥 Medical Assistance:\n\n' +
        'We provide 24/7 medical support:\n' +
        '✓ In-room doctor consultation available\n' +
        '✓ Ambulance service on standby\n' +
        '✓ Pharmacy located on ground floor\n' +
        '✓ First aid kit in every room\n\n' +
        '📞 Emergency: Ext. 1 (24/7)\n' +
        '💰 Compensation: 30% discount + free meals during recovery';
    }

    // Housekeeping & Cleaning
    if (input.match(/clean|housekeep|room service|towel|pillow|linen|bed sheet/i)) {
      return '🧹 Housekeeping Services:\n\n' +
        '✓ Daily room cleaning (10 AM - 5 PM)\n' +
        '✓ Extra towels: Call Ext. 8\n' +
        '✓ Bed sheet change available\n' +
        '✓ Urgent cleaning: 15-min response\n\n' +
        'Do not disturb sign available\n' +
        '💰 Compensation for delays: 15% discount';
    }

    // Generic Issue/Problem - Ask WHICH SPECIFIC ISSUE (if user doesn't mention specific one)
    if (input.match(/issue|problem|complaint|broken|damage|not work|malfunction|help me/i)) {
      return '🔧 What issue are you facing?\n\n' +
        'Please tell me specifically:\n' +
        '❄️ AC not working?\n' +
        '📡 WiFi problem?\n' +
        '📺 TV not working?\n' +
        '💧 Water leakage?\n' +
        '🔊 Noise complaint?\n' +
        '🧹 Cleaning needed?\n' +
        '🍽️ Food issue?\n' +
        '🏥 Medical help?\n\n' +
        'Tell me specifically and I\'ll help! 😊';
    }

    // ========== CUSTOMER SUPPORT DATA QUERIES ==========

    // Support Ticket Status
    if (input.match(/ticket|status|resolution|track|support|complaint status/i)) {
      const ticketInfo = supportTicketsDatabase.slice(0, 3).map(t => 
        `• ${t.id} (${t.category}): ${t.resolution} - ${t.duration}`
      ).join('\n');
      return '🎫 Support Ticket Tracking:\n\n' +
        'Recent support resolutions:\n' + ticketInfo + '\n\n' +
        'To track your ticket:\n' +
        '📧 support@hotelease.com\n' +
        '📞 +91 1800-123-4567\n' +
        '🆔 Provide your ticket ID';
    }

    // Discount & Offers
    if (input.match(/discount|offer|coupon|deal|complaint compensation|refund/i)) {
      return '🎁 Discounts & Offers:\n\n' +
        'Available compensation:\n' +
        '• Maintenance issues: 15-20% discount\n' +
        '• Food delays: 25% + free meal\n' +
        '• Medical issues: 30% + free meals\n' +
        '• Service complaints: 10-20% discount\n\n' +
        '✨ Book early & save 15%\n' +
        '👥 Group bookings: 20% discount\n' +
        '🎂 Birthday specials available\n\n' +
        'Subscribe to newsletter for exclusive deals! 📬';
    }

    // Contact & Support
    if (input.match(/contact|support|help|phone|email|call|reach/i)) {
      return '📞 Contact & Support:\n\n' +
        'Multi-channel support:\n' +
        '📧 Email: support@hotelease.com\n' +
        '📱 WhatsApp: +91 9876-543-210\n' +
        '📞 Phone: +91 1800-123-4567\n' +
        '⏱️ Hours: Mon-Fri, 9 AM - 6 PM IST\n' +
        '🚨 Emergency: 24/7 available\n' +
        '💬 Live Chat: Available 24/7\n\n' +
        'We\'re always ready to help! 🤝';
    }

    // ========== GENERAL INFO QUERIES ==========

    // Amenities & Services
    if (input.match(/amenity|amenities|service|facility|facilities/i)) {
      return '� Popular Amenities:\n\n' +
        '✓ Free WiFi\n' +
        '✓ Complimentary Breakfast\n' +
        '✓ Free Parking\n' +
        '✓ Swimming Pool\n' +
        '✓ Gym & Fitness Center\n' +
        '✓ Restaurant & Bar\n' +
        '✓ Spa & Wellness\n' +
        '✓ Airport Shuttle\n' +
        '✓ 24/7 Concierge\n' +
        '✓ 24/7 Medical Support\n\n' +
        'Add services during booking! 🛎️';
    }

    // Cancellation
    if (input.match(/cancel|cancellation|refund|refundable/i)) {
      return '❌ Cancellation Policy:\n\n' +
        '• Free cancellation up to 48 hours before check-in\n' +
        '• 50% refund 24-48 hours before check-in\n' +
        '• No refund within 24 hours\n\n' +
        'Special event bookings may have different terms.\n\n' +
        'Contact support for clarification! 📞';
    }

    // Booking confirmation
    if (input.match(/confirmation|confirm booking|email confirm|receipt/i)) {
      return '✅ Booking Confirmation:\n\n' +
        'You\'ll receive:\n' +
        '📧 Email confirmation\n' +
        '📱 SMS with booking details\n' +
        '🎫 Booking reference number\n' +
        '📋 Hotel contact information\n' +
        '🏥 Emergency contact details\n' +
        '💬 Support ticket number\n\n' +
        'Keep these for your records! �';
    }

    // Features
    if (input.match(/feature|what.*offer|website|app/i)) {
      return '⭐ HotelEase Advanced Features:\n\n' +
        '🌐 Online Reservation System\n' +
        '📱 Contactless Check-in/out\n' +
        '🔐 Secure Payment Gateway\n' +
        '🧾 Automated Billing\n' +
        '📧 Email Notifications\n' +
        '⏰ Real-time Availability\n' +
        '💳 Multiple Payment Options\n' +
        '🏥 24/7 Medical Support\n' +
        '📞 Priority Support\n' +
        '💰 Smart Compensation System\n\n' +
        'Explore more on Features page! ✨';
    }

    // Book Now
    if (input.match(/book now|start booking|let.*book|ready.*book|search hotel/i)) {
      const topHotels = hotelDataset.slice(0, 3).map(h => 
        `• ${h.name} - ₹${h.price.toLocaleString('en-IN')}/night ⭐ ${h.rating}`
      ).join('\n');
      return '🎫 Ready to Book!\n\n' +
        'Top Hotels:\n' + topHotels + '\n\n' +
        'Visit booking page to:\n' +
        '✓ Browse all ' + hotelDataset.length + ' hotels\n' +
        '✓ Check real-time availability\n' +
        '✓ Compare prices & amenities\n' +
        '✓ Complete your reservation\n\n' +
        'Let\'s find you the perfect room! 🏨';
    }

    // Hotel Search/Browse
    if (input.match(/hotel|search|find|browse|available|list/i)) {
      const randomHotels = hotelDataset.sort(() => 0.5 - Math.random()).slice(0, 3);
      const hotelList = randomHotels.map(h => 
        `🏨 ${h.name}\n   📍 ${h.location}\n   💰 ₹${h.price.toLocaleString('en-IN')}/night ⭐ ${h.rating}\n`
      ).join('\n');
      return '� Featured Hotels:\n\n' + hotelList +
        'Ready to book? Visit our booking page! 🎫';
    }

    // Location/Cities
    if (input.match(/location|where|city|cities|hotel.*where|destination/i)) {
      const cities = [...new Set(hotelDataset.map(h => h.location.split(',')[1].trim()))];
      return '�️ Hotel Locations:\n\n' +
        'We operate in:\n' + cities.slice(0, 8).map(c => `📍 ${c}`).join('\n') + '\n\n' +
        'Choose your destination during booking! 🧳';
    }

    // About HotelEase
    if (input.match(/about|who|hotelease|company|vision|mission/i)) {
      return '🏨 About HotelEase:\n\n' +
        'We\'re a digital hotel reservation platform connecting you with premium hotels.\n\n' +
        '✓ ' + hotelDataset.length + '+ partner hotels across India\n' +
        '✓ 100% secure transactions\n' +
        '✓ Best price guarantee\n' +
        '✓ 24/7 customer support\n' +
        '✓ Smart customer issue resolution\n' +
        '✓ Advanced complaint compensation system\n\n' +
        'Making bookings easy since 2025! 🚀';
    }

    // Statistics
    if (input.match(/statistic|data|record|customer|satisfaction|rating/i)) {
      return '📊 HotelEase Statistics:\n\n' +
        '🏨 Hotels: ' + hotelDataset.length + ' premium properties\n' +
        '👥 Support Records: ' + customerSupportDataset.length + '+ customer interactions\n' +
        '⭐ Avg Rating: 4.6/5.0\n' +
        '📋 Issue Types: ' + issuesDatabase.length + ' different support categories\n' +
        '🍽️ Food Options: ' + Object.keys(foodMenuDatabase).length + ' dietary preferences\n' +
        '✅ Resolution Rate: 95%+\n\n' +
        'We\'re committed to excellence! 🎯';
    }

    // Fallback responses for unknown questions
    const fallbacks = [
      'I\'m not sure about that. Can you rephrase? Or try asking about:\n\n' +
      '• Room types & prices\n' +
      '• How to book\n' +
      '• Room issues/complaints\n' +
      '• Food preferences\n' +
      '• Medical support\n' +
      '• Discounts & offers',

      'Great question! 🤔 I can help with:\n\n' +
      '• Booking & reservations\n' +
      '• Hotel information\n' +
      '• Customer support issues\n' +
      '• Medical & emergency services\n' +
      '• Food & dietary preferences\n\n' +
      'Or contact support for more! 📞',

      'Hmm, I might not know the answer to that one! 😅\n\n' +
      'I\'m trained to help with:\n' +
      '• Hotel bookings & pricing\n' +
      '• Room maintenance issues\n' +
      '• Food services\n' +
      '• Support & complaints\n' +
      '• Discounts & compensation\n\n' +
      'Contact our team for other queries! 🎧',

      'That\'s an interesting question! 💭\n\n' +
      'I can assist with hotel & customer support queries. For specialized info:\n\n' +
      '📧 support@hotelease.com\n' +
      '📞 +91 1800-123-4567\n' +
      '💬 Live chat (24/7)'
    ];

    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new HotelChatbot();
});
