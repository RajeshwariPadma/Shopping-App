// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBeSaYmwEq6pZIXtbOPkHABEVUx0clrePw",
  authDomain: "myshopping-d23cc.firebaseapp.com",
  projectId: "myshopping-d23cc",
  storageBucket: "myshopping-d23cc.firebasestorage.app",
  messagingSenderId: "2586248407",
  appId: "1:2586248407:web:88e76029a67915e92d1c92"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);