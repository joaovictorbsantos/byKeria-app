// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCP5fviJ03JJkopJJSiW7oXFrmu8cpZ0gs',
  authDomain: 'bykeria-21301.firebaseapp.com',
  projectId: 'bykeria-21301',
  storageBucket: 'bykeria-21301.firebasestorage.app',
  messagingSenderId: '196786950946',
  appId: '1:196786950946:web:5e6e04f36efae3ba140b7bc',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;

/** 
 * apiKey: "AIzaSyCP5fviJ03JJkopJJSiW7oXFrmu8cpZ0gs",
  authDomain: "bykeria-21301.firebaseapp.com",
  projectId: "bykeria-21301",
  storageBucket: "bykeria-21301.firebasestorage.app",
  messagingSenderId: "196786950946",
  appId: "1:196786950946:web:5e6e04f36efae3ba140b7b"* */