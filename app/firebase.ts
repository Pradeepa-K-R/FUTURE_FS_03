// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyByfFDp99DfMpOSTY8wsoNVCMUDo5ILjL0",
  authDomain: "kit-kat-app.firebaseapp.com",
  projectId: "kit-kat-app",
  storageBucket: "kit-kat-app.firebasestorage.app",
  messagingSenderId: "682306015645",
  appId: "1:682306015645:web:b739ee065aeeaa33f51f74"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);