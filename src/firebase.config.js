// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore"
const firebaseConfig = {
  apiKey: "AIzaSyDh3rubxvEpnsucccwsh975H3YbguqIaLg",
  authDomain: "job-portal-c7b9f.firebaseapp.com",
  projectId: "job-portal-c7b9f",
  storageBucket: "job-portal-c7b9f.firebasestorage.app",
  messagingSenderId: "93943018794",
  appId: "1:93943018794:web:30379bd2e3fb37deccda53",
  measurementId: "G-4081MJTHVC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
const analytics = getAnalytics(app);

export {db};