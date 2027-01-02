// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB-LqHI6lT4kl8Owt7jTb9batYXMc8IE9w",
  authDomain: "khakhu-webtech-studio.firebaseapp.com",
  projectId: "khakhu-webtech-studio",
  storageBucket: "khakhu-webtech-studio.firebasestorage.app",
  messagingSenderId: "481689867642",
  appId: "1:481689867642:web:b5639d3ff97f6d8bbc32c3",
  measurementId: "G-SL4CVN14KB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
