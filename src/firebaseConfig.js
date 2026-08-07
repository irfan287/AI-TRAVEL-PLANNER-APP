import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyChKU3AC5SCZ9dEIyGCoXLGpmshFKEV43w",
  authDomain: "ai-travel-planner-33728.firebaseapp.com",
  projectId: "ai-travel-planner-33728",
  storageBucket: "ai-travel-planner-33728.firebasestorage.app",
  messagingSenderId: "552268682391",
  appId: "1:552268682391:web:ad9f274a0be51bce9bc5d2",
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app);
