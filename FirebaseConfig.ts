// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCp16yH9k1SZKNsD-MY43-CoVAgreLZjRs",
  authDomain: "projeto-f785f.firebaseapp.com",
  projectId: "projeto-f785f",
  storageBucket: "projeto-f785f.firebasestorage.app",
  messagingSenderId: "574908694341",
  appId: "1:574908694341:web:fd3e0115995c0fdfa0c82c",
  measurementId: "G-8YBK1ET6NV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, auth, db };

