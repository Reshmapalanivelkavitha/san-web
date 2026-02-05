<!-- Quick Start Guide for HotelEase Chatbot -->

# 🚀 Quick Start Guide - HotelEase Chatbot

## 5-Minute Setup

### For Frontend (JavaScript)

1. **Add to your HTML:**
```html
<!-- In your HTML <head> or before </body> -->
<script src="chatbot/chatbot.js"></script>
```

2. **Make sure your HTML has the chatbot DOM elements:**
```html
<!-- Floating Chat Button -->
<div id="chatbot-toggle" class="chatbot-toggle">
  <span class="chatbot-icon">💬</span>
</div>

<!-- Chat Window -->
<div id="chatbot-container" class="chatbot-container">
  <div class="chatbot-header">
    <h3>HotelEase Assistant</h3>
    <button id="chatbot-close" class="chatbot-close-btn">✕</button>
  </div>
  <div id="chatbot-messages" class="chatbot-messages"></div>
  <div class="chatbot-input-area">
    <input id="chatbot-input" type="text" placeholder="Ask me anything..." />
    <button id="chatbot-send" class="chatbot-send-btn">➤</button>
  </div>
</div>
```

3. **Add CSS styling (optional):**
```css
/* Add to your style.css or <style> tag */
.chatbot-toggle {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  font-size: 24px;
  z-index: 999;
  transition: all 0.3s ease;
}

.chatbot-toggle:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0,0,0,0.25);
}

.chatbot-container {
  position: fixed;
  bottom: 100px;
  right: 20px;
  width: 350px;
  height: 500px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 5px 40px rgba(0,0,0,0.16);
  display: none;
  flex-direction: column;
  z-index: 1000;
  opacity: 0;
  transform: scale(0.8);
  transition: all 0.3s ease;
}

.chatbot-container.active {
  display: flex;
  opacity: 1;
  transform: scale(1);
}
```

4. **Add your API key (optional):**
```javascript
// In chatbot.js, find and update:
const CHATBOT_CONFIG = {
  API_KEY: 'YOUR_API_KEY_HERE',  // ← Replace with your key
  API_ENDPOINT: 'http://localhost:5000/api/chatbot'
};
```

### For Backend (Python)

1. **Navigate to chatbot directory:**
```bash
cd chatbot
```

2. **Create virtual environment (optional but recommended):**
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Configure API keys:**
```bash
# Copy template
cp .env.template .env

# Edit .env with your API keys
# On Windows: notepad .env
# On Mac/Linux: nano .env

# Add your keys:
# CHATBOT_API_KEY=your_actual_api_key_here
# OPENAI_API_KEY=your_openai_key_here (optional)
```

5. **Run the chatbot:**
```bash
python chatbot.py
```

6. **Test it:**
```
You: Hi
Bot: Good Morning! ☀️ Welcome to HotelEase
     How can I help you today?

You: How do I book a room?
Bot: 📋 How to Book:
     [Shows booking steps]

You: exit
Bot: Thank you for chatting! Have a great stay! 🎉
```

## 📝 Key Files

| File | Purpose |
|------|---------|
| `chatbot.js` | Frontend chatbot widget |
| `chatbot.py` | Backend Python chatbot |
| `config.py` | Centralized configuration |
| `requirements.txt` | Python dependencies |
| `.env.template` | API keys template |
| `README.md` | Detailed documentation |

## 🔑 Getting Your API Key

### Option 1: Use Placeholder (Development)
```javascript
// Keep as is for testing (shows in console)
API_KEY: 'YOUR_API_KEY_HERE'
```

### Option 2: Create Custom Key
```bash
# Generate a random key
python -c "import uuid; print(str(uuid.uuid4()))"

# Use in .env
CHATBOT_API_KEY=550e8400-e29b-41d4-a716-446655440000
```

### Option 3: Get from Service Provider
- **OpenAI:** https://platform.openai.com/api-keys
- **Google NLP:** Google Cloud Console → API & Services
- **Stripe:** https://dashboard.stripe.com/apikeys
- **Twilio:** https://www.twilio.com/console/account/keys

## 🧪 Testing the Chatbot

### Test in Browser
1. Open your HTML file in browser
2. Click the chat bubble (bottom-right)
3. Try asking:
   - "Hi"
   - "How do I book a room?"
   - "What's the WiFi password?"
   - "I need medical help"
   - "What's your contact?"

### Test in Python
```bash
cd chatbot
python chatbot.py

# Try these messages:
# - "hi"
# - "room issues"
# - "how to book"
# - "contact"
# - "exit" (to quit)
```

## 🐛 Common Issues & Solutions

### Issue: Chatbot not appearing
**Solution:**
1. Check browser console for errors (F12)
2. Verify `chatbot.js` is loading
3. Make sure DOM elements exist in HTML
4. Clear browser cache and refresh

### Issue: "API Key Error"
**Solution:**
```javascript
// In chatbot.js, verify:
const CHATBOT_CONFIG = {
  API_KEY: 'YOUR_ACTUAL_KEY_HERE',  // Must be filled
  API_ENDPOINT: 'http://localhost:5000/api/chatbot'
};
```

### Issue: Python import error
**Solution:**
```bash
# Make sure you're in the right directory
cd chatbot

# Install dependencies
pip install -r requirements.txt

# Verify installation
pip list | grep -i dotenv
```

### Issue: `.env` file not found
**Solution:**
```bash
# Create .env from template
cp .env.template .env

# Verify file exists
ls -la .env  # Mac/Linux
dir .env    # Windows
```

## 📚 Next Steps

1. **Customize responses** - Edit response messages in `chatbot.py` or `chatbot.js`
2. **Connect to backend** - Update `API_ENDPOINT` to your server
3. **Add database** - Store conversations in MongoDB or SQL
4. **Integrate with AI** - Add OpenAI for smarter responses
5. **Deploy** - Deploy to production server

## 💡 Pro Tips

1. **Use environment variables** instead of hardcoding keys
2. **Test locally first** before deploying to production
3. **Keep API keys secret** - Never commit `.env` to git
4. **Use version control** - Initialize git repo:
   ```bash
   git init
   echo ".env" >> .gitignore
   git add .
   git commit -m "Initial chatbot setup"
   ```

5. **Monitor usage** - Check API key usage limits regularly

## 🆘 Need Help?

### Resources
- 📖 [Full Documentation](README.md)
- 🔧 [Configuration Guide](config.py)
- 🐍 [Python Chatbot Code](chatbot.py)
- 💻 [JavaScript Chatbot Code](chatbot.js)

### Support Contact
- 📧 Email: support@hotelease.com
- 📱 WhatsApp: +91 9876-543-210
- ☎️ Phone: +91 1800-123-4567

---

**Happy chatting! 🎉**

Last Updated: February 5, 2025
