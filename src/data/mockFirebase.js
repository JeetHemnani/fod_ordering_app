// mockFirebase.js
// Simulates Firestore with realistic loading delays and real-time listener pattern.
// Swap every import that uses this file with the real `firestoreService.js`
// once you have a live Firebase project configured.

export const MENU_ITEMS = [
  {
    id: "pizza-margherita",
    name: "Margherita Pizza",
    category: "Pizza",
    description: "Classic wood-fired base with san marzano tomatoes, buffalo mozzarella & fresh basil.",
    price: 12.99,
    rating: 4.8,
    reviewCount: 243,
    prepTime: "20 min",
    calories: 820,
    emoji: "🍕",
    badge: "Bestseller",
    badgeColor: "#FF5722",
    tags: ["Veg", "Italian"],
  },
  {
    id: "burger-chicken",
    name: "Crispy Chicken Burger",
    category: "Burgers",
    description: "Buttermilk-fried chicken thigh, chipotle mayo, pickled jalapeños, brioche bun.",
    price: 9.99,
    rating: 4.7,
    reviewCount: 189,
    prepTime: "15 min",
    calories: 650,
    emoji: "🍔",
    badge: "Spicy",
    badgeColor: "#E53935",
    tags: ["Non-Veg"],
  },
  {
    id: "salad-caesar",
    name: "Caesar Salad",
    category: "Salads",
    description: "Romaine hearts, house-made Caesar dressing, shaved Parmigiano Reggiano, herb croutons.",
    price: 8.49,
    rating: 4.5,
    reviewCount: 98,
    prepTime: "10 min",
    calories: 310,
    emoji: "🥗",
    badge: "Healthy",
    badgeColor: "#43A047",
    tags: ["Veg", "Low Cal"],
  },
  {
    id: "pasta-carbonara",
    name: "Spaghetti Carbonara",
    category: "Pasta",
    description: "Al dente spaghetti, guanciale, Pecorino Romano, egg yolk emulsion, black pepper.",
    price: 13.99,
    rating: 4.9,
    reviewCount: 312,
    prepTime: "25 min",
    calories: 920,
    emoji: "🍝",
    badge: "Chef's Pick",
    badgeColor: "#7B1FA2",
    tags: ["Non-Veg", "Italian"],
  },
  {
    id: "dessert-lava",
    name: "Chocolate Lava Cake",
    category: "Desserts",
    description: "Warm valrhona chocolate fondant with molten center, vanilla bean ice cream, raspberry coulis.",
    price: 6.99,
    rating: 4.9,
    reviewCount: 411,
    prepTime: "15 min",
    calories: 480,
    emoji: "🍫",
    badge: "Fan Fave",
    badgeColor: "#C0392B",
    tags: ["Veg", "Sweet"],
  },
  {
    id: "drink-lassi",
    name: "Mango Lassi",
    category: "Drinks",
    description: "Alphonso mango pulp blended with chilled yogurt, a touch of cardamom & saffron.",
    price: 4.49,
    rating: 4.6,
    reviewCount: 156,
    prepTime: "5 min",
    calories: 210,
    emoji: "🥭",
    badge: "Seasonal",
    badgeColor: "#FB8C00",
    tags: ["Veg", "Drink"],
  },
  {
    id: "wrap-veggie",
    name: "Grilled Veggie Wrap",
    category: "Wraps",
    description: "Charred bell peppers, zucchini, hummus, feta, baby spinach, whole-wheat tortilla.",
    price: 8.99,
    rating: 4.4,
    reviewCount: 74,
    prepTime: "12 min",
    calories: 390,
    emoji: "🌯",
    badge: null,
    tags: ["Veg", "Healthy"],
  },
  {
    id: "ribs-bbq",
    name: "BBQ Pork Ribs",
    category: "Grills",
    description: "Slow-smoked baby back ribs, house BBQ glaze, coleslaw, cornbread on the side.",
    price: 18.99,
    rating: 4.8,
    reviewCount: 267,
    prepTime: "35 min",
    calories: 1240,
    emoji: "🍖",
    badge: "New",
    badgeColor: "#1565C0",
    tags: ["Non-Veg", "Grill"],
  },
];

export const CATEGORIES = ["All", "Pizza", "Burgers", "Pasta", "Salads", "Wraps", "Grills", "Desserts", "Drinks"];

// Simulate onSnapshot from Firestore
export function subscribeToMenuItems(callback) {
  let cancelled = false;
  // Simulate network latency
  setTimeout(() => {
    if (!cancelled) callback({ data: MENU_ITEMS, error: null });
  }, 1400);
  return () => { cancelled = true; }; // unsubscribe
}

// Simulate adding an order document
export async function placeOrder(orderData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const orderId = "ORD-" + Math.random().toString(36).substring(2, 8).toUpperCase();
      resolve({ success: true, orderId, timestamp: new Date() });
    }, 1800);
  });
}
