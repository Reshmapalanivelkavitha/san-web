"""
Hotel Reservation System - Python Chatbot
==========================================
AI-powered chatbot for hotel customer support and bookings
"""

import os
import json
from datetime import datetime
from typing import Optional

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    print("Warning: python-dotenv not installed. Using environment variables as-is.")


class ChatbotConfig:
    """Configuration class for chatbot settings"""
    
    # API Keys and Endpoints
    API_KEY = os.getenv('CHATBOT_API_KEY', 'YOUR_API_KEY_HERE')
    BACKEND_URL = os.getenv('BACKEND_URL', 'http://localhost:5000')
    API_ENDPOINT = f'{BACKEND_URL}/api/chatbot/message'
    
    # AI/NLP Service Keys (Optional - for advanced features)
    OPENAI_API_KEY = os.getenv('OPENAI_API_KEY', 'YOUR_OPENAI_KEY_HERE')
    GOOGLE_NLP_KEY = os.getenv('GOOGLE_NLP_KEY', 'YOUR_GOOGLE_NLP_KEY_HERE')
    
    # Chatbot Settings
    MESSAGE_DELAY = 0.8  # seconds
    MAX_HISTORY = 100
    DEBUG = os.getenv('DEBUG', 'False').lower() == 'true'
    
    # Response templates
    HOTEL_AMENITIES = [
        'Free WiFi', 'Free Breakfast', 'Free Parking',
        'Swimming Pool', 'Gym & Fitness Center', 'Multi-Cuisine Restaurant',
        'Spa & Wellness', 'Airport Shuttle', '24/7 Concierge', '24/7 Medical Support'
    ]
    
    ROOM_TYPES = {
        'Standard': 2500,
        'Deluxe': 4000,
        'Family': 5000,
        'Executive Suite': 6500,
        'Presidential': 12000
    }
    
    PAYMENT_METHODS = [
        'Credit Cards (Visa, Mastercard, Amex)',
        'Debit Cards',
        'UPI (PhonePe, Google Pay, Paytm)',
        'Net Banking',
        'Digital Wallets',
        'Pay at Hotel'
    ]
    
    HOTEL_LOCATIONS = [
        ('Delhi', 'Capital Region'),
        ('Mumbai', 'Western Coast'),
        ('Bangalore', 'Tech Hub'),
        ('Jaipur', 'Pink City'),
        ('Goa', 'Beach Paradise'),
        ('Hyderabad', 'City of Pearls'),
        ('Kerala', 'God\'s Own Country')
    ]


class HotelChatbot:
    """Main chatbot class for hotel reservation system"""
    
    def __init__(self):
        """Initialize the chatbot"""
        self.config = ChatbotConfig()
        self.message_history = []
        self.user_id = None
        self.session_started = datetime.now()
        
        if self.config.DEBUG:
            print("🤖 HotelEase Chatbot Initialized")
            print(f"📍 Backend URL: {self.config.BACKEND_URL}")
            print(f"🔑 API Key configured: {bool(self.config.API_KEY != 'YOUR_API_KEY_HERE')}")
    
    def set_user_id(self, user_id: str):
        """Set the user ID for this session"""
        self.user_id = user_id
    
    def add_message(self, text: str, sender: str = 'user'):
        """Add a message to history"""
        message = {
            'text': text,
            'sender': sender,
            'timestamp': datetime.now().isoformat()
        }
        self.message_history.append(message)
        
        # Keep only last N messages
        if len(self.message_history) > self.config.MAX_HISTORY:
            self.message_history = self.message_history[-self.config.MAX_HISTORY:]
    
    def get_greeting(self) -> str:
        """Get time-based greeting"""
        hour = datetime.now().hour
        
        if hour < 12:
            return "Good Morning! ☀️ Welcome to HotelEase"
        elif hour < 18:
            return "Good Afternoon! 🌤️ Welcome to HotelEase"
        else:
            return "Good Evening! 🌙 Welcome to HotelEase"
    
    def check_room_issues(self, user_input: str) -> Optional[str]:
        """Check if user is reporting room issues"""
        input_lower = user_input.lower()
        
        if any(word in input_lower for word in ['ac', 'air condition']):
            return (
                "❄️ AC Not Working:\n\n"
                "Solution: Technician will be sent immediately. Complimentary service call.\n\n"
                "Priority: 🔴 High\n"
                "Resolution Time: 1-2 hours\n"
                "Compensation: 20% discount on room charge\n\n"
                "Call Front Desk (Ext. 0) right away! 📞"
            )
        
        if any(word in input_lower for word in ['wifi', 'internet', 'connection']):
            return (
                "📡 WiFi Issue:\n\n"
                "Solution: Our IT team will resolve the connection. Temporary mobile hotspot provided.\n\n"
                "Priority: 🟡 Medium\n"
                "Resolution Time: ~30 minutes\n"
                "Compensation: Free premium WiFi for stay\n\n"
                "Call IT Support (Ext. 5) immediately! 📞"
            )
        
        if any(word in input_lower for word in ['leak', 'water', 'leakage']):
            return (
                "💧 Water Leakage:\n\n"
                "Solution: Emergency maintenance team dispatched immediately.\n\n"
                "Priority: 🔴 CRITICAL\n"
                "Response Time: URGENT (5-10 mins)\n\n"
                "⚠️ CALL FRONT DESK (Ext. 0) IMMEDIATELY! 📞"
            )
        
        if any(word in input_lower for word in ['clean', 'cleaning', 'housekeep']):
            return (
                "🧹 Room Cleaning Request:\n\n"
                "Solution: Housekeeping team will attend within 15 minutes.\n\n"
                "Priority: 🟡 Medium\n"
                "Response Time: 15 minutes\n\n"
                "Call Housekeeping (Ext. 8) or use room service bell! 📞"
            )
        
        return None
    
    def check_booking_info(self, user_input: str) -> Optional[str]:
        """Check if user is asking about bookings"""
        input_lower = user_input.lower()
        
        if any(word in input_lower for word in ['book', 'booking', 'reservation']):
            return (
                "📋 How to Book:\n\n"
                "1️⃣ Go to 'Book' page\n"
                "2️⃣ Enter guest details\n"
                "3️⃣ Select check-in/check-out dates\n"
                "4️⃣ Choose room type\n"
                "5️⃣ Add special requests\n"
                "6️⃣ Select payment method\n"
                "7️⃣ Confirm booking!\n\n"
                "Ready to book? 🎫"
            )
        
        return None
    
    def check_room_pricing(self, user_input: str) -> Optional[str]:
        """Check if user is asking about room types and pricing"""
        input_lower = user_input.lower()
        
        if any(word in input_lower for word in ['room', 'price', 'pricing', 'cost']):
            rooms_text = "\n".join([
                f"• {room}: ₹{price}/night" 
                for room, price in self.config.ROOM_TYPES.items()
            ])
            
            return f"🏨 Room Types & Pricing:\n\n{rooms_text}\n\nWhich room interests you? 🛏️"
        
        return None
    
    def check_payment_methods(self, user_input: str) -> Optional[str]:
        """Check if user is asking about payment methods"""
        input_lower = user_input.lower()
        
        if any(word in input_lower for word in ['payment', 'pay', 'card', 'wallet']):
            methods_text = "\n".join([f"✓ {method}" for method in self.config.PAYMENT_METHODS])
            
            return (
                f"💳 Payment Methods:\n\n{methods_text}\n\n"
                "All 100% secure & encrypted! 🔒"
            )
        
        return None
    
    def check_amenities(self, user_input: str) -> Optional[str]:
        """Check if user is asking about amenities"""
        input_lower = user_input.lower()
        
        if any(word in input_lower for word in ['amenity', 'amenities', 'facility', 'service']):
            amenities_text = "\n".join([f"✓ {amenity}" for amenity in self.config.HOTEL_AMENITIES])
            
            return f"🎯 Our Amenities:\n\n{amenities_text}\n\nAnything specific? 🏨"
        
        return None
    
    def check_locations(self, user_input: str) -> Optional[str]:
        """Check if user is asking about hotel locations"""
        input_lower = user_input.lower()
        
        if any(word in input_lower for word in ['location', 'where', 'city', 'cities']):
            locations_text = "\n".join([
                f"📍 {city} ({region})" 
                for city, region in self.config.HOTEL_LOCATIONS
            ])
            
            return f"🗺️ Hotel Locations:\n\n{locations_text}\n\nWhere would you like to go? 🧳"
        
        return None
    
    def check_contact_support(self, user_input: str) -> Optional[str]:
        """Check if user is asking for contact information"""
        input_lower = user_input.lower()
        
        if any(word in input_lower for word in ['contact', 'support', 'help', 'phone', 'email']):
            return (
                "📞 Contact & Support:\n\n"
                "📧 Email: support@hotelease.com\n"
                "📱 WhatsApp: +91 9876-543-210\n"
                "☎️ Phone: +91 1800-123-4567\n"
                "🚨 Emergency: Ext. 1 (24/7)\n\n"
                "Hours: 24/7 Support Available\n\n"
                "How can we help? 🤝"
            )
        
        return None
    
    def check_about(self, user_input: str) -> Optional[str]:
        """Check if user is asking about the company"""
        input_lower = user_input.lower()
        
        if any(word in input_lower for word in ['about', 'hotelease', 'company', 'team']):
            return (
                "🏨 About HotelEase:\n\n"
                "✓ 15+ premium hotels across India\n"
                "✓ 100% secure transactions\n"
                "✓ Best price guarantee\n"
                "✓ 24/7 customer support\n"
                "✓ Smart issue resolution\n"
                "✓ Fair compensation system\n"
                "✓ Over 10,000+ satisfied customers\n\n"
                "Making bookings easy since 2025! 🚀"
            )
        
        return None
    
    def generate_response(self, user_input: str) -> str:
        """Generate chatbot response based on user input"""
        
        # Check various categories
        response = (
            self.check_room_issues(user_input) or
            self.check_booking_info(user_input) or
            self.check_room_pricing(user_input) or
            self.check_payment_methods(user_input) or
            self.check_amenities(user_input) or
            self.check_locations(user_input) or
            self.check_contact_support(user_input) or
            self.check_about(user_input)
        )
        
        if response:
            return response
        
        # Fallback responses
        fallback_responses = [
            (
                "I'm not sure about that. 🤔\n\n"
                "I can help with:\n"
                "• Room issues & complaints\n"
                "• Booking information\n"
                "• Food & dietary options\n"
                "• Prices & room types\n"
                "• Contact info"
            ),
            (
                "Hmm, I need more details! 💭\n\n"
                "Try asking about:\n"
                "• Room problems\n"
                "• How to book\n"
                "• Amenities\n"
                "• Discounts\n"
                "• Customer support"
            ),
            (
                "That's a good question! 🤨\n\n"
                "I can help you with:\n"
                "• Room complaints\n"
                "• Hotel booking\n"
                "• Pricing information\n"
                "• Special requests\n"
                "• Support tickets\n\n"
                "Be more specific! 😊"
            )
        ]
        
        import random
        return random.choice(fallback_responses)
    
    def chat(self, user_message: str) -> dict:
        """Process user message and return bot response"""
        
        # Add user message to history
        self.add_message(user_message, 'user')
        
        # Generate response
        bot_response = self.generate_response(user_message)
        
        # Add bot response to history
        self.add_message(bot_response, 'bot')
        
        return {
            'status': 'success',
            'user_message': user_message,
            'bot_response': bot_response,
            'timestamp': datetime.now().isoformat(),
            'message_count': len(self.message_history)
        }
    
    def get_conversation_history(self) -> list:
        """Get the conversation history"""
        return self.message_history
    
    def clear_history(self):
        """Clear conversation history"""
        self.message_history = []
    
    def export_conversation(self, filename: str = None) -> str:
        """Export conversation to JSON file"""
        if filename is None:
            filename = f"chat_history_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
        
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump({
                'user_id': self.user_id,
                'session_started': self.session_started.isoformat(),
                'messages': self.message_history
            }, f, indent=2, ensure_ascii=False)
        
        return filename


def main():
    """Main function to run the chatbot"""
    
    print("\n" + "="*50)
    print("🏨 HotelEase Chatbot - Python Version")
    print("="*50 + "\n")
    
    # Initialize chatbot
    chatbot = HotelChatbot()
    
    # Show greeting
    print(f"Bot: {chatbot.get_greeting()}\n")
    
    # Interactive chat loop
    print("Type 'exit' to quit, 'history' to see conversation, 'export' to save chat\n")
    
    while True:
        try:
            user_input = input("You: ").strip()
            
            if not user_input:
                continue
            
            if user_input.lower() == 'exit':
                print("\nBot: Thank you for chatting! Have a great stay! 🎉\n")
                break
            
            if user_input.lower() == 'history':
                print("\n--- Conversation History ---")
                for msg in chatbot.get_conversation_history():
                    sender = "You" if msg['sender'] == 'user' else "Bot"
                    print(f"\n{sender}: {msg['text']}")
                print("\n--- End of History ---\n")
                continue
            
            if user_input.lower() == 'export':
                filename = chatbot.export_conversation()
                print(f"✅ Conversation exported to: {filename}\n")
                continue
            
            # Get bot response
            result = chatbot.chat(user_input)
            print(f"\nBot: {result['bot_response']}\n")
        
        except KeyboardInterrupt:
            print("\n\nBot: Goodbye! 👋\n")
            break
        except Exception as e:
            print(f"Error: {str(e)}\n")


if __name__ == "__main__":
    main()
