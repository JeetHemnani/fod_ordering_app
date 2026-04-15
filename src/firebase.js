// firebase.js
// ─────────────────────────────────────────────────────────────────────────────
// Replace the firebaseConfig object below with your own Firebase project config.
// Steps:
//   1. Go to https://console.firebase.google.com
//   2. Create / select a project
//   3. Project Settings → Your Apps → Web App → Register
//   4. Copy the config object here
//   5. In Firestore Database → Rules, allow read/write for development:
//        rules_version = '2';
//        service cloud.firestore {
//          match /databases/{database}/documents {
//            match /{document=**} { allow read, write: if true; }
//          }
//        }
//   6. Run: npm run seed   (to populate initial menu items)
// ─────────────────────────────────────────────────────────────────────────────

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;
