// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC3gnxjBCaR-iT1Yl4pQ_D7m5ZkWVC83QI",
  authDomain: "to-do-list-pd-reactjs.firebaseapp.com",
  projectId: "to-do-list-pd-reactjs",
  storageBucket: "to-do-list-pd-reactjs.firebasestorage.app",
  messagingSenderId: "552611384094",
  appId: "1:552611384094:web:ef7cc58a59a336f1b6970f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };