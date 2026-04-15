// firestoreService.js
// Real Firebase/Firestore data access layer.
// Use this file when you have a configured firebase.js with real credentials.

import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";

// ─── Real-time menu subscription ────────────────────────────────────────────
export function subscribeToMenuItems(callback) {
  const q = query(collection(db, "menuItems"), orderBy("category"));
  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      callback({ data: items, error: null });
    },
    (error) => {
      console.error("Firestore error:", error);
      callback({ data: [], error: error.message });
    }
  );
  return unsubscribe;
}

// ─── Place an order ─────────────────────────────────────────────────────────
export async function placeOrder(orderData) {
  try {
    const docRef = await addDoc(collection(db, "orders"), {
      ...orderData,
      status: "pending",
      createdAt: serverTimestamp(),
    });
    return { success: true, orderId: docRef.id, timestamp: new Date() };
  } catch (error) {
    console.error("Order placement failed:", error);
    return { success: false, error: error.message };
  }
}
