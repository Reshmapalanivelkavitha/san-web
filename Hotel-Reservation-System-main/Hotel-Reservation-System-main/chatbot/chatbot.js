// ============================================
// HOTEL CHATBOT - Smart AI Assistant
// ============================================
// Frontend chatbot for hotel reservation system

const CHATBOT_CONFIG = {
  API_KEY: 'AIzaSyDxTUXXj27Gz2t3YY2mM9oazyM_wmc7DU8',
  API_ENDPOINT: 'http://localhost:5000/api/chatbot',
  MESSAGE_DELAY: 800,
  TYPING_INDICATOR_DURATION: 500
};

class HotelChatbot {
  constructor() {
    this.isOpen = false;
    this.messageHistory = [];
    this.isLoading = false;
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

    // Check if elements exist before binding
    if (!this.toggle || !this.container) {
      console.warn('Chatbot elements not found in DOM');
      return;
    }

    // Bind events
    this.toggle.addEventListener('click', () => this.toggleChat());
    this.closeBtn?.addEventListener('click', () => this.closeChat());
    this.sendBtn?.addEventListener('click', () => this.sendMessage());
    this.input?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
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
    this.input?.focus();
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
    if (!text || this.isLoading) return;

    // Add user message
    this.addMessage(text, 'user');
    this.input.value = '';

    // Show typing indicator
    this.showTypingIndicator();
    this.isLoading = true;

    // Get bot response
    setTimeout(() => {
      this.messagesDiv.lastChild?.remove(); // Remove typing indicator
      const response = this.generateResponse(text);
      this.addMessage(response, 'bot');
      this.isLoading = false;
    }, CHATBOT_CONFIG.MESSAGE_DELAY);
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

    this.messageHistory.push({ 
      text, 
      sender, 
      timestamp: new Date().toISOString() 
    });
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

    // Room Issues
    if (input.match(/ac.*not.*work|air.*condition.*not/i)) {
      return '❄️ AC Not Working:\n\nSolution: Technician will be sent immediately. Complimentary service call.\n\nPriority: 🔴 High\nResolution Time: 1-2 hours\nCompensation: 20% discount on room charge\n\nCall Front Desk (Ext. 0) right away! 📞';
    }

    if (input.match(/wifi.*issue|internet.*not.*work|connection.*problem/i)) {
      return '📡 WiFi Issue:\n\nSolution: Our IT team will resolve the connection. Temporary mobile hotspot provided.\n\nPriority: 🟡 Medium\nResolution Time: ~30 minutes\nCompensation: Free premium WiFi for stay\n\nCall IT Support (Ext. 5) immediately! 📞';
    }

    if (input.match(/room.*clean|clean.*room|housekeep/i)) {
      return '🧹 Room Cleaning Request:\n\nSolution: Housekeeping team will attend within 15 minutes.\n\nPriority: 🟡 Medium\nResponse Time: 15 minutes\n\nCall Housekeeping (Ext. 8) or use room service bell! 📞';
    }

    if (input.match(/water.*leak|leakage|water.*problem/i)) {
      return '💧 Water Leakage:\n\nSolution: Emergency maintenance team dispatched immediately.\n\nPriority: 🔴 CRITICAL\nResponse Time: URGENT (5-10 mins)\n\n⚠️ CALL FRONT DESK (Ext. 0) IMMEDIATELY! 📞';
    }

    // Booking & Reservations
    if (input.match(/how.*book|booking.*step|book.*room|reservation/i)) {
      return '📋 How to Book:\n\n1️⃣ Go to "Book" page\n2️⃣ Enter guest details\n3️⃣ Select check-in/check-out dates\n4️⃣ Choose room type\n5️⃣ Add special requests\n6️⃣ Select payment method\n7️⃣ Confirm booking!\n\nReady to book? 🎫';
    }

    // Room Types & Pricing
    if (input.match(/room.*type|types.*room|what.*room|room.*price|pricing/i)) {
      return '🏨 Room Types & Pricing:\n\n• Standard: ₹2,500/night\n• Deluxe: ₹4,000/night\n• Family: ₹5,000/night\n• Executive Suite: ₹6,500/night\n• Presidential: ₹12,000/night\n\nWhich room interests you? 🛏️';
    }

    // Payment
    if (input.match(/payment|pay|credit.*card|debit|upi|wallet|method/i)) {
      return '💳 Payment Methods:\n\n✓ Credit Cards (Visa, Mastercard, Amex)\n✓ Debit Cards\n✓ UPI (PhonePe, Google Pay, Paytm)\n✓ Net Banking\n✓ Digital Wallets\n✓ Pay at Hotel\n\nAll 100% secure & encrypted! 🔒';
    }

    // Food & Dietary
    if (input.match(/food|menu|eat|meal|vegetarian|spicy|diet|preference/i)) {
      return '🍽️ Food & Dietary Options:\n\nPreferences:\n• Low spice\n• Normal\n• Spicy\n• No spice (mild)\n• Low oil/fat\n• Vegan\n• Gluten-free\n\nPrice: ₹100-300 per meal\nRoom Service: Ext. 7\n\nLet me know! 🥘';
    }

    // Amenities
    if (input.match(/amenity|amenities|facility|service|available|offer/i)) {
      return '🎯 Our Amenities:\n\n✓ Free WiFi\n✓ Free Breakfast\n✓ Free Parking\n✓ Swimming Pool\n✓ Gym & Fitness Center\n✓ Multi-Cuisine Restaurant\n✓ Spa & Wellness\n✓ Airport Shuttle\n✓ 24/7 Concierge\n✓ 24/7 Medical Support\n\nAnything specific? 🏨';
    }

    // Check-in/Check-out
    if (input.match(/check.?in|check.?out|timing|arrival.*time/i)) {
      return '⏰ Check-in & Check-out:\n\n✓ Check-in: 2:00 PM onwards\n✓ Check-out: 11:00 AM\n\nEarly check-in & late check-out available (additional charges apply).\n\nWhat time do you plan to arrive? 🚗';
    }

    // Contact & Support
    if (input.match(/contact|support|help|phone|email|call|reach|complaint|manager/i)) {
      return '📞 Contact & Support:\n\n📧 Email: support@hotelease.com\n📱 WhatsApp: +91 9876-543-210\n☎️ Phone: +91 1800-123-4567\n🚨 Emergency: Ext. 1 (24/7)\n\nHours: 24/7 Support Available\n\nHow can we help? 🤝';
    }

    // About
    if (input.match(/about|who|hotelease|company|team/i)) {
      return '🏨 About HotelEase:\n\n✓ 15+ premium hotels across India\n✓ 100% secure transactions\n✓ Best price guarantee\n✓ 24/7 customer support\n✓ Smart issue resolution\n✓ Fair compensation system\n✓ Over 10,000+ satisfied customers\n\nMaking bookings easy since 2025! 🚀';
    }

    // Features
    if (input.match(/feature|what.*offer|website|app|capability/i)) {
      return '⭐ Our Features:\n\n🌐 Online Reservation System\n📱 Contactless Check-in\n🔐 Secure Payment Gateway\n📧 Real-time Notifications\n💳 Multiple Payment Options\n🏥 24/7 Medical Support\n💰 Smart Compensation System\n📊 Booking History & Analytics\n\nAnything specific? 🤔';
    }

    // Cancellation
    if (input.match(/cancel|cancellation|refund|refundable/i)) {
      return '❌ Cancellation Policy:\n\n• 48 hours before: FREE cancellation\n• 24-48 hours: 50% refund\n• Within 24 hours: No refund\n\n⚠️ Special bookings may have different policies.\n\nNeed to cancel? Contact support! 📞';
    }

    // Locations
    if (input.match(/location|where|city|cities|destination|place/i)) {
      return '🗺️ Hotel Locations:\n\nWe have hotels in:\n📍 Delhi (Capital Region)\n📍 Mumbai (Western Coast)\n📍 Bangalore (Tech Hub)\n📍 Jaipur (Pink City)\n📍 Goa (Beach Paradise)\n📍 Hyderabad (City of Pearls)\n📍 Kerala (God\'s Own Country)\n\nWhere would you like to go? 🧳';
    }

    // General greetings
    if (input.match(/^(hi|hello|hey|thanks|thank.*you|ok|okay|sure|yes|no|greetings)$/i)) {
      const responses = [
        'How else can I help you today? 😊',
        'Is there anything else I can assist with? 🤔',
        'What else would you like to know? 💭',
        'Anything else you need? ✨',
        'Happy to help! What else? 🤝'
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }

    // Fallback responses
    const fallbacks = [
      'I\'m not sure about that. 🤔\n\nI can help with:\n• Room issues & complaints\n• Booking information\n• Food & dietary options\n• Prices & room types\n• Contact info',

      'Hmm, I need more details! 💭\n\nTry asking about:\n• Room problems\n• How to book\n• Amenities\n• Discounts\n• Customer support',

      'That\'s a good question! 🤨\n\nI specialize in:\n• Room complaints & issues\n• Hotel search & booking\n• Pricing information\n• Food preferences\n• Customer support\n\nBe more specific! 😊',

      'Sorry, I didn\'t quite understand. 🙁\n\nCan you ask about:\n• Room issues (AC, WiFi, etc.)?\n• How to make a booking?\n• Room prices & types?\n• Food options?\n• Customer support?\n\nI\'m here to help! 🤝'
    ];

    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }
}

// Initialize chatbot when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new HotelChatbot();
  });
} else {
  new HotelChatbot();
}
