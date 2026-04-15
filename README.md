# 🍽️ FeastFlow — Food Ordering App

A premium, mobile-first food ordering application built with **React 18**. Features a sleek dark-themed UI, real-time cart management, category filtering, search, and a full checkout flow with order confirmation.

![Menu Screen](screenshots/Screenshot%202026-04-15%20at%2012.03.10%20PM.png)

## ✨ Features

- **Browse Menu** — View food items with ratings, prep time, calories & badges
- **Category Filtering** — Filter by Pizza, Burgers, Pasta, Salads, etc.
- **Search** — Real-time search across dish names and descriptions
- **Cart Management** — Add, increment, decrement, and remove items
- **Price Calculation** — Subtotal, delivery fee (free over $20!), 8% tax, and total
- **Order Checkout** — Full order summary with delivery address, payment, and confirmation
- **Order History** — View past orders with reorder option
- **Loading Skeletons** — Smooth shimmer effect while data loads
- **Animations** — Fade-in, slide-up micro-animations using CSS keyframes

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework with functional components & hooks |
| **Context API + useReducer** | Global cart state management |
| **Firebase Firestore** | Database for menu items & orders (with mock fallback) |
| **Framer Motion** | Animation library |
| **CSS Variables** | Design system / theming |
| **Google Fonts** | Sora (display) + Nunito (body) typography |

## 📁 Project Structure

```
food-ordering-app/
├── public/
│   └── index.html            # HTML shell with mobile-first layout
├── src/
│   ├── components/
│   │   ├── BottomNav.js       # Tab navigation (Menu, Cart, Orders)
│   │   ├── CartItem.js        # Individual cart item row
│   │   ├── FoodCard.js        # Menu item card with add-to-cart
│   │   ├── Header.js          # App header with logo & cart badge
│   │   └── LoadingSkeletons.js # Shimmer loading placeholders
│   ├── context/
│   │   └── CartContext.js     # Cart state (useReducer + Context)
│   ├── data/
│   │   ├── constants.js       # Shared constants (categories)
│   │   ├── firestoreService.js # Real Firebase data layer
│   │   ├── mockFirebase.js    # Mock data layer (no Firebase needed)
│   │   └── seedFirestore.js   # Script to populate Firestore
│   ├── hooks/
│   │   └── useMenuItems.js    # Custom hook for menu data fetching
│   ├── screens/
│   │   ├── CartScreen.js      # Cart view with price summary
│   │   ├── MenuScreen.js      # Main menu with search & filters
│   │   └── OrderSummaryScreen.js # Checkout & order confirmation
│   ├── styles/
│   │   └── theme.css          # Design tokens & utility classes
│   ├── firebase.js            # Firebase configuration
│   ├── index.js               # React DOM entry point
│   └── App.js                 # Root component with routing
├── screenshots/               # App screenshots & recording
├── package.json
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (comes with Node.js)

### Installation

```bash
# Clone / navigate to the project
cd food-ordering-app

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at **http://localhost:3000**

### Using Real Firebase (Optional)

By default, the app uses a **mock data layer** (`mockFirebase.js`) so it works without any Firebase setup. To use a real Firestore database:

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable **Firestore Database**
3. Copy your config into `src/firebase.js`
4. Set Firestore rules to allow read/write (for development):
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} { allow read, write: if true; }
     }
   }
   ```
5. Switch imports in `src/hooks/useMenuItems.js` and `src/screens/OrderSummaryScreen.js` from `mockFirebase` to `firestoreService`
6. Seed the database: `npm run seed`

## 📸 Screenshots

| Menu | Cart | Order Confirmation |
|------|------|--------------------|
| ![Menu](screenshots/Screenshot%202026-04-15%20at%2012.03.10%20PM.png) | ![Cart](screenshots/Screenshot%202026-04-15%20at%2012.03.36%20PM.png) | ![Order](screenshots/Screenshot%202026-04-15%20at%2012.03.51%20PM.png) |

## 📝 Notes

- User name and delivery address shown in the app are **demo/placeholder data** for presentation purposes
- The app is designed as a **mobile-first** UI — on desktop it renders inside a simulated phone frame (430 × 932px)
- Payment method shown is a **dummy Visa card** for demo purposes; no real payments are processed

## 📄 License

This project was built as an internship project.
