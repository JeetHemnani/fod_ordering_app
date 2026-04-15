// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmeS4CsRidNTRw0ZfXZYz77Tn06cBfA8s",
  authDomain: "feastflow-dfb45.firebaseapp.com",
  projectId: "feastflow-dfb45",
  storageBucket: "feastflow-dfb45.firebasestorage.app",
  messagingSenderId: "639672820160",
  appId: "1:639672820160:web:e31241ed44e0a940e0a825",
  measurementId: "G-R42Y5CYXMX",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;
