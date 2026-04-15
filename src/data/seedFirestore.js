// seedFirestore.js
// Run with: npm run seed
// Populates your Firestore database with the initial menu items.

const { initializeApp } = require("firebase/app");
const { getFirestore, collection, addDoc } = require("firebase/firestore");

const firebaseConfig = {
  apiKey: "AIzaSyCmeS4CsRidNTRw0ZfXZYz77Tn06cBfA8s",
  authDomain: "feastflow-dfb45.firebaseapp.com",
  projectId: "feastflow-dfb45",
  storageBucket: "feastflow-dfb45.firebasestorage.app",
  messagingSenderId: "639672820160",
  appId: "1:639672820160:web:e31241ed44e0a940e0a825",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const menuItems = [
  {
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
    name: "Mango Lassi",
    category: "Drinks",
    description: "Alphonso mango pulp blended with chilled yogurt, cardamom & saffron.",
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

async function seed() {
  console.log("🌱 Seeding Firestore with menu items...");
  for (const item of menuItems) {
    const docRef = await addDoc(collection(db, "menuItems"), item);
    console.log(`  ✓ Added: ${item.name} (${docRef.id})`);
  }
  console.log("✅ Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
