import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDTgV8LLSCi2K6muR5l2FWURKAm2JjX-AI",
  authDomain: "event-management-system-48924.firebaseapp.com",
  projectId: "event-management-system-48924",
  storageBucket: "event-management-system-48924.firebasestorage.app",
  messagingSenderId: "339457986872",
  appId: "1:339457986872:web:e0626fba581e4e309bf1cd",
  measurementId: "G-KNE6211L73"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;