// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCGKlYonljbuXEvt-1YEF1C0fzeAXFLbI8",
  authDomain: "quizzapp-fdf3a.firebaseapp.com",
  projectId: "quizzapp-fdf3a",
  storageBucket: "quizzapp-fdf3a.firebasestorage.app",
  messagingSenderId: "941455502187",
  appId: "1:941455502187:web:d3b7e5f7a2a29797ecfa2e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);