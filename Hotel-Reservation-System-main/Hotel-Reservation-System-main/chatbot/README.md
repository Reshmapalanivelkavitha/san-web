# 🏨 HotelEase Chatbot System

A comprehensive chatbot solution for hotel reservation system with both JavaScript (frontend) and Python (backend) implementations.

## 📁 Project Structure

```
chatbot/
├── chatbot.js                 # Frontend JavaScript chatbot
├── chatbot.py                 # Backend Python chatbot
├── requirements.txt           # Python dependencies
├── .env.template             # Environment variables template
├── README.md                 # This file
└── config.py                 # Configuration module (optional)
```

## 🚀 Features

### Frontend Chatbot (JavaScript)
- ✅ Real-time messaging interface
- ✅ Floating chat widget
- ✅ Message history tracking
- ✅ Typing indicator animation
- ✅ Responsive design
- ✅ Auto-scroll to latest message
- ✅ Multiple response categories
- ✅ API integration ready

### Backend Chatbot (Python)
- ✅ Standalone Python chatbot
- ✅ Interactive CLI interface
- ✅ Conversation history management
- ✅ JSON export functionality
- ✅ Modular response system
- ✅ Environment variable support
- ✅ Type hints and documentation
- ✅ Easy API integration

## 🔑 API Key Configuration

### JavaScript (Frontend)
```javascript
const CHATBOT_CONFIG = {
  API_KEY: 'YOUR_API_KEY_HERE',        // Replace with your API key
  API_ENDPOINT: 'http://localhost:5000/api/chatbot',
  MESSAGE_DELAY: 800,
  TYPING_INDICATOR_DURATION: 500
};
```

### Python (Backend)
Create a `.env` file from `.env.template`:

```bash
# Copy template
cp .env.template .env

# Edit .env and add your API keys
CHATBOT_API_KEY=your_actual_api_key_here
OPENAI_API_KEY=your_openai_key_here
GOOGLE_NLP_KEY=your_google_nlp_key_here
```

## 📦 Installation

### JavaScript (Frontend)
No installation needed! Just include the script in your HTML:

```html
<script src="chatbot/chatbot.js"></script>
```

### Python (Backend)

1. **Install Python 3.8+**

2. **Install dependencies:**
   ```bash
   pip install -r chatbot/requirements.txt
   ```

3. **Configure environment variables:**
   ```bash
   cd chatbot
   cp .env.template .env
   # Edit .env with your API keys
   ```

4. **Run the chatbot:**
   ```bash
   python chatbot.py
   ```

## 🎯 Usage

### Frontend (JavaScript)

The chatbot is initialized automatically when the page loads:

```javascript
// Create instance manually if needed
const chatbot = new HotelChatbot();

// Open chat
chatbot.openChat();

// Close chat
chatbot.closeChat();

// Send message
chatbot.sendMessage();
```

### Backend (Python)

**Interactive Mode:**
```bash
python chatbot.py
```

Commands:
- `exit` - Quit the chatbot
- `history` - View conversation history
- `export` - Save conversation to JSON

**Programmatic Usage:**
```python
from chatbot import HotelChatbot

# Create chatbot instance
chatbot = HotelChatbot()

# Set user ID
chatbot.set_user_id('user123')

# Send message
response = chatbot.chat("How do I book a room?")
print(response['bot_response'])

# Export conversation
chatbot.export_conversation('my_chat.json')
```

## 🛠️ Customization

### Adding New Response Categories

**JavaScript:**
```javascript
generateResponse(userInput) {
  // Add new category check
  if (input.match(/your_pattern/i)) {
    return 'Your response here';
  }
  // ... rest of code
}
```

**Python:**
```python
def check_your_category(self, user_input: str) -> Optional[str]:
  """Check if user is asking about your category"""
  input_lower = user_input.lower()
  
  if any(word in input_lower for word in ['keyword1', 'keyword2']):
    return "Your response here"
  
  return None
```

## 📊 Supported Categories

The chatbot handles the following inquiry types:

1. **Room Issues**
   - AC problems
   - WiFi/Internet issues
   - Cleaning requests
   - Water leakage
   - TV problems

2. **Booking & Reservations**
   - How to book
   - Room types & pricing
   - Check-in/Check-out times
   - Cancellation policy

3. **Payments**
   - Payment methods
   - Secure transactions
   - Multiple payment options

4. **Amenities & Services**
   - Hotel amenities
   - Food & dietary options
   - Room facilities

5. **Support**
   - Contact information
   - Emergency support
   - Complaint resolution

6. **Information**
   - Hotel locations
   - Company information
   - Features overview

## 🔐 Security Best Practices

1. **Never commit `.env` file:**
   ```bash
   echo ".env" >> .gitignore
   ```

2. **Use strong API keys** - Generate secure keys from your API provider

3. **Environment-specific keys:**
   ```
   .env.development  (for dev)
   .env.production   (for production)
   ```

4. **Rotate API keys regularly**

5. **Use HTTPS in production** for API endpoints

## 🐛 Troubleshooting

### JavaScript Issues

**Chatbot not appearing:**
- Check if DOM elements exist in HTML
- Verify `chatbot.js` is loaded correctly
- Check browser console for errors

**API not responding:**
- Verify `API_ENDPOINT` is correct
- Check CORS settings on backend
- Ensure backend server is running

### Python Issues

**Import errors:**
```bash
pip install -r requirements.txt
```

**Environment variables not loading:**
- Verify `.env` file exists in chatbot directory
- Check file has correct format: `KEY=VALUE`

**API key not working:**
- Check API key in `.env` file
- Verify key has necessary permissions
- Try regenerating key from API provider

## 📈 Performance Tips

1. **Message History:** Limited to 100 messages (configurable)
2. **API Calls:** Use debouncing for rapid requests
3. **Lazy Loading:** Load chatbot script after DOM ready
4. **Caching:** Cache common responses

## 🤝 Integration

### With Backend Server
```javascript
// Send to backend API
async function sendToBackend(message) {
  const response = await fetch(CHATBOT_CONFIG.API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${CHATBOT_CONFIG.API_KEY}`
    },
    body: JSON.stringify({
      userId: 'user123',
      message: message
    })
  });
  return response.json();
}
```

### Export Conversation
```python
# Python - Export to JSON
chatbot.export_conversation('conversation.json')

# JavaScript - Send to backend
fetch('/api/chatbot/save', {
  method: 'POST',
  body: JSON.stringify(chatbot.messageHistory)
});
```

## 📚 Documentation

### Class Methods

**JavaScript - HotelChatbot**
- `init()` - Initialize chatbot
- `openChat()` - Open chat window
- `closeChat()` - Close chat window
- `sendMessage()` - Send user message
- `addMessage(text, sender)` - Add message to history
- `generateResponse(input)` - Generate bot response

**Python - HotelChatbot**
- `__init__()` - Initialize chatbot
- `set_user_id(user_id)` - Set user ID
- `chat(user_message)` - Process message
- `generate_response(user_input)` - Generate response
- `export_conversation(filename)` - Export chat history
- `get_conversation_history()` - Get message history
- `clear_history()` - Clear all messages

## 🔄 Version History

- **v1.0.0** (2025) - Initial release
  - Basic chatbot functionality
  - Multi-category support
  - Frontend & Backend versions

## 📞 Support

For issues or questions:
- 📧 Email: support@hotelease.com
- 📱 WhatsApp: +91 9876-543-210
- ☎️ Phone: +91 1800-123-4567
- 🚨 Emergency: Ext. 1 (24/7)

## 📄 License

This project is part of the HotelEase Hotel Reservation System.
All rights reserved © 2025

## 🙏 Contributors

Developed by Code Alchemists Team

---

**Happy chatting! 🎉**
