// Firebase configuration for Pulse — repair marketplace app

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyC8ZvJE2v4bFREgt4iyYzydUH-2Bc2jthQ',
  authDomain: 'pulse-d16c6.firebaseapp.com',
  projectId: 'pulse-d16c6',
  storageBucket: 'pulse-d16c6.firebasestorage.app',
  messagingSenderId: '360914803301',
  appId: '1:360914803301:web:8b237e72b9dd8c52c4448c',
  measurementId: 'G-E1N6LHL2SY',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;
export { app };
