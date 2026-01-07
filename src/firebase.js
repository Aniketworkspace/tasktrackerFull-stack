import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAtdubcsW6EePMj-aR4kZQZpENYeh_qvs",
  authDomain: "task-tracker-feb91.firebaseapp.com",
  projectId: "task-tracker-feb91",
  storageBucket: "task-tracker-feb91.firebasestorage.app",
  messagingSenderId: "96771283538",
  appId: "1:96771283538:web:b7f916ef01a1b304431d8b"
};

const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);
