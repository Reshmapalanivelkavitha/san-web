"""
Configuration Module for HotelEase Chatbot
===========================================
Centralized configuration for both frontend and backend
"""

import os
from typing import Dict, List, Tuple

class Config:
    """Base configuration class"""
    
    # API Configuration
    API_KEY = os.getenv('CHATBOT_API_KEY', 'YOUR_API_KEY_HERE')
    BACKEND_URL = os.getenv('BACKEND_URL', 'http://localhost:5000')
    API_ENDPOINT = f'{BACKEND_URL}/api/chatbot'
    
    # External Service Keys
    OPENAI_API_KEY = os.getenv('OPENAI_API_KEY', '')
    GOOGLE_NLP_KEY = os.getenv('GOOGLE_NLP_KEY', '')
    STRIPE_API_KEY = os.getenv('STRIPE_API_KEY', '')
    
    # Chatbot Settings
    MESSAGE_DELAY = 0.8  # seconds
    MAX_HISTORY = 100
    TYPING_INDICATOR_DURATION = 500  # milliseconds
    
    # Debug Mode
    DEBUG = os.getenv('DEBUG', 'False').lower() == 'true'


class HotelData(Config):
    """Hotel-related data configuration"""
    
    # Room Types and Pricing
    ROOM_TYPES: Dict[str, int] = {
        'Standard': 2500,
        'Deluxe': 4000,
        'Family': 5000,
        'Executive Suite': 6500,
        'Presidential': 12000
    }
    
    # Hotel Amenities
    AMENITIES: List[str] = [
        'Free WiFi',
        'Free Breakfast',
        'Free Parking',
        'Swimming Pool',
        'Gym & Fitness Center',
        'Multi-Cuisine Restaurant',
        'Spa & Wellness',
        'Airport Shuttle',
        '24/7 Concierge',
        '24/7 Medical Support'
    ]
    
    # Payment Methods
    PAYMENT_METHODS: List[str] = [
        'Credit Cards (Visa, Mastercard, Amex)',
        'Debit Cards',
        'UPI (PhonePe, Google Pay, Paytm)',
        'Net Banking',
        'Digital Wallets',
        'Pay at Hotel'
    ]
    
    # Hotel Locations
    HOTEL_LOCATIONS: List[Tuple[str, str]] = [
        ('Delhi', 'Capital Region'),
        ('Mumbai', 'Western Coast'),
        ('Bangalore', 'Tech Hub'),
        ('Jaipur', 'Pink City'),
        ('Goa', 'Beach Paradise'),
        ('Hyderabad', 'City of Pearls'),
        ('Kerala', 'God\'s Own Country')
    ]
    
    # Room Issues and Solutions
    ROOM_ISSUES: Dict[str, Dict[str, str]] = {
        'ac': {
            'emoji': '❄️',
            'title': 'AC Not Working',
            'solution': 'Technician will be sent immediately. Complimentary service call.',
            'priority': '🔴 High',
            'resolution_time': '1-2 hours',
            'compensation': '20% discount on room charge',
            'extension': '0'
        },
        'wifi': {
            'emoji': '📡',
            'title': 'WiFi Issue',
            'solution': 'Our IT team will resolve the connection. Temporary mobile hotspot provided.',
            'priority': '🟡 Medium',
            'resolution_time': '~30 minutes',
            'compensation': 'Free premium WiFi for stay',
            'extension': '5'
        },
        'cleaning': {
            'emoji': '🧹',
            'title': 'Room Cleaning Request',
            'solution': 'Housekeeping team will attend within 15 minutes.',
            'priority': '🟡 Medium',
            'resolution_time': '15 minutes',
            'compensation': '15% discount if delayed',
            'extension': '8'
        },
        'water_leak': {
            'emoji': '💧',
            'title': 'Water Leakage',
            'solution': 'Emergency maintenance team dispatched immediately.',
            'priority': '🔴 CRITICAL',
            'resolution_time': 'URGENT (5-10 mins)',
            'compensation': '25% discount + room upgrade',
            'extension': '0'
        }
    }
    
    # Contact Information
    CONTACT_INFO: Dict[str, str] = {
        'email': 'support@hotelease.com',
        'whatsapp': '+91 9876-543-210',
        'phone': '+91 1800-123-4567',
        'emergency': 'Ext. 1 (24/7)',
        'front_desk': 'Ext. 0',
        'it_support': 'Ext. 5',
        'housekeeping': 'Ext. 8',
        'room_service': 'Ext. 7'
    }


class ResponseTemplates(HotelData):
    """Response template configurations"""
    
    # Greeting templates based on time
    GREETINGS = {
        'morning': 'Good Morning! ☀️ Welcome to HotelEase',
        'afternoon': 'Good Afternoon! 🌤️ Welcome to HotelEase',
        'evening': 'Good Evening! 🌙 Welcome to HotelEase',
        'default': 'Hello! 👋 Welcome to HotelEase'
    }
    
    # Fallback response messages
    FALLBACK_RESPONSES = [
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
        ),
        (
            "Sorry, I didn't quite understand. 🙁\n\n"
            "Can you ask about:\n"
            "• Room issues (AC, WiFi, etc.)?\n"
            "• How to make a booking?\n"
            "• Room prices & types?\n"
            "• Food options?\n"
            "• Customer support?\n\n"
            "I'm here to help! 🤝"
        )
    ]
    
    # Quick response messages
    QUICK_RESPONSES = [
        'How else can I help you today? 😊',
        'Is there anything else I can assist with? 🤔',
        'What else would you like to know? 💭',
        'Anything else you need? ✨',
        'Happy to help! What else? 🤝'
    ]
    
    # Standard bookings steps
    BOOKING_STEPS = [
        "1️⃣ Go to 'Book' page",
        "2️⃣ Enter guest details",
        "3️⃣ Select check-in/check-out dates",
        "4️⃣ Choose room type",
        "5️⃣ Add special requests",
        "6️⃣ Select payment method",
        "7️⃣ Confirm booking!"
    ]
    
    # Check-in/Check-out times
    CHECK_IN_OUT = {
        'check_in': '2:00 PM',
        'check_out': '11:00 AM'
    }
    
    # Cancellation policy
    CANCELLATION_POLICY = {
        '48_hours': {'refund': '100%', 'description': '48 hours before'},
        '24_48_hours': {'refund': '50%', 'description': '24-48 hours'},
        'within_24': {'refund': '0%', 'description': 'Within 24 hours'}
    }


class DevelopmentConfig(Config):
    """Development environment configuration"""
    DEBUG = True
    TESTING = False
    BACKEND_URL = 'http://localhost:5000'


class ProductionConfig(Config):
    """Production environment configuration"""
    DEBUG = False
    TESTING = False
    BACKEND_URL = 'https://api.hotelease.com'


class TestingConfig(Config):
    """Testing environment configuration"""
    DEBUG = True
    TESTING = True
    BACKEND_URL = 'http://test.localhost:5000'


# Get configuration based on environment
def get_config():
    """Get configuration based on NODE_ENV or ENVIRONMENT variable"""
    env = os.getenv('ENVIRONMENT', 'development').lower()
    
    if env == 'production':
        return ProductionConfig()
    elif env == 'testing':
        return TestingConfig()
    else:
        return DevelopmentConfig()


# Default configuration
current_config = get_config()
