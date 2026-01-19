// Firebase v9 (modular)
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyDf2-PnfAlDr8vTVaqiuOahPAJPQbvIi7Y',
  authDomain: 'eshop-b2019.firebaseapp.com',
  projectId: 'eshop-b2019',
  storageBucket: 'eshop-b2019.firebasestorage.app',
  messagingSenderId: '968506282594',
  appId: '1:968506282594:web:5cd074388ca7c3429e373b',
  measurementId: 'G-LG6S7ESMZY',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);

export { auth, db };
