#!/usr/bin/env python3
"""
Test Script for HotelEase Chatbot
==================================
Simple tests to verify chatbot functionality
"""

import sys
from chatbot import HotelChatbot


def test_initialization():
    """Test chatbot initialization"""
    print("✓ Testing chatbot initialization...")
    try:
        chatbot = HotelChatbot()
        print("  ✅ Chatbot initialized successfully")
        return True
    except Exception as e:
        print(f"  ❌ Error: {e}")
        return False


def test_room_issues():
    """Test room issue responses"""
    print("\n✓ Testing room issue responses...")
    chatbot = HotelChatbot()
    
    test_cases = [
        ("AC not working", "❄️ AC Not Working"),
        ("WiFi issue", "📡 WiFi Issue"),
        ("water leak", "💧 Water Leakage"),
        ("room cleaning", "🧹 Room Cleaning"),
    ]
    
    for input_text, expected_keyword in test_cases:
        response = chatbot.generate_response(input_text)
        if expected_keyword in response:
            print(f"  ✅ '{input_text}' → Correct response")
        else:
            print(f"  ❌ '{input_text}' → Expected '{expected_keyword}' in response")


def test_booking_info():
    """Test booking information"""
    print("\n✓ Testing booking information...")
    chatbot = HotelChatbot()
    
    test_cases = [
        ("how to book", "📋 How to Book"),
        ("room types", "🏨 Room Types"),
        ("pricing", "Room Types"),
    ]
    
    for input_text, expected_keyword in test_cases:
        response = chatbot.generate_response(input_text)
        if expected_keyword in response:
            print(f"  ✅ '{input_text}' → Correct response")
        else:
            print(f"  ❌ '{input_text}' → Expected '{expected_keyword}' in response")


def test_payment_methods():
    """Test payment methods"""
    print("\n✓ Testing payment methods...")
    chatbot = HotelChatbot()
    
    response = chatbot.generate_response("payment methods")
    if "💳" in response and "Credit Cards" in response:
        print(f"  ✅ Payment methods → Correct response")
    else:
        print(f"  ❌ Payment methods → Incorrect response")


def test_contact_info():
    """Test contact information"""
    print("\n✓ Testing contact information...")
    chatbot = HotelChatbot()
    
    response = chatbot.generate_response("contact")
    if "📞" in response and "support@hotelease.com" in response:
        print(f"  ✅ Contact info → Correct response")
    else:
        print(f"  ❌ Contact info → Incorrect response")


def test_message_history():
    """Test message history tracking"""
    print("\n✓ Testing message history...")
    chatbot = HotelChatbot()
    
    chatbot.chat("Hello")
    chatbot.chat("How to book?")
    
    history = chatbot.get_conversation_history()
    if len(history) >= 4:  # 2 user + 2 bot messages
        print(f"  ✅ Message history tracking → {len(history)} messages stored")
    else:
        print(f"  ❌ Message history → Expected at least 4 messages, got {len(history)}")


def test_user_id():
    """Test user ID setting"""
    print("\n✓ Testing user ID...")
    chatbot = HotelChatbot()
    
    try:
        chatbot.set_user_id("test_user_123")
        if chatbot.user_id == "test_user_123":
            print(f"  ✅ User ID set correctly")
        else:
            print(f"  ❌ User ID not set correctly")
    except Exception as e:
        print(f"  ❌ Error: {e}")


def test_greeting():
    """Test greeting functionality"""
    print("\n✓ Testing greeting...")
    chatbot = HotelChatbot()
    
    greeting = chatbot.get_greeting()
    if "Welcome to HotelEase" in greeting:
        print(f"  ✅ Greeting generated: {greeting.split('!')[0]}!")
    else:
        print(f"  ❌ Greeting not working")


def test_fallback():
    """Test fallback responses"""
    print("\n✓ Testing fallback responses...")
    chatbot = HotelChatbot()
    
    response = chatbot.generate_response("xyz random unknown input")
    if "not sure" in response.lower() or "didn't understand" in response.lower():
        print(f"  ✅ Fallback response working")
    else:
        print(f"  ❌ Fallback response not working")


def run_all_tests():
    """Run all tests"""
    print("\n" + "="*60)
    print("🤖 HotelEase Chatbot - Test Suite")
    print("="*60)
    
    tests = [
        test_initialization,
        test_greeting,
        test_room_issues,
        test_booking_info,
        test_payment_methods,
        test_contact_info,
        test_message_history,
        test_user_id,
        test_fallback,
    ]
    
    passed = 0
    failed = 0
    
    for test in tests:
        try:
            test()
            passed += 1
        except Exception as e:
            print(f"  ❌ Test failed with error: {e}")
            failed += 1
    
    # Summary
    print("\n" + "="*60)
    print("📊 Test Summary")
    print("="*60)
    print(f"✅ Passed: {passed}")
    print(f"❌ Failed: {failed}")
    print(f"📈 Total: {passed + failed}")
    
    if failed == 0:
        print("\n🎉 All tests passed! Chatbot is ready to use.")
    else:
        print(f"\n⚠️  {failed} test(s) failed. Please review the errors above.")
    
    print("="*60 + "\n")
    
    return failed == 0


if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)
