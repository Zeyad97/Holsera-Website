import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyD5V6SvCWGR89WvGB9tl56boUl0Q_VDm1Y",
  authDomain: "holsera-31ffd.firebaseapp.com",
  projectId: "holsera-31ffd",
  storageBucket: "holsera-31ffd.firebasestorage.app",
  messagingSenderId: "959158084664",
  appId: "1:959158084664:web:1c2418369306befd1df2cd",
  measurementId: "G-LS48JMZY51"
};

// Initialize Firebase only if not already initialized
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Analytics only in browser environment
if (typeof window !== 'undefined') {
  getAnalytics(app);
}

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
