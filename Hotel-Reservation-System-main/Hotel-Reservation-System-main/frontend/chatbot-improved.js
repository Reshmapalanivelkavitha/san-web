// ============================================
// IMPROVED CHATBOT - Smart & Concise Responses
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

    // ========== BOOKING PROCESS ==========

    if (input.match(/how.*book|booking.*step|book.*room|reservation|how.*i.*book/i)) {
      return '📋 How to Book:\n\n1️⃣ Go to "Book" page\n2️⃣ Enter guest details\n3️⃣ Select dates\n4️⃣ Choose room type\n5️⃣ Add preferences\n6️⃣ Select payment\n7️⃣ Confirm!\n\nReady to book? 🎫';
    }

    // ========== CHECK-IN/CHECK-OUT ==========

    if (input.match(/check.?in|check.?out|timing|arrival.*time/i)) {
      return '⏰ Check-in & Check-out:\n\n✓ Check-in: 2:00 PM\n✓ Check-out: 11:00 AM\n\nEarly check-in & late check-out available (charges apply).\n\nWhat time do you plan to arrive? 🚗';
    }

    // ========== PAYMENT ==========

    if (input.match(/payment|pay|credit.*card|debit|upi|wallet|method/i)) {
      return '💳 Payment Methods:\n\n✓ Credit Cards\n✓ Debit Cards\n✓ UPI (PhonePe, Google Pay)\n✓ Net Banking\n✓ Digital Wallets\n✓ Pay at Hotel\n\nAll 100% secure & encrypted! 🔒';
    }

    // ========== FOOD & DIETARY ==========

    if (input.match(/food|menu|eat|meal|vegetarian|spicy|diet|preference/i)) {
      return '🍽️ Food & Dietary Options:\n\nWhat\'s your preference?\n\n• Low spice\n• Normal\n• Spicy\n• No spice\n• Low oil\n\nPrice: ₹100-300 per meal\nRoom Service: Ext. 7\n\nLet me know your preference! 🥘';
    }

    // ========== AMENITIES ==========

    if (input.match(/amenity|amenities|facility|service|available|offer/i)) {
      return '🎯 Our Amenities:\n\n✓ Free WiFi\n✓ Free Breakfast\n✓ Free Parking\n✓ Swimming Pool\n✓ Gym & Fitness\n✓ Restaurant & Bar\n✓ Spa & Wellness\n✓ Airport Shuttle\n✓ 24/7 Concierge\n✓ 24/7 Medical Support\n\nAnything specific? 🏨';
    }

    // ========== CANCELLATION ==========

    if (input.match(/cancel|cancellation|refund|refundable/i)) {
      return '❌ Cancellation Policy:\n\n• 48 hours before: FREE\n• 24-48 hours: 50% refund\n• Within 24 hours: No refund\n\nSpecial bookings may differ.\n\nNeed help? Contact support! 📞';
    }

    // ========== DISCOUNT & COMPENSATION ==========

    if (input.match(/discount|offer|compensation|complaint.*compensation|refund/i)) {
      return '💰 Discounts & Compensation:\n\n🔴 High Priority Issues:\n• AC: 20% discount\n• Water leak: 25% discount\n• Food delay: 25% + free meal\n• Medical: 30% + free meals\n\n🎁 Other Offers:\n• Early booking: 15% off\n• Group bookings: 20% off\n\nAny issues to report? 🤔';
    }

    // ========== CONTACT & SUPPORT ==========

    if (input.match(/contact|support|help|phone|email|call|reach|complaint|manager/i)) {
      return '📞 Contact & Support:\n\n📧 Email: support@hotelease.com\n📱 WhatsApp: +91 9876-543-210\n☎️ Phone: +91 1800-123-4567\n🚨 Emergency: Ext. 1 (24/7)\n\nHours: Mon-Fri, 9 AM - 6 PM IST\n\nHow can we help? 🤝';
    }

    // ========== HOTELS & SEARCH ==========

    if (input.match(/book.*now|hotel|search|find|browse|available/i)) {
      const topHotels = hotelDataset.slice(0, 3).map(h => 
        `• ${h.name} - ₹${h.price.toLocaleString('en-IN')}/night ⭐ ${h.rating}`
      ).join('\n');
      return '🔍 Featured Hotels:\n\n' + topHotels + '\n\nReady to book? Visit booking page! 🎫';
    }

    // ========== ABOUT ==========

    if (input.match(/about|who|hotelease|company|team/i)) {
      return '🏨 About HotelEase:\n\n✓ 15+ premium hotels\n✓ 100% secure transactions\n✓ Best price guarantee\n✓ 24/7 support\n✓ Smart issue resolution\n✓ Fair compensation system\n\nMaking bookings easy since 2025! 🚀';
    }

    // ========== FEATURES ==========

    if (input.match(/feature|what.*offer|website|app|capability/i)) {
      return '⭐ Our Features:\n\n🌐 Online Reservation\n📱 Contactless Check-in\n🔐 Secure Payments\n📧 Email Notifications\n💳 Multiple Payments\n🏥 24/7 Medical Support\n💰 Smart Compensation\n\nAnything specific? 🤔';
    }

    // ========== STATISTICS ==========

    if (input.match(/statistic|data|record|satisfaction|rating/i)) {
      return '📊 HotelEase Stats:\n\n🏨 Hotels: 15 premium properties\n👥 Support: 100+ customer records\n⭐ Avg Rating: 4.6/5.0\n🔧 Issue Types: 8 categories\n🍽️ Food: 5 preferences\n✅ Resolution: 95%+\n\nWe care about your experience! 💫';
    }

    // ========== LOCATION ==========

    if (input.match(/location|where|city|cities|destination|place/i)) {
      return '🗺️ Hotel Locations:\n\nWe have hotels in:\n📍 Delhi\n📍 Mumbai\n📍 Bangalore\n📍 Jaipur\n📍 Goa\n📍 Hyderabad\n📍 Kerala\n📍 And more!\n\nWhere would you like to go? 🧳';
    }

    // ========== GENERAL SUPPORT ==========

    if (input.match(/hi|hello|hey|thanks|thank.*you|ok|okay|sure|yes|no/i)) {
      const responses = [
        'How else can I help? 😊',
        'Anything else? 🤔',
        'What else do you need? 💭',
        'Is there anything else? ✨'
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }

    // ========== FALLBACK - FRIENDLY & HELPFUL ==========

    const fallbacks = [
      'I\'m not sure about that. 🤔\n\nTry asking:\n• Room issues\n• Booking help\n• Food options\n• Prices & rooms\n• Contact info',

      'Hmm, I need more details! 💭\n\nI can help with:\n• Room problems\n• Hotel search\n• Booking process\n• Discounts\n• Support',

      'That\'s a great question! 🤨\n\nI handle:\n• Room complaints\n• Booking info\n• Amenities\n• Pricing\n• Support\n\nAsk something specific! 😊',

      'Sorry, I didn\'t understand. 🙁\n\nCan you ask about:\n• AC, WiFi, or room issues?\n• How to book?\n• Prices?\n• Food?\n• Support?\n\nI\'m here to help! 🤝'
    ];

    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new HotelChatbot();
});
