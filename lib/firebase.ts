// /lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// ✅ Use your correct config (copied from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyC1XLdKLjNrSnLbj_8l-kQCTWnyNQ8dJXk",
  authDomain: "hospital-management-a323b.firebaseapp.com",
  projectId: "hospital-management-a323b",
  storageBucket: "hospital-management-a323b.appspot.com",
  messagingSenderId: "271225653622",
  appId: "1:271225653622:web:c7866366c02fb1ae8d5257",
  measurementId: "G-E4ZZZD2W1K"
};

// Prevent re-initialization
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };



