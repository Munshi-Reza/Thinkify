// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAgWop9foI0M5fW_tOlXzlHlSj7MXiVh74",
  authDomain: "thinkify-a55ca.firebaseapp.com",
  projectId: "thinkify-a55ca",
  storageBucket: "thinkify-a55ca.firebasestorage.app",
  messagingSenderId: "189829263100",
  appId: "1:189829263100:web:c73b96897c1ee690e83179"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);