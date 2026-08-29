
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBtvJ9GlNAVVoVAIffFFEoJH1ANCsXzr88",
  authDomain: "smart-home-iot-5d858.firebaseapp.com",
  projectId: "smart-home-iot-5d858",
  storageBucket: "smart-home-iot-5d858.firebasestorage.app",
  messagingSenderId: "681313865880",
  appId: "1:681313865880:web:e356458b354b57e04dc0ed",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);

// Firebase App
export default app;
