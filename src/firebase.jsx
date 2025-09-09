// src/firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// ✅ Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDb_85Ygzxsf66nLeoZ9UD2_QRFqBCKq54",
  authDomain: "hushtestimonials.firebaseapp.com",
  projectId: "hushtestimonials",
  storageBucket: "hushtestimonials.appspot.com", // ✅ fixed (.appspot.com)
  messagingSenderId: "881488065602",
  appId: "1:881488065602:web:6af2999df6ac2782d6a9db",
};

// ✅ Prevent duplicate initialization
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Export Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;
