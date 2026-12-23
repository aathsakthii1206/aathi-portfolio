import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAKcetUEgpTqOw_S23gcOH4hRQw2S1jsjM",
  authDomain: "aathi-protfolio.firebaseapp.com",
  projectId: "aathi-protfolio",
  storageBucket: "aathi-protfolio.firebasestorage.app",
  messagingSenderId: "1001666372031",
  appId: "1:1001666372031:web:122bb3c57d61ee142fc10a",
  measurementId: "G-K2XMLY5Y9G",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const ADMIN_EMAIL = "aathisakthi1206@gmail.com";