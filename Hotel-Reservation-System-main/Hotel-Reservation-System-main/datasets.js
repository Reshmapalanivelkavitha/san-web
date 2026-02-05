// ============================================
// COMBINED DATASETS - Hotels & Customer Support
// ============================================

// Hotel Dataset (Built-in)
const hotelDataset = [
  { id: 1, name: "Hotel Ashoka Residency", price: 2500, rating: 4.1, location: "Connaught Place, New Delhi", amenities: ["Free WiFi", "Complimentary Breakfast", "Free Parking"], description: "Budget-friendly hotel in the heart of Delhi with clean rooms and friendly staff.", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500" },
  { id: 2, name: "The Grand Maharaja", price: 4500, rating: 4.5, location: "MG Road, Bangalore", amenities: ["Swimming Pool", "Gym", "Multi-Cuisine Restaurant", "Free WiFi"], description: "Modern hotel with excellent amenities in Bangalore's commercial hub.", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500" },
  { id: 3, name: "Taj Heritage Palace", price: 8500, rating: 4.8, location: "Marine Drive, Mumbai", amenities: ["Spa & Wellness", "Rooftop Pool", "Fine Dining", "24/7 Concierge"], description: "Luxury hotel with stunning sea views and world-class hospitality.", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500" },
  { id: 4, name: "Royal Rajputana Resort", price: 12000, rating: 4.9, location: "City Palace Area, Jaipur", amenities: ["Butler Service", "Private Pool", "Rajasthani Cuisine", "Heritage Tours"], description: "Experience royal Rajasthani hospitality in this magnificent heritage property.", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500" },
  { id: 5, name: "Goa Beach Paradise", price: 6500, rating: 4.6, location: "Calangute Beach, Goa", amenities: ["Beach Access", "Water Sports", "Seafood Restaurant", "Bar & Lounge"], description: "Beachfront resort offering water sports and stunning sunset views.", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500" },
  { id: 6, name: "Business Hub Inn", price: 3800, rating: 4.4, location: "Cyber City, Gurugram", amenities: ["Conference Rooms", "High-Speed WiFi", "Business Center", "Airport Shuttle"], description: "Ideal for business travelers with modern meeting facilities and connectivity.", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=500" },
  { id: 7, name: "Hill Station Retreat", price: 5500, rating: 4.7, location: "Mall Road, Shimla", amenities: ["Mountain View", "Bonfire", "Trekking Guide", "Organic Restaurant"], description: "Serene mountain resort with breathtaking Himalayan views and adventure activities.", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500" },
  { id: 8, name: "Imperial Leela Palace", price: 18000, rating: 5.0, location: "Diplomatic Enclave, New Delhi", amenities: ["Presidential Suite", "Private Butler", "Michelin Star Restaurant", "Helipad"], description: "Ultra-luxury five-star hotel offering unparalleled opulence and service.", image: "https://images.unsplash.com/photo-1549294413-26f195200c16?w=500" },
  { id: 9, name: "Kerala Backwater Resort", price: 7500, rating: 4.8, location: "Alleppey Backwaters, Kerala", amenities: ["Houseboat Experience", "Ayurvedic Spa", "Kerala Cuisine", "Yoga Classes"], description: "Experience tranquil backwaters with traditional Kerala hospitality and cuisine.", image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500" },
  { id: 10, name: "Hyderabad Grand Heritage", price: 5200, rating: 4.5, location: "Banjara Hills, Hyderabad", amenities: ["Biryani Restaurant", "Rooftop Cafe", "Cultural Shows", "Free WiFi"], description: "Modern hotel celebrating Hyderabadi culture with authentic cuisine and hospitality.", image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=500" },
  { id: 11, name: "Lotus Garden Hotel", price: 3200, rating: 4.2, location: "Koramangala, Bangalore", amenities: ["Garden Restaurant", "Yoga Center", "Ayurvedic Treatments", "Free Parking"], description: "Peaceful hotel with lush gardens perfect for relaxation and rejuvenation.", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500" },
  { id: 12, name: "Varanasi Temple View", price: 4200, rating: 4.4, location: "Assi Ghat, Varanasi", amenities: ["Ganges View", "Temple Tours", "Vegetarian Restaurant", "Cultural Events"], description: "Spiritual retreat with stunning views of the holy Ganges river and temples.", image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=500" },
  { id: 13, name: "Agra Fort Heritage Hotel", price: 5800, rating: 4.6, location: "Taj Ganj, Agra", amenities: ["Taj Mahal View", "Mughlai Restaurant", "Heritage Walk", "Rooftop Dining"], description: "Historic hotel offering magnificent views of the Taj Mahal and Mughal architecture.", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500" },
  { id: 14, name: "Pondicherry French Villa", price: 6200, rating: 4.7, location: "White Town, Pondicherry", amenities: ["French Cuisine", "Beach View", "Spa", "Bicycle Rental"], description: "Charming boutique hotel blending French colonial elegance with Indian warmth.", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500" },
  { id: 15, name: "Udaipur Lake Palace View", price: 9500, rating: 4.9, location: "Lake Pichola, Udaipur", amenities: ["Lake View", "Royal Dining", "Boat Rides", "Cultural Programs"], description: "Romantic lakeside hotel with stunning palace views and royal Rajasthani ambiance.", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500" }
];

// Customer Support Dataset (from hotel_dataset.csv - processed)
const customerSupportDataset = [
  { customerId: "C001", roomNo: 101, issue: "AC not working", priority: "High", status: "In Progress", discount: 20, foodPreference: "Low spice", recommendedFood: "Vegetable soup", foodPrice: 180 },
  { customerId: "C002", roomNo: 102, issue: "WiFi issue", priority: "Medium", status: "Resolved", discount: 0, foodPreference: "Normal", recommendedFood: "Chicken fried rice", foodPrice: 250 },
  { customerId: "C003", roomNo: 103, issue: "Room cleaning", priority: "Medium", status: "Not Required", discount: 15, foodPreference: "Low oil", recommendedFood: "Idli & Sambar", foodPrice: 120 },
  { customerId: "C004", roomNo: 104, issue: "TV not working", priority: "Low", status: "Not Required", discount: 0, foodPreference: "Spicy", recommendedFood: "Veg biryani", foodPrice: 220 },
  { customerId: "C005", roomNo: 105, issue: "Food delay", priority: "High", status: "Resolved", discount: 25, foodPreference: "No spice", recommendedFood: "Curd rice", foodPrice: 100 },
  { customerId: "C006", roomNo: 106, issue: "Water leakage", priority: "High", status: "In Progress", discount: 0, foodPreference: "Normal", recommendedFood: "Chapati & curry", foodPrice: 150 },
  { customerId: "C007", roomNo: 107, issue: "Room lighting", priority: "Low", status: "Not Required", discount: 10, foodPreference: "Normal", recommendedFood: "Paneer dosa", foodPrice: 160 },
  { customerId: "C008", roomNo: 108, issue: "AC noise", priority: "Medium", status: "Resolved", discount: 15, foodPreference: "Low spice", recommendedFood: "Tomato soup", foodPrice: 140 },
  { customerId: "C009", roomNo: 109, issue: "Extra towel", priority: "Low", status: "Not Required", discount: 0, foodPreference: "Normal", recommendedFood: "Veg sandwich", foodPrice: 120 },
  { customerId: "C010", roomNo: 110, issue: "Medical help", priority: "High", status: "Resolved", discount: 30, foodPreference: "No spice", recommendedFood: "Rice porridge", foodPrice: 130 }
];

// Room Types & Prices
const roomTypesData = [
  { type: "Standard", price: 2500, description: "Comfortable basic rooms with essential amenities" },
  { type: "Deluxe", price: 4000, description: "Spacious rooms with premium furnishings" },
  { type: "Family", price: 5000, description: "Large rooms suitable for families" },
  { type: "Executive Suite", price: 6500, description: "Luxurious suites with living area" },
  { type: "Presidential Suite", price: 12000, description: "Premium ultra-luxury suites" }
];

// Common Issues & Solutions
const issuesDatabase = [
  { issue: "AC not working", solution: "Technician will be sent immediately. Complimentary service call.", priority: "High" },
  { issue: "WiFi issue", solution: "Our IT team will resolve the connection. Temporary mobile hotspot provided.", priority: "Medium" },
  { issue: "Room cleaning", solution: "Housekeeping team will attend within 15 minutes.", priority: "Medium" },
  { issue: "TV not working", solution: "Technical support will troubleshoot or provide alternative room.", priority: "Low" },
  { issue: "Water leakage", solution: "Emergency maintenance team dispatched immediately.", priority: "High" },
  { issue: "Medical help", solution: "24/7 medical assistance available. Doctor can visit room.", priority: "High" },
  { issue: "Food delay", solution: "Complimentary meal + 25% discount on food bill.", priority: "High" },
  { issue: "Noise complaint", solution: "Room relocation offered or noise reduction measures applied.", priority: "Medium" }
];

// Food Menu by Preference
const foodMenuDatabase = {
  "Low spice": ["Vegetable soup", "Paneer dosa", "Idli & Sambar", "Mild curries", "Rice porridge"],
  "Normal": ["Chicken fried rice", "Paneer fried rice", "Chapati & curry", "Veg meals", "Fried rice"],
  "Spicy": ["Veg biryani", "Chicken biryani", "Spicy curries", "Hot tandoori", "Spicy noodles"],
  "No spice": ["Curd rice", "Plain rice", "Boiled vegetables", "Toast & jam", "Plain bread"],
  "Low oil": ["Grilled items", "Steamed vegetables", "Light salads", "Idli & Sambar", "Upma"]
};

// Support Ticket Database
const supportTicketsDatabase = [
  { id: "T001", category: "Maintenance", resolution: "AC serviced successfully", duration: "2 hours" },
  { id: "T002", category: "IT", resolution: "WiFi router reset and optimized", duration: "30 minutes" },
  { id: "T003", category: "Housekeeping", resolution: "Room deep cleaned", duration: "1 hour" },
  { id: "T004", category: "Food Service", resolution: "Complimentary meal provided", duration: "45 minutes" },
  { id: "T005", category: "Medical", resolution: "Doctor consultation completed", duration: "1 hour" }
];

console.log('✅ Datasets loaded successfully!');
console.log(`📊 Hotels: ${hotelDataset.length} | Support Records: ${customerSupportDataset.length} | Issues: ${issuesDatabase.length}`);
